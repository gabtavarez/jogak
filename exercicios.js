/* Exercícios e o motor da sessão (lição, revisão, prática). */
const sn = r => S.cfg.rom ? `<span class="sub p">${esc(r)}</span>` : '';
function leitura(t) { /* pronúncia real + romanização */
  const p = H.say(t); return `<p class="sub">${p !== t ? `fala-se ${kp('[' + p + ']')} ` : ''}${S.cfg.rom ? esc(H.roman(t)) : ''}</p>`;
}
const rr = t => S.cfg.rom ? `<small class="rr">${esc(H.roman(t))}</small>` : '';
const E = {}; /* cada exercício: (passo, api) => {html, monta(root), confere()} */

E.gram = p => ({ livre: 1, bt: 'Entendi', html: `<h2>${rico(p.g.t)}</h2><div class="gram">${p.g.p.map(x => `<p>${rico(x)}</p>`).join('')}</div>${S.dicaPw ? '' : '<p class="dica">Toque em qualquer palavra coreana sublinhada para ver o significado e como se escreve.</p>'}`, monta: () => { if (!S.dicaPw) { S.dicaPw = 1; salva(); } } });
E.letra = p => ({
  livre: 1, bt: 'Agora eu traço', html: `<div class="carta"><div style="width:min(52vw,210px);color:var(--dt)">${glifo(p.j.ko, 1)}</div><h2>${esc(p.j.r)}</h2><p style="max-width:42ch;font-size:18px">${rico(p.j.h)}</p><div class="sons">${bsom(p.j.ko, 'g2')}</div></div>`,
  monta: () => diz(p.j.ko)
});
E.nova = p => ({
  livre: 1, html: `<div class="carta nv"><p class="sub">Palavra nova</p>${fig(p.w.ko, 'fgg')}${ko(p.w.ko, 'div', 'ko')}${leitura(p.w.ko)}<p class="pt">${esc(p.w.pt)}</p><div class="sons">${bsom(p.w.ko, 'g2')}${blen(p.w.ko)}</div><div class="mostra">${soletra(p.w.ko)}</div></div>`, monta: r => { diz(p.w.ko); $$('[data-jm]', r).forEach(b => b.onclick = () => diz(b.dataset.jm)); }
});
/* múltipla escolha: p.q enunciado html, p.ops [{t,ko}], p.c índice certo */
E.escolhe = (p, api) => {
  let s = -1; return {
    html: `<h2>${p.titulo}</h2>${p.q || ''}<div class="ops${p.q4 ? ' q' : ''}">${p.ops.map((o, i) => `<button class="op" data-i="${i}"${o.ko ? ' lang="ko"' : ''}${o.img ? ` aria-label="${esc(o.t)}"` : ''}>${o.img ? fig(o.img, 'fgo') : esc(o.t)}${o.ko && !p.prova && !(p.k || '').startsWith('j:') ? rr(o.t) : ''}</button>`).join('')}</div>`,
    monta: r => { if (p.toca) diz(p.toca); $$('.op', r).forEach(b => b.onclick = () => { $$('.op', r).forEach(x => x.classList.toggle('sel', x === b)); s = +b.dataset.i; if (p.ops[s].ko && !p.toca) diz(p.ops[s].t); api.pronto(true); }); },
    dica: r => { const w = $$('.op:not(.foi):not(.sel)', r).filter(o => +o.dataset.i !== p.c); if (!w.length) return avisa('Sobrou só a certa e as que você escolheu.'); const o = pega(w, 1)[0]; o.classList.add('foi'); o.disabled = true; },
    tecla: (k, r) => { if (+k >= 1 && +k <= p.ops.length) $$('.op', r)[+k - 1].click(); },
    confere: r => { $$('.op', r).forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === p.c) b.classList.add('ok'); else if (i === s) b.classList.add('no'); }); return { ok: s === p.c, resp: p.resp }; }
  };
};
E.pares = (p, api) => {
  const a = mix(p.ws), b = mix(p.ws); let x = null, erros = 0, n = 0; return {
    html: `<h2>Ligue os pares</h2><div class="par">${a.map((w, i) => `<button class="op" lang="ko" data-k="${esc(w.ko)}" data-s="a">${esc(w.ko)}</button><button class="op" data-k="${esc(b[i].ko)}" data-s="b">${esc(b[i].pt)}</button>`).join('')}</div>`,
    monta: r => $$('.op', r).forEach(o => o.onclick = () => {
      if (o.dataset.s === 'a') diz(o.dataset.k);
      if (!x || x.dataset.s === o.dataset.s) { x?.classList.remove('sel'); x = o; o.classList.add('sel'); return; }
      if (x.dataset.k === o.dataset.k) { vibra('leve'); [x, o].forEach(e => { e.classList.remove('sel'); e.classList.add('ok'); e.disabled = true; e.insertAdjacentHTML('beforeend', '<svg class="ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'); setTimeout(() => e.classList.add('foi'), 650); }); diz(x.dataset.s === 'a' ? x.dataset.k : o.dataset.k); if (++n === a.length) api.fim({ ok: erros < 3, leve: 1 }); }
      else { const y = x; erros++; vibra('erro');[y, o].forEach(e => { e.classList.remove('sel'); e.classList.add('no'); setTimeout(() => e.classList.remove('no'), 450); }); } x = null;
    }), semBotao: 1
  };
};
E.monta = (p, api) => { /* frase com blocos */
  const alvo = p.s.ko.split(' '), extra = p.extra || [], bl = mix([...alvo, ...extra]); let esc_ = []; return {
    html: `<h2>${p.ouve ? 'Monte o que você ouvir' : 'Monte em coreano'}</h2>${p.ouve ? `<div class="sons">${bsom(p.s.ko, 'g2')}${blen(p.s.ko)}</div>` : `<p style="font-size:20px">${esc(p.s.pt)}</p>`}<div class="linhas" aria-label="Sua frase"></div><div class="tiles">${bl.map((t, i) => `<button class="tile" lang="ko" data-i="${i}">${esc(t)}</button>`).join('')}</div>`,
    monta: r => {
      if (p.ouve) diz(p.s.ko); const L = $('.linhas', r), pinta = () => { L.innerHTML = esc_.map((i, n) => { const e = entende(bl[i]); return `<button class="tile tv" lang="ko" data-n="${n}">${esc(bl[i])}<small>${e ? esc(e.pt.split(/[;,]/)[0]) : ''}</small></button>`; }).join(''); $$('.tiles .tile', r).forEach((t, i) => t.classList.toggle('usa', esc_.includes(i))); api.pronto(esc_.length > 0); };
      $('.tiles', r).onclick = e => { const b = e.target.closest('.tile'); if (b) { vibra('toque'); esc_.push(+b.dataset.i); if (!p.ouve) diz(bl[b.dataset.i], 0, null, 1); pinta(); } };
      r._dica = () => { let i = 0; while (i < esc_.length && bl[esc_[i]] === alvo[i]) i++; esc_ = esc_.slice(0, i); if (i >= alvo.length) return pinta(); const j = bl.findIndex((t, n) => t === alvo[i] && !esc_.includes(n)); esc_.push(j); pinta(); const e = entende(alvo[i]); avisa(alvo[i] + (e ? ': ' + e.pt : '')); };
      L.onclick = e => { const b = e.target.closest('.tile'); if (b && !L.dataset.x) { esc_.splice(b.dataset.n, 1); pinta(); } }; pinta();
    },
    dica: r => r._dica?.(),
    confere: r => { $('.linhas', r).dataset.x = 1; $$('.tile', r).forEach(b => b.disabled = true); const m = esc_.map(i => bl[i]), ok = m.join(' ') === p.s.ko, quase = !ok && [...m].sort().join() === [...alvo].sort().join(); return { ok: ok || quase, tit: quase ? 'Palavras certas. A ordem natural é:' : '', resp: p.s, toca: p.s.ko }; }
  };
};
E.lacuna = (p, api) => {
  const ops = mix([p.s.gap, ...p.s.op]); let s = null; const [a, b] = p.s.raw.split(/\[.+?\]/); return {
    html: `<h2>Complete a frase</h2><p class="frase" lang="ko">${esc(a)}<u>&nbsp;</u>${esc(b)}</p><button class="lk p mleit" aria-expanded="${!!S.cfg.leit}">${S.cfg.leit ? 'Ocultar leitura' : 'Mostrar leitura'}</button><p class="sub leit"${S.cfg.leit ? '' : ' hidden'}>${esc(H.roman(a.trim()))} ___ ${esc(H.roman(b.trim()))}</p><p class="sub" style="font-size:18px">${esc(p.s.pt)}</p><div class="ops">${ops.map(o => `<button class="op" lang="ko" data-v="${esc(o)}">${esc(o)}${rr(o)}</button>`).join('')}</div>`,
    monta: r => { $('.mleit', r).onclick = e => { S.cfg.leit = S.cfg.leit ? 0 : 1; S.cfg.t = Date.now(); salva(); $('.leit', r).hidden = !S.cfg.leit; e.target.textContent = S.cfg.leit ? 'Ocultar leitura' : 'Mostrar leitura'; e.target.setAttribute('aria-expanded', !!S.cfg.leit); }; $$('.op', r).forEach(o => o.onclick = () => { $$('.op', r).forEach(x => x.classList.toggle('sel', x === o)); s = o.dataset.v; $('u', r).textContent = s; $('.leit', r).textContent = H.roman(p.s.raw.replace(/\[.+?\]/, s)); api.pronto(true); }); },
    tecla: (k, r) => $$('.op', r)[+k - 1]?.click(),
    dica: r => { const w = $$('.op:not(.foi):not(.sel)', r).filter(o => o.dataset.v !== p.s.gap); if (!w.length) return avisa('Sobrou só a certa e as que você escolheu.'); const o = pega(w, 1)[0]; o.classList.add('foi'); o.disabled = true; },
    confere: r => { $$('.op', r).forEach(o => { o.disabled = true; o.classList.remove('sel'); if (o.dataset.v === p.s.gap) o.classList.add('ok'); else if (o.dataset.v === s) o.classList.add('no'); }); return { ok: s === p.s.gap, resp: p.s, toca: p.s.ko }; }
  };
};

/* ---------- teclado coreano ---------- */
const K1 = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'], KS = { ㅂ: 'ㅃ', ㅈ: 'ㅉ', ㄷ: 'ㄸ', ㄱ: 'ㄲ', ㅅ: 'ㅆ', ㅐ: 'ㅒ', ㅔ: 'ㅖ' };
const FIS = Object.fromEntries([...'qwertyuiop', ...'asdfghjkl', ...'zxcvbnm'].map((c, i) => [c, [...K1.join('')][i]]));
const tecHTML = () => `<div class="tec" aria-label="Teclado coreano">${K1.map((l, i) => `<div>${i === 2 ? '<button class="w" data-t="sh" aria-label="Shift">shift</button>' : ''}${[...l].map(c => `<button data-t="${c}">${c}</button>`).join('')}${i === 2 ? '<button class="w" data-t="ap" aria-label="Apagar">apaga</button>' : ''}</div>`).join('')}<div><button class="w" data-t="?">?</button><button class="w e" data-t=" ">espaço</button><button class="w" data-t=".">.</button></div></div>`;
function teclado(inp, tec, muda = () => { }) {
  let ks = H.keysOf(inp.value), sh = 0, meu = 0; const poe = () => { meu = 1; inp.value = H.compose(ks); meu = 0; muda(inp.value); };
  const shift = v => { sh = v; $$('button', tec).forEach(b => { const o = b.dataset.o ||= b.dataset.t; if (KS[o]) b.textContent = b.dataset.t = sh ? KS[o] : o; if (o === 'sh') b.classList.toggle('on', !!sh); }); };
  tec.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); if (inp.disabled) return; const t = b.dataset.t; if (t === 'sh') return shift(!sh); if (t === 'ap') ks.pop(); else ks.push(t); if (sh) shift(0); poe(); });
  tec.addEventListener('click', e => { if (e.detail === 0) { const t = e.target.closest('button')?.dataset.t; if (t && t !== 'sh') { t === 'ap' ? ks.pop() : ks.push(t); poe(); } } });
  inp.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || inp.dataset.lat) return; const c = FIS[e.key.toLowerCase()];
    if (c && /^[a-zA-Z]$/.test(e.key)) { e.preventDefault(); ks = H.keysOf(inp.value); ks.push(e.shiftKey && KS[c] || c); poe(); }
    else if (e.key === 'Backspace' && inp.selectionStart === inp.value.length && inp.selectionEnd === inp.value.length) { e.preventDefault(); ks = H.keysOf(inp.value); ks.pop(); poe(); }
  });
  inp.addEventListener('input', () => { if (!meu) { ks = H.keysOf(inp.value); muda(inp.value); } });
  return { zera: () => { ks = []; poe(); } };
}
function vivo(el, v) { /* tradução ao vivo de cada palavra digitada */
  const ws = v.trim().split(/\s+/).filter(w => /[가-힣]/.test(w)); el.innerHTML = ws.map(w => { const e = entende(w); return `<span><b lang="ko">${esc(w)}</b> ${e ? esc(e.pt.split(/[;,]/)[0]) : '<i>…</i>'}${e?.part ? ` <i>+ ${esc(e.part)}</i>` : ''}</span>`; }).join('');
}
const limpa = s => s.replace(/[\s.,?!~]/g, '');
E.digita = (p, api) => ({
  html: `<h2>${p.ouve ? 'Escreva o que você ouvir' : 'Escreva em coreano'}</h2>${p.ouve ? `<div class="sons">${bsom(p.i.ko, 'g2')}${blen(p.i.ko)}</div>` : `<p style="font-size:22px;font-weight:600">${esc(p.i.pt)}</p>`}<input type="text" id="dig" class="dig" lang="ko" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sua resposta em coreano"><div class="vivo" aria-live="polite"></div>${tecHTML()}`,
  dica: r => { const i = $('#dig', r), c = [...p.i.ko]; let n = 0; const v = [...i.value]; while (n < v.length && v[n] === c[n]) n++; i.value = c.slice(0, n + 1).join(''); i.dispatchEvent(new Event('input')); if (n + 1 >= c.length) avisa('Essa era a última letra.'); },
  monta: r => { teclado($('#dig', r), $('.tec', r), v => { api.pronto(!!v.trim()); vivo($('.vivo', r), v); }); if (p.ouve) diz(p.i.ko); $('#dig', r).focus({ preventScroll: true }); },
  confere: r => { const i = $('#dig', r); i.disabled = true; const x = H.likeness(i.value, p.i.ko), ok = limpa(i.value) === limpa(p.i.ko), q = !ok && x >= .86 && p.i.ko.length > 3; return { ok: ok || q, tit: q ? 'Quase perfeito. Confira a escrita:' : '', resp: p.i, toca: p.i.ko }; }
});

/* ---------- traço: compara cada risco com o traço oficial ---------- */
function passo24(pts, n = 24) {
  const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const T = d[d.length - 1] || 1; let j = 1; return Array.from({ length: n }, (_, i) => { const t = T * i / (n - 1); while (j < pts.length - 1 && d[j] < t) j++; const a = pts[j - 1], b = pts[j] || a, q = (t - d[j - 1]) / ((d[j] - d[j - 1]) || 1); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; });
}
const longe = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
function bloco(root, ch, { guia = true, fim = () => { }, dica = () => { } } = {}) {
  const st = H.strokes(ch), D = s => 'M' + s.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'); let k = 0, er = 0, pts = null;
  const d = document.createElement('div'); d.className = 'pad'; d.innerHTML = '<svg viewBox="-5 -5 110 110" aria-label="Área para traçar"></svg>'; root.append(d); const sv = d.firstChild;
  const pinta = () => {
    const c = st[k], ver = guia || er > 1; sv.innerHTML = `<path class="cruz" d="M50 -5V105M-5 50H105"/>${guia ? st.slice(k + 1).map(s => `<path class="gu" d="${D(s)}"/>`).join('') : ''}${c && ver ? `<path class="at" d="${D(c)}"/>` : ''}${st.slice(0, k).map(s => `<path class="ft" d="${D(s)}"/>`).join('')}${c && ver ? `<circle r="4.6" cx="${c[0][0]}" cy="${c[0][1]}"/><text x="${c[0][0]}" y="${c[0][1] + 2.1}">${k + 1}</text><circle r="2.6" opacity=".75"><animateMotion dur="1.5s" repeatCount="indefinite" path="${D(c)}"/></circle>` : ''}<path class="us"/>`;
  };
  const P = e => { const r = sv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 110 - 5, (e.clientY - r.top) / r.height * 110 - 5]; };
  d.onpointerdown = e => { if (k >= st.length) return; e.preventDefault(); try { d.setPointerCapture(e.pointerId); } catch { } pts = [P(e)]; };
  d.onpointermove = e => { if (!pts) return; const ce = e.getCoalescedEvents?.(); for (const x of ce?.length ? ce : [e]) pts.push(P(x)); $('.us', sv).setAttribute('d', D(pts)); };
  d.onpointerup = d.onpointercancel = () => {
    if (!pts) return; const u = pts; pts = null; const c = passo24(st[k]), o = st[k][0], z = st[k][st[k].length - 1], redondo = Math.hypot(o[0] - z[0], o[1] - z[1]) < 2;
    let certo = false, m = 'Siga a forma do traço, com calma.';
    if (u.length > 2) {
      const a = passo24(u), t = passo24([...u].reverse()); let dd = longe(a, c), dr = longe(t, c);
      if (redondo) { const xs = u.map(p => p[0]), ys = u.map(p => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, X = st[k].map(p => p[0]), Y = st[k].map(p => p[1]), R = (Math.max(...X) - Math.min(...X)) / 2, ox = Math.min(...X) + R, oy = (Math.min(...Y) + Math.max(...Y)) / 2, r = (Math.max(...xs) - Math.min(...xs)) / 2; certo = Math.hypot(cx - ox, cy - oy) < 16 && r > R * .45 && r < R * 1.8 && Math.hypot(u[0][0] - u[u.length - 1][0], u[0][1] - u[u.length - 1][1]) < Math.max(14, R * 1.1); m = 'Faça uma volta completa, começando por cima.'; }
      else if (dd < 15 && dd <= dr) certo = true; else if (dr < 15) m = 'Sentido invertido: comece pela outra ponta.';
      else { const outro = st.findIndex((s, i) => i > k && longe(a, passo24(s)) < 12); if (outro > 0) m = 'Esse traço vem depois. Confira a ordem.'; }
    } else m = 'Arraste para riscar o traço inteiro.';
    if (certo) { k++; er = 0; dica(''); vibra('toque'); } else { er++; api.erros++; dica(m); vibra('erro'); d.classList.remove('erro'); void d.offsetWidth; d.classList.add('erro'); }
    pinta(); if (k >= st.length) fim();
  };
  const api = { erros: 0, el: d, zera: () => { k = er = 0; pinta(); } }; pinta(); return api;
}
E.traca = (p, api) => {
  const cs = [...p.t].filter(c => H.isSyl(c) || H.isJ(c)); return {
    html: `<h2>${p.mem ? 'Escreva de memória' : 'Trace na ordem'}</h2><p class="sub" style="font-size:18px">${p.pt ? esc(p.pt) : rico(p.t)}${p.mem ? '' : S.cfg.rom ? ', ' + esc(H.isJ(p.t) ? (LET.get(p.t)?.r || H.roman(p.t)) : H.roman(p.t)) : ''}</p><div class="pd"></div><p class="sub dc" style="text-align:center;min-height:1.6em" role="status"></p>${cs.length > 1 ? `<div class="mini">${cs.map((c, i) => `<span lang="ko"${i ? '' : ' class="on"'}>${p.mem ? '·' : c}</span>`).join('')}</div>` : ''}`,
    monta: r => {
      let i = 0, er = 0; diz(p.t); const vai = () => { $('.pd', r).innerHTML = ''; const b = bloco($('.pd', r), cs[i], { guia: !p.mem, dica: m => $('.dc', r).textContent = m, fim: () => { er += b.erros; const s = $$('.mini span', r)[i]; if (s) s.textContent = cs[i]; if (++i < cs.length) setTimeout(() => { $$('.mini span', r).forEach((x, n) => x.classList.toggle('on', n === i)); vai(); }, 450); else api.fim({ ok: !p.mem || er <= cs.length * 2, resp: p.pt ? { ko: p.t, pt: p.pt } : null, toca: p.t }); } }); }; vai();
    }, semBotao: 1, pula: 'Pular traço'
  };
};

/* ---------- fala ---------- */
let calado = 0;
E.fala = (p, api) => {
  let g = null; return {
    html: `<h2>Fale em voz alta</h2><div class="carta">${ko(p.i.ko, 'p', 'frase')}${leitura(p.i.ko)}<p>${esc(p.i.pt)}</p><div class="sons">${bsom(p.i.ko)}${blen(p.i.ko)}</div>${temMic() ? `<button class="btn d" id="mic">${ico('mic')} Falar agora</button>` : '<p class="sub p" style="max-width:40ch">Aqui não dá para usar o microfone. Ouça, repita em voz alta e se avalie.</p><div class="sons"><button class="btn l" data-a="0">Ainda não saiu</button><button class="btn d" data-a="1">Falei bem</button></div>'}<p class="sub ouv" role="status" style="min-height:1.6em;font-size:18px"></p></div>`,
    monta: r => {
      diz(p.i.ko); $$('[data-a]', r).forEach(b => b.onclick = () => api.fim({ ok: b.dataset.a === '1', resp: p.i, leve: 1 })); let tent = 0; const m = $('#mic', r), o = $('.ouv', r); if (!m) return;
      const volta = () => { g = null; m.innerHTML = ico('mic') + (tent ? ' Tentar de novo' : ' Falar agora'); };
      m.onclick = () => {
        if (g) return g.para(); try { g = escuta(t => o.textContent = t); } catch { o.textContent = 'O microfone não abriu. Tente de novo.'; return; } m.innerHTML = ico('mic') + ' Ouvindo, toque ao terminar'; o.textContent = '';
        g.fim.then(a => { if (!r.isConnected) return; const n = Math.max(0, ...a.map(x => H.likeness(x, p.i.ko))); tent++; volta(); if (n >= .72) { o.innerHTML = ''; api.fim({ ok: true, tit: n > .93 ? 'Pronúncia clara!' : 'Deu para entender bem.', resp: p.i, leve: 1 }); } else if (a[0] && !/[가-힣]/.test(a.join(''))) { o.innerHTML = 'O ditado daqui ouviu em outro idioma, então avalie você:<span class="sons" style="margin-top:12px"><button class="btn l s" data-a="0">Ainda não saiu</button><button class="btn s" data-a="1">Falei bem</button></span>'; $$('[data-a]', o).forEach(b => b.onclick = () => api.fim({ ok: b.dataset.a === '1', resp: p.i, leve: 1 })); } else if (!a[0]) o.textContent = 'Não ouvi nada. Chegue mais perto do microfone.'; else { o.innerHTML = `Entendi ${ko(a[0])}. ${tent > 1 ? 'Ouça devagar e repita por partes, ou pule.' : 'Tente mais uma vez.'}`; if (tent > 1) api.pula('Continuar assim mesmo'); } }, e => { volta(); o.textContent = e?.code === 'not_granted' ? 'Microfone bloqueado. Libere nas permissões ou pule.' : 'O microfone não abriu. Tente de novo.'; });
      };
    }, consulta: 1, semBotao: 1, pula: 'Não posso falar agora', aoPular: () => { calado = 1; }, sai: () => g?.para()
  };
};
E.dialogo = p => {
  let i = 0; return {
    livre: 1, html: `<h2>Ouça a conversa</h2><div class="falas">${p.d.map(d => `<div class="fala${d.q === 'B' ? ' b' : ''}" hidden data-fr="${esc(d.ko)}"><div class="lf">${ko(d.ko, 'span', 'k')}${bsom(d.ko, 'p')}</div><p>${esc(d.pt)}</p></div>`).join('')}</div>`,
    consulta: 1, monta: async (r, api) => { const f = $$('.fala', r); api.pronto(false); for (; i < f.length; i++) { if (!r.isConnected) return; f[i].hidden = false; f[i].scrollIntoView({ block: 'nearest' }); await diz(p.d[i].ko); await new Promise(z => setTimeout(z, 350)); } if (r.isConnected) api.pronto(true); }, pula: 'Mostrar tudo', aoPularFica: r => { i = 99; cala(); $$('.fala', r).forEach(x => x.hidden = false); }
  };
};

/* ---------- fábrica de passos ---------- */
function opcoes(certa, fonte, campo, n = 4) { const v = new Set([nu(certa[campo])]), o = [certa]; for (const x of mix(fonte)) { if (o.length === n) break; const t = nu(x[campo]); if (x.ko === certa.ko || v.has(t)) continue; v.add(t); o.push(x); } return mix(o); }
const F = {
  ve: (w, fo) => { const o = opcoes(w, fo, 'pt'); return { e: 'escolhe', k: 'w:' + w.ko, titulo: 'O que significa?', q: `<div class="carta">${ko(w.ko, 'p', 'ko')}${leitura(w.ko)}<div class="sons">${bsom(w.ko)}</div></div>`, toca: w.ko, ops: o.map(x => ({ t: x.pt })), c: o.indexOf(w), resp: w }; },
  img: (w, fo) => { const v = new Set([IMG[w.ko]]), o = [w]; for (const x of mix([...fo.filter(x => temImg(x.ko)), ...mix([...PAL.values()].filter(x => temImg(x.ko)))])) { if (o.length === 4) break; if (v.has(IMG[x.ko])) continue; v.add(IMG[x.ko]); o.push(x); } const m = mix(o); return { e: 'escolhe', k: 'w:' + w.ko, titulo: 'Qual é a imagem?', q: `<div class="carta">${ko(w.ko, 'p', 'ko')}${leitura(w.ko)}<div class="sons">${bsom(w.ko)}</div></div>`, toca: w.ko, q4: 1, fig: 1, ops: m.map(x => ({ t: x.pt, img: x.ko })), c: m.indexOf(w), resp: w }; },
  acha: (w, fo) => { const o = opcoes(w, fo, 'ko'); return { e: 'escolhe', k: 'w:' + w.ko, titulo: `Como se diz “${esc(w.pt)}”?`, q4: 1, ops: o.map(x => ({ t: x.ko, ko: 1 })), c: o.indexOf(w), resp: w }; },
  ouve: (w, fo) => { const o = opcoes(w, fo, 'ko'); return { e: 'escolhe', k: 'w:' + w.ko, titulo: 'O que você ouviu?', q: `<div class="sons">${bsom(w.ko, 'g2')}${blen(w.ko)}</div>`, toca: w.ko, q4: 1, ops: o.map(x => ({ t: x.ko, ko: 1 })), c: o.indexOf(w), resp: w }; },
  jsom: (j, fo) => { const s = H.isV(j.ko) ? H.join('ㅇ', j.ko) : H.join(j.ko, 'ㅏ'), mesmos = { ㅐ: 'ㅔ', ㅔ: 'ㅐ', ㅒ: 'ㅖ', ㅖ: 'ㅒ', ㅙ: 'ㅞㅚ', ㅞ: 'ㅙㅚ', ㅚ: 'ㅙㅞ' }[j.ko] || '', o = opcoes(j, fo.filter(x => H.isV(x.ko) === H.isV(j.ko) && !mesmos.includes(x.ko)), 'ko'); return { e: 'escolhe', k: 'j:' + j.ko, titulo: 'Qual sílaba você ouviu?', q: `<div class="sons">${bsom(s, 'g2')}${blen(s)}</div>`, toca: s, q4: 1, ops: o.map(x => ({ t: H.isV(x.ko) ? H.join('ㅇ', x.ko) : H.join(x.ko, 'ㅏ'), ko: 1 })), c: o.indexOf(j), resp: { ko: s, pt: 'som de ' + j.r } }; },
  jve: (j, fo) => { const o = opcoes(j, fo, 'r'); return { e: 'escolhe', k: 'j:' + j.ko, titulo: 'Que som esta letra tem?', q: `<div style="width:130px;margin:auto;color:var(--dt)">${glifo(j.ko)}</div>`, q4: 1, ops: o.map(x => ({ t: x.r })), c: o.indexOf(j), resp: { ko: H.isV(j.ko) ? H.join('ㅇ', j.ko) : H.join(j.ko, 'ㅏ'), pt: j.h } }; },
  frase: (s, n = 0) => { const k = 's:' + s.ko, w = s.ko.split(' '); if (s.gap && n % 2 === 0) return { e: 'lacuna', k, s }; if (w.length > 2) return { e: 'monta', k, s, ouve: n % 3 === 1, extra: pega([...FRA.values()].filter(x => x.l.f === s.l.f && x !== s).flatMap(x => x.ko.split(' ')).filter(x => !w.includes(x)), 2) }; if (s.gap) return { e: 'lacuna', k, s }; return { e: 'digita', k, i: s, ouve: 1 }; }
};
const ateAqui = l => { const n = LIC.indexOf(l); return LIC.slice(0, n + 1); };
function passosLicao(l) {
  const P = [], antes = ateAqui(l), js = antes.flatMap(x => x.j), ws = antes.flatMap(x => x.w), perto = ws.slice(-26).length < 4 ? [...PAL.values()].slice(0, 12) : ws.slice(-26), cedo = LIC.indexOf(l) < 17;
  P.push({ e: 'gram', g: l.g[0] });
  l.j.forEach((j, i) => { P.push({ e: 'letra', j }, { e: 'traca', t: j.ko, k: 'j:' + j.ko }); if (i % 2) for (const x of l.j.slice(i - 1, i + 1)) P.push(F.jve(x, js.length > 3 ? js : [...LET.values()].slice(0, 6))); });
  if (l.j.length) for (const j of mix(l.j)) P.push(F.jsom(j, js.length > 5 ? js : l.j));
  for (let i = 0; i < l.w.length; i += 3) {
    const g = l.w.slice(i, i + 3); g.forEach(w => P.push({ e: 'nova', w }));
    mix(g).forEach((w, n) => P.push(F[['ve', 'ouve', 'acha'][(n + i) % 3]](w, perto)));
    const gi = g.find(w => temImg(w.ko)); if (gi) P.push(F.img(gi, perto));
    if (cedo && i === 0) { const w = g.find(x => x.ko.length < 4) || g[0]; P.push({ e: 'traca', t: w.ko, pt: w.pt, k: 'w:' + w.ko }); }
  }
  if (l.w.length > 4) P.push({ e: 'pares', ws: pega(l.w.filter((w, i, a) => a.findIndex(x => nu(x.pt) === nu(w.pt)) === i), 5) });
  l.s.forEach((s, i) => { P.push(F.frase(s, i)); if (i === 1 && podeFalar()) P.push({ e: 'fala', i: s, k: 's:' + s.ko }); });
  const curta = pega(l.w.filter(w => w.ko.length < 6), 2); if (curta[0]) P.push({ e: 'digita', i: curta[0], k: 'w:' + curta[0].ko }); if (curta[1]) P.push({ e: 'digita', i: curta[1], ouve: 1, k: 'w:' + curta[1].ko });
  if (podeFalar()) P.push({ e: 'fala', i: l.s.length ? l.s[l.s.length - 1] : pega(l.w, 1)[0] });
  if (l.d.length) { P.push({ e: 'dialogo', d: l.d }); const d = pega(l.d, 1)[0], o = opcoes(d, l.d.length > 3 ? l.d : [...l.d, ...l.s], 'pt'); P.push({ e: 'escolhe', titulo: 'O que foi dito?', q: `<div class="sons">${bsom(d.ko, 'g2')}${blen(d.ko)}</div>`, toca: d.ko, ops: o.map(x => ({ t: x.pt })), c: o.indexOf(d), resp: d }); }
  return P;
}
const podeFalar = () => S.cfg.fala && !calado;
function passoRevisao(k, n) {
  const i = achaItem(k), c = S.srs[k], fo = [...PAL.values()];
  if (k[0] === 'j') return c.i < 3 ? F.jve(i, [...LET.values()]) : n % 2 ? F.jsom(i, [...LET.values()]) : { e: 'traca', t: i.ko, mem: 1, pt: `som de “${i.r}”`, k };
  if (k[0] === 's') return c.i >= 7 && podeFalar() && n % 3 === 0 ? { e: 'fala', i, k } : F.frase(i, n);
  const viz = i.extra ? fo : fo.filter(w => Math.abs(LIC.indexOf(w.l) - LIC.indexOf(i.l)) < 9);
  if (c.i < 5 && temImg(i.ko) && n % 3 === 0) return F.img(i, viz);
  return c.i < 3 ? F[n % 2 ? 've' : 'ouve'](i, viz) : c.i < 8 ? F[n % 2 ? 'acha' : 'ouve'](i, viz) : { e: 'digita', i, ouve: n % 2, k };
}

/* ---------- sem áudio ---------- */
let surdo = 0;
const ouvir = p => !!p && !p.ouv && !p.prova && ((p.e === 'escolhe' && !!p.toca && !/lang="ko"/.test(p.q || '')) || ((p.e === 'monta' || p.e === 'digita') && !!p.ouve));
function semOuvir(p) {
  if (p.e === 'monta' || p.e === 'digita') return { ...p, ouve: 0 };
  const it = p.k && achaItem(p.k); if (!it) return null;
  if (p.k[0] === 'w') return { ...F.acha(it, [...PAL.values()].filter(w => !it.l || Math.abs(LIC.indexOf(w.l) - LIC.indexOf(it.l)) < 9)), re: p.re };
  if (p.k[0] === 'j') return { ...F.jve(it, [...LET.values()]), re: p.re };
  return null;
}
/* ---------- sessão ---------- */
let ses = null;
function sessao(o) { /* o: {cor, passos, fim(resumo), titulo} */
  const q = [...o.passos], total = q.length; let n = 0, certos = 0, feitos = 0, atual, ex, t0 = Date.now(), fase = ''; const erro = new Map(), visto = new Set(), feito = new Set(); let maxN = 0;
  if (o.retoma) { ({ n, certos, feitos } = o.retoma); maxN = n; o.retoma.erro.forEach(k => erro.set(k, 1)); }
  const guarda = () => { if (!o.licao) return; S.meio ||= {}; if (fase === 'fim') { delete S.meio[o.licao]; return; } if (!feitos && !o.retoma && maxN < 3) return; try { S.meio[o.licao] = { q: JSON.stringify(q, (k, v) => v && typeof v === 'object' && v.l && v.ko ? { $: (LET.get(v.ko) === v ? 'j:' : FRA.get(v.ko) === v ? 's:' : 'w:') + v.ko } : v), n: Math.max(fase === 'faz' ? n - 1 : n, feito.has(maxN - 1) ? maxN : maxN - 1), certos, feitos, erro: [...erro.keys()], t: Date.now() }; } catch { } };
  const P = $('#palco'); P.hidden = false; P.dataset.d = o.cor; document.body.style.overflow = 'hidden'; if (ses) ses.fecha(); $('main').inert = true; document.body.classList.add('sess'); medeNav();
  P.innerHTML = `<div class="topo"><button id="sai" aria-label="Sair">${ico('x')}</button><button id="volta" aria-label="Exercício anterior" disabled>${ico('volta')}</button><button id="frente" aria-label="Voltar para onde parei" disabled>${ico('frente')}</button><div class="barra" role="progressbar" aria-label="Progresso"><i></i></div></div><div class="cena"><div></div></div><div class="rod"><div></div></div>`;
  let seguidas = 0, usouDica = 0; surdo = 0; const R = $('.cena>div', P), B = $('.rod', P), tempo = () => { const s = Math.min(120, (Date.now() - t0) / 1000); dia().s += s | 0; t0 = Date.now(); };
  const fecha = () => { cala(); ex?.sai?.(); tempo(); guarda(); salva(); P.hidden = true; P.innerHTML = ''; document.body.style.overflow = ''; $('main').inert = false; document.body.classList.remove('sess'); $('#volt')?.remove(); document.removeEventListener('keydown', tecla); ses = null; redesenha(); };
  const rod = (cls, msg, bt, f, pu, fp) => { B.className = 'rod ' + cls; B.firstChild.innerHTML = `<div class="msg">${msg}</div>${pu ? `<button class="lk" id="pu">${pu}</button>` : ''}${bt ? `<button class="btn ${cls ? '' : 'd'}" id="ok"${f ? '' : ' disabled'}>${bt}</button>` : ''}`; if (bt && f) $('#ok', B).onclick = f; if (pu) $('#pu', B).onclick = fp; };
  const api = {
    pronto: v => { if (fase === 'faz') { const b = $('#ok', B); if (b) { b.disabled = !v; b.onclick = ex.livre ? prox : confere; } } },
    fim: r => resultado(r), pula: t => { const b = $('#pu', B); if (b) b.textContent = t; }
  };
  function confere() { if (fase === 'faz') resultado(ex.confere(R)); }
  function resultado(r) {
    if (fase !== 'faz') return; fase = 'viu'; P.classList.remove('trava'); ex.sai?.(); const k = atual.k, i = r.resp, ja = feito.has(n - 1); feito.add(n - 1); if (!ja) { feitos++; if (r.ok) dia().ok = (dia().ok || 0) + 1; else dia().ok ||= 0; if (atual.ouv) { const o = (S.ouv ||= {})[atual.ouv] ||= { ok: 0, n: 0 }; o.n++; if (r.ok) o.ok++; } if (r.ok) { certos++; seguidas = usouDica ? 0 : seguidas + 1; } else seguidas = 0; dia().n++; }
    if (k) { if (o.rev) { if (!visto.has(k)) nota(k, r.ok); } else if (!r.ok) erro.set(k, 1); visto.add(k); }
    if (!ja && !r.ok && !r.leve && !atual.re) q.push({ ...atual, re: 1 });
    if (r.toca || (i && !r.ok)) diz(r.toca || i.ko); tempo(); vibra(r.ok ? 'ok' : 'erro');
    rod(r.ok ? 'ok' : 'no', `<b>${r.tit || (r.ok ? pega(['Certo!', 'Isso!', 'Muito bem.', 'Boa!'], 1)[0] : 'Ainda não. Ela volta no fim.')}${r.ok && seguidas >= 3 ? ` <span class="combo">${seguidas} seguidas</span>` : ''}</b>${i ? `<span data-fr="${esc(i.ko)}">${ko(i.ko, 'b')}</span>${/[가-힣]/.test(i.ko) ? `<span class="p rdl">${H.say(i.ko) !== i.ko ? kp('[' + H.say(i.ko) + ']') + ' ' : ''}${S.cfg.rom ? esc(H.roman(i.ko)) : ''}</span>` : ''}<span class="p">${rico(i.pt)}</span>` : ''}`, 'Continuar', prox); if (r.ok) $('.barra', P).classList.add('brilha'), setTimeout(() => $('.barra', P)?.classList.remove('brilha'), 700); if (matchMedia('(min-width:700px)').matches) $('#ok', B).focus({ preventScroll: true });
  }
  function volta() { if (n < 2 || fase === 'fim') return; ex?.sai?.(); n -= 2; abre(q[n++]); }
  function frente() { if (n >= maxN || fase === 'fim') return; ex?.sai?.(); abre(q[n++]); }
  function prox() { ex?.sai?.(); if (n >= q.length) return termina(); guarda(); salva(); abre(q[n++]); }
  function abre(p) {
    atual = p; fase = 'faz'; usouDica = 0; cala(); tempo(); maxN = Math.max(maxN, n); $('#volta', P).disabled = n < 2; $('#frente', P).disabled = n >= maxN; $('.barra i', P).style.width = Math.min(100, (n - 1) / q.length * 100) + '%';
    ex = E[p.e](p, api); R.innerHTML = ex.html; R.parentNode.scrollTop = 0; R.classList.remove('entra'); void R.offsetWidth; R.classList.add('entra'); P.classList.toggle('trava', !ex.livre && !ex.consulta);
    const ouve = ouvir(p), txt = p.toca || p.s?.ko || p.i?.ko;
    const pula = () => { ex.sai?.(); if (ex.aoPularFica) { ex.aoPularFica(R); $('#pu', B)?.remove(); return; } ex.aoPular?.();
      if (ouve && !ex.pula) { surdo = 1; cala(); for (let i = q.length; i-- > n;) if (ouvir(q[i])) { const c = semOuvir(q[i]); c ? q[i] = c : q.splice(i, 1); } avisa('Sem áudio nesta sessão: os exercícios de ouvir viraram leitura.'); }
      if (p.e === 'fala' && calado) for (let i = q.length; i-- > n;) if (q[i].e === 'fala') q.splice(i, 1); prox(); };
    rod('', '', ex.semBotao ? '' : ex.bt || (ex.livre ? 'Continuar' : 'Conferir'), ex.livre ? prox : null, ex.pula || (ouve ? 'Não posso ouvir agora' : ''), pula); ex.monta?.(R, api);
    if (ex.dica && !p.prova) { $('.msg', B).innerHTML = `<button class="lk dicab" id="dc">${ico('dica')} Dica</button>`; $('#dc', B).onclick = () => { if (fase === 'faz') { ex.dica(R); usouDica = 1; vibra('toque'); } }; }
    if (ouve && txt) { const so = $('.sons', R); if (so) { so.insertAdjacentHTML('afterend', '<button class="lk vesc">Ver escrito</button>'); $('.vesc', R).onclick = e => { e.currentTarget.outerHTML = `<div class="esct">${kp(txt, 'p', 'frase')}<span class="sub">${esc(H.roman(txt))}</span></div>`; }; } } [p, q[n]].forEach(x => { const t = x?.w?.ko || x?.s?.ko || x?.i?.ko || x?.toca; if (t) prepara(t); });
  }
  function termina() {
    fase = 'fim'; cala(); tempo(); const pc = feitos ? Math.round(certos / feitos * 100) : 100; $('.barra i', P).style.width = '100%'; const x = o.fim({ pc, erro, certos, feitos }) || {}; salva();
    R.innerHTML = `<div class="fim" style="display:flex;flex-direction:column;gap:20px"><div style="width:150px;margin:auto;background:var(--d);color:var(--on);padding:22px;border-radius:4px">${glifo(x.ic || '잘', 1)}</div><h1>${x.t || 'Sessão concluída'}</h1><p style="font-size:18px">${x.p || ''}</p>${x.html || ''}</div>`;
    rod('', '', x.bt || 'Voltar', () => { fecha(); x.vai?.(); }, x.bt2, () => { fecha(); x.vai2?.(); }); x.som && diz(x.som); if (pc >= 60) festa();
  }
  function tecla(e) {
    if ($('#folha').open || P.hidden) return; if (e.key === 'Enter' && e.target.id !== 'pu' && !e.isComposing && e.target.id !== 'sai') { const b = $('#ok', B); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    else if (e.key === 'Escape') $('#sai', P).click(); else if (fase === 'faz' && e.target.tagName !== 'INPUT') ex.tecla?.(e.key, R);
  }
  document.addEventListener('keydown', tecla); $('#volta', P).onclick = volta; $('#frente', P).onclick = frente;
  $('#sai', P).onclick = () => { if (fase === 'fim' || feitos < 4) return fecha(); folha(`<h2>Sair agora?</h2><p>${o.rev ? 'O que você já revisou fica salvo.' : 'Seu progresso nesta lição fica salvo. Na próxima vez você continua de onde parou.'}</p><div class="sons" style="justify-content:flex-end"><button class="btn l" data-x>Continuar aqui</button><button class="btn" id="simsai">Sair</button></div>`); $('#simsai').onclick = () => { $('#folha').close(); fecha(); }; };
  ses = { min: 0, fecha, q, get atual() { return atual; }, get fase() { return fase; }, get ex() { return ex; } }; if (!total) return fecha(); prox();
}
function retomada(id) { /* lição salva pela metade, ou null */
  const m = S.meio?.[id]; if (!m) return null; let ruim = 0;
  try { const q = JSON.parse(m.q, (k, v) => { if (v && v.$) { const i = achaItem(v.$); if (!i) ruim = 1; return i; } return v; }); if (ruim || !q.length || q.some(p => !p || !E[p.e]) || m.n >= q.length) throw 0; return { ...m, passos: q, pc: Math.round(m.n / q.length * 100) }; }
  catch { delete S.meio[id]; return null; }
}
function fazLicao(l, doZero) {
  if (doZero && S.meio) delete S.meio[l.id]; const m = retomada(l.id);
  if (m) avisa('Continuando de onde você parou.');
  sessao({
    cor: l.f.id, licao: l.id, retoma: m, passos: m ? m.passos : passosLicao(l), fim: ({ pc, erro }) => {
      if (S.meio) delete S.meio[l.id];
      const ja = S.done[l.id]; S.ultimo = l.id; S.done[l.id] = { p: Math.max(pc, ja?.p || 0), t: ja?.t || Date.now() };
      const ks = [...l.j.map(j => 'j:' + j.ko), ...l.w.map(w => 'w:' + w.ko), ...l.s.map(s => 's:' + s.ko)]; ks.forEach(k => { novo(k); if (erro.has(k)) nota(k, false); });
      const p = proxima(), it = l.w.slice(0, 10); return { ic: l.ic, t: LIC.every(x => S.done[x.id]) ? 'Jogakbo completo!' : 'Mais um retalho costurado', p: `${pc}% de acerto. Tudo daqui entra na sua revisão a partir de amanhã.`, html: `<div class="gota">${it.map(w => ko(w.ko)).join('')}</div>`, bt: p ? 'Próxima lição' : 'Voltar', vai: () => p && fazLicao(p), bt2: p ? 'Parar por aqui' : '' };
    }
  });
}
function fazRevisao(ks, rev = true) {
  sessao({ cor: proxima()?.f.id || 'hangul', rev, passos: ks.map((k, i) => passoRevisao(k, i)), fim: ({ pc, feitos }) => { const r = vencidos().length; return { ic: '또', t: 'Revisão feita', p: `${feitos} respostas, ${pc}% de acerto. ${r ? `Ainda há ${r} para hoje.` : 'Nada mais vencido hoje.'}`, bt: r ? 'Revisar mais' : 'Voltar', vai: () => r && fazRevisao(vencidos().slice(0, 20)), bt2: r ? 'Parar por aqui' : '' }; } });
}
function testaFase(f) {
  const faltam = f.ls.filter(l => !S.done[l.id]), ws = faltam.flatMap(l => l.w), ss = faltam.flatMap(l => l.s), js = faltam.flatMap(l => l.j);
  const P = mix([...pega(js, 5).map((j, i) => F[i % 2 ? 'jve' : 'jsom'](j, [...LET.values()])), ...pega(ws, js.length ? 7 : 6).map((w, i) => F[['ve', 'ouve', 'acha'][i % 3]](w, ws.length > 3 ? ws : [...PAL.values()])), ...pega(ss, 6).map((s, i) => F.frase(s, i))]).map(p => ({ ...p, re: 1 }));
  sessao({ cor: f.id, passos: P, fim: ({ pc }) => { const ok = pc >= 80; if (ok) faltam.forEach(l => { S.done[l.id] = { p: pc, t: Date.now(), pulou: 1 };[...l.j.map(j => 'j:' + j.ko), ...l.w.map(w => 'w:' + w.ko), ...l.s.map(s => 's:' + s.ko)].forEach((k, i) => novo(k, 3 + i % 9)); }); return ok ? { ic: '와', t: `${f.nome}: liberada`, p: `${pc}% de acerto. As lições foram marcadas como feitas e o conteúdo entra aos poucos na revisão.` } : { ic: '또', t: 'Melhor passar pela fase', p: `${pc}% de acerto. Com 80% você pula. As lições dela vão direto nos pontos que faltaram.` }; } });
}
