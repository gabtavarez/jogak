/* Modos extras de Praticar (histórias, ouvido, simulado) e o painel de progresso. */
const volta_ = () => { cala(); M.innerHTML = ''; vaiPara('praticar'); };

/* ---------- histórias ---------- */
function historias() {
  scrollTo(0, 0); M.dataset.d = 'fluir'; S.hist ||= {};
  M.innerHTML = `<div class="hist"><div class="cab"><h1>Histórias</h1><p class="sub">Textos curtos, do mais fácil ao mais difícil. Ouça, toque nas palavras e responda três perguntas no fim.</p></div><div class="hl">${HIST.map(h => { const l = LIC.find(x => x.id === h.depois), r = S.hist[h.id], ok = !l || S.done[l.id]; return `<button class="hc${r ? ' lida' : ''}" data-h="${h.id}" data-d="${l?.f.id || 'hangul'}"><span lang="ko">${esc(h.ko)}</span><b>${esc(h.t)}</b><small>${r ? `Lida: ${r.pc}% nas perguntas` : ok ? 'No seu nível' : 'Melhor depois de “' + esc(l.t) + '”'}</small></button>`; }).join('')}</div><button class="lk" id="vt">Voltar para os treinos</button></div>`;
  $('#vt').onclick = volta_; $$('[data-h]', M).forEach(b => b.onclick = () => lerHist(HIST.find(h => h.id === b.dataset.h)));
}
function lerHist(h) {
  scrollTo(0, 0); const l = LIC.find(x => x.id === h.depois); M.dataset.d = l?.f.id || 'fluir'; let tocando = 0;
  M.innerHTML = `<div class="hist" style="max-width:760px"><div class="cab"><p lang="ko" class="sub">${esc(h.ko)}</p><h1>${esc(h.t)}</h1></div><div class="chips" style="margin-top:0"><button class="btn d s" id="ht">Ouvir tudo</button><button class="chip" id="htr" aria-pressed="false">Mostrar tradução</button></div><div class="hls">${h.linhas.map(([k, pt], i) => `<div class="ver" data-fr="${esc(k)}" data-i="${i}"><div class="lf">${ko(k, 'span', 'k')}${bsom(k, 'p')}</div>${S.cfg.rom ? `<span class="sub p">${esc(H.roman(k))}</span>` : ''}<span class="tr" hidden>${esc(pt)}</span></div>`).join('')}</div><div class="chips"><button class="btn d" id="hp">Responder as perguntas</button><button class="lk" id="vt">Outras histórias</button></div></div>`;
  $('#vt').onclick = () => { tocando = 0; cala(); historias(); };
  $('#htr').onclick = e => { const on = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', on); e.target.classList.toggle('on', on); e.target.textContent = on ? 'Ocultar tradução' : 'Mostrar tradução'; $$('.tr', M).forEach(t => t.hidden = !on); };
  $('#ht').onclick = async e => {
    if (tocando) { tocando = 0; cala(); e.target.textContent = 'Ouvir tudo'; return; } tocando = 1; e.target.textContent = 'Parar';
    for (const d of $$('.hls .ver', M)) { if (!tocando || !d.isConnected) break; $$('.hls .ver', M).forEach(x => x.classList.toggle('on', x === d)); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); await diz(d.dataset.fr); await new Promise(r => setTimeout(r, 350)); }
    tocando = 0; if (e.target.isConnected) { e.target.textContent = 'Ouvir tudo'; $$('.hls .ver', M).forEach(x => x.classList.remove('on')); }
  };
  $('#hp').onclick = () => { tocando = 0; cala(); const ps = h.perg.map(([q, ops]) => { const o = mix(ops); return { e: 'escolhe', titulo: esc(q), ops: o.map(t => ({ t })), c: o.indexOf(ops[0]), re: 1 }; });
    sessao({ cor: M.dataset.d, passos: ps, fim: ({ pc }) => { S.hist ||= {}; S.hist[h.id] = { pc: Math.max(pc, S.hist[h.id]?.pc || 0), t: Date.now() }; return { ic: h.ko[0], t: 'História entendida', p: `${pc}% nas perguntas.`, bt: 'Outras histórias', vai: () => historias() }; } }); };
}

/* ---------- ouvido: pares de sons ---------- */
function ouvido() {
  scrollTo(0, 0); M.dataset.d = 'hangul'; S.ouv ||= {};
  M.innerHTML = `<div class="hist"><div class="cab"><h1>Treino de ouvido</h1><p class="sub">Sons que o ouvido brasileiro confunde. Ouça e escolha qual foi dito. Ouça também a versão lenta.</p></div><div class="hl">${OUV.map((o, i) => { const s = S.ouv[o.n]; return `<button class="hc" data-o="${i}"><span lang="ko">${esc(o.n)}</span><b>${esc(o.d)}</b><small>${s?.n ? `${Math.round(s.ok / s.n * 100)}% de acerto em ${s.n}` : 'Ainda não treinado'}</small></button>`; }).join('')}<button class="hc" data-o="-1" data-d="vida"><span lang="ko">전부</span><b>Todos misturados</b><small>Um pouco de cada par</small></button></div><button class="lk" id="vt">Voltar para os treinos</button></div>`;
  $('#vt').onclick = volta_;
  $$('[data-o]', M).forEach(b => b.onclick = () => { const i = +b.dataset.o, cs = i < 0 ? OUV : [OUV[i]];
    const ps = Array.from({ length: 12 }, () => { const o = pega(cs, 1)[0], g = pega(o.g, 1)[0], alvo = pega(g, 1)[0]; return { e: 'escolhe', titulo: 'Qual você ouviu?', q: `<div class="sons">${bsom(alvo, 'g2')}${blen(alvo)}</div>`, toca: alvo, q4: 1, ops: g.map(t => ({ t, ko: 1 })), c: g.indexOf(alvo), resp: { ko: alvo, pt: o.d }, ouv: o.n, re: 1 }; });
    sessao({ cor: 'hangul', passos: ps, fim: ({ pc }) => ({ ic: '귀', t: 'Ouvido treinado', p: `${pc}% de acerto. ${pc < 70 ? 'Use o botão lento e repita em voz alta: falar ajuda a ouvir.' : 'Seu ouvido está pegando a diferença.'}`, bt: 'Treinar outro par', vai: () => ouvido() }) }); });
}

/* ---------- simulado no formato do TOPIK I ---------- */
const cab_ = (faixa, ko_, pt) => `<p class="tk" lang="ko">[${faixa}] ${esc(ko_)}</p><p class="sub p">${esc(pt)}</p>`;
function simulado() {
  scrollTo(0, 0); M.dataset.d = 'intermediario'; const hs = (S.topik || []).slice(-5).reverse();
  M.innerHTML = `<div class="hist" style="max-width:760px"><div class="cab"><h1>Simulado TOPIK I</h1><p class="sub">20 questões no formato da prova oficial de coreano, nível inicial: 10 de ouvir e 10 de ler, com os enunciados em coreano. Sem dicas e sem romanização.</p><p class="sub p">É uma estimativa feita com o conteúdo do curso, não a prova oficial.</p></div>${hs.length ? `<div class="hsim">${hs.map(h => `<div><b>${h.pc}</b><span class="sub p">${new Date(h.t).toLocaleDateString('pt-BR')}</span></div>`).join('')}</div>` : ''}<div class="chips"><button class="btn d" id="sg">Começar o simulado</button><button class="lk" id="vt">Voltar para os treinos</button></div></div>`;
  $('#vt').onclick = volta_; $('#sg').onclick = fazSimulado;
}
function fazSimulado() {
  const pares = LIC.flatMap(l => l.d.flatMap((d, i) => d.q === 'A' && l.d[i + 1]?.q === 'B' ? [[d, l.d[i + 1]]] : [])), bs = pares.map(p => p[1]);
  const temas = LIC.filter(l => TEMA[l.id]).flatMap(l => l.s.map(s => [s, TEMA[l.id]])), tws = [...new Set(Object.values(TEMA))];
  const opT = t => mix([t, ...pega(tws.filter(x => x !== t), 3)]);
  const P = [
    ...pega(pares, 5).map(([a, b]) => { const o = mix([b, ...pega(bs.filter(x => x.ko !== b.ko), 3)]); return { e: 'escolhe', titulo: '듣기', q: cab_('1~5', '다음을 듣고 알맞은 대답을 고르십시오.', 'Ouça e escolha a resposta adequada.') + `<div class="sons">${bsom(a.ko, 'g2')}</div>`, toca: a.ko, ops: o.map(x => ({ t: x.ko, ko: 1 })), c: o.indexOf(b), resp: b, prova: 1, re: 1 }; }),
    ...pega(temas, 5).map(([s, t]) => { const o = opT(t); return { e: 'escolhe', titulo: '듣기', q: cab_('6~10', '무엇에 대한 이야기입니까?', 'Sobre o que é a fala?') + `<div class="sons">${bsom(s.ko, 'g2')}</div>`, toca: s.ko, q4: 1, ops: o.map(x => ({ t: x, ko: 1 })), c: o.indexOf(t), resp: { ko: t, pt: TEMA_PT[t] + ': ' + s.pt }, prova: 1, re: 1 }; }),
    ...pega([...FRA.values()].filter(s => s.gap && s.op.length >= 2), 5).map(s => { const o = mix([s.gap, ...s.op]); return { e: 'escolhe', titulo: '읽기', q: cab_('11~15', '빈칸에 들어갈 가장 알맞은 것을 고르십시오.', 'Escolha o que completa a lacuna.') + `<p class="frase" lang="ko">${esc(s.raw.replace(/\[.+?\]/, '(   )'))}</p>`, ops: o.map(x => ({ t: x, ko: 1 })), c: o.indexOf(s.gap), resp: s, prova: 1, re: 1 }; }),
    ...pega(temas, 5).map(([s, t]) => { const o = opT(t); return { e: 'escolhe', titulo: '읽기', q: cab_('16~20', '무엇에 대한 내용입니까?', 'Sobre o que é o texto?') + `<p class="frase" lang="ko">${esc(s.ko)}</p>`, q4: 1, ops: o.map(x => ({ t: x, ko: 1 })), c: o.indexOf(t), resp: { ko: t, pt: TEMA_PT[t] + ': ' + s.pt }, prova: 1, re: 1 }; })
  ];
  sessao({ cor: 'intermediario', passos: P, fim: ({ pc }) => { (S.topik ||= []).push({ t: Date.now(), pc }); S.topik = S.topik.slice(-20); const nv = pc >= 80 ? 'perto do nível 2 do TOPIK I' : pc >= 50 ? 'perto do nível 1 do TOPIK I' : 'ainda antes do nível 1'; return { ic: '시', t: `${pc} de 100`, p: `Estimativa: ${nv}. Repita depois de avançar na trilha para ver a evolução.`, bt: 'Ver simulados', vai: () => simulado() }; } });
}

/* ---------- painel de progresso (aba Revisar) ---------- */
function painel() {
  const ws = Object.keys(S.srs).filter(k => k[0] === 'w').length, ld = LIC.filter(l => S.done[l.id]).length, ds = Object.entries(S.dias).filter(([, d]) => d.n), min = Math.round(ds.reduce((a, [, d]) => a + d.s, 0) / 60);
  const ult = Array.from({ length: 14 }, (_, i) => { const k = hoje(i - 13); return [k, Math.round((S.dias[k]?.s || 0) / 60)]; }), mx = Math.max(10, ...ult.map(x => x[1]));
  const sete = Array.from({ length: 7 }, (_, i) => S.dias[hoje(-i)]).filter(d => d?.ok != null), acN = sete.reduce((a, d) => a + d.n, 0), acO = sete.reduce((a, d) => a + d.ok, 0);
  const err = Object.keys(S.srs).filter(k => S.srs[k].x > 0 && achaItem(k)).sort((a, b) => S.srs[b].x - S.srs[a].x).slice(0, 8), ouv = OUV.filter(o => S.ouv?.[o.n]?.n), tp = (S.topik || []).slice(-6), hl = Object.keys(S.hist || {}).length;
  return `<section class="sec painel"><h2>Seu progresso</h2><div class="kp">${[[ws, 'palavras aprendidas'], [`${ld}<small>/${LIC.length}</small>`, 'lições feitas'], [ds.length, ds.length === 1 ? 'dia de estudo' : 'dias de estudo'], [min < 60 ? min + '<small>min</small>' : (min / 60).toFixed(1).replace('.', ',') + '<small>h</small>', 'estudando no total']].map(([n, t]) => `<div><strong>${n}</strong><span class="sub p">${t}</span></div>`).join('')}</div>
  <h3>Últimos 14 dias</h3><div class="bar14">${ult.map(([k, m]) => `<div title="${m} min"><i style="height:${Math.max(m ? 6 : 2, m / mx * 100)}%;opacity:${m ? 1 : .25}"></i><span>${+k.slice(8)}</span></div>`).join('')}</div><p class="sub p">Minutos por dia. Meta: ${S.cfg.meta} min.</p>
  ${acN ? `<h3>Acerto nos últimos 7 dias</h3><div class="fb"><div class="fp" style="width:100%"><i style="width:${Math.round(acO / acN * 100)}%;background:var(--ok)"></i></div><b>${Math.round(acO / acN * 100)}%</b></div>` : ''}
  <h3>Lições por fase</h3><div class="fases">${FASES.map(f => { const o = f.ls.filter(l => S.done[l.id]).length; return `<div data-d="${f.id}"><span>${esc(f.nome)}</span><div class="fp"><i style="width:${o / f.ls.length * 100}%"></i></div><span class="sub p">${o}/${f.ls.length}</span></div>`; }).join('')}</div>
  ${ouv.length ? `<h3>Ouvido</h3><div class="fases">${ouv.map(o => { const s = S.ouv[o.n], p = Math.round(s.ok / s.n * 100); return `<div><span lang="ko">${esc(o.n)}</span><div class="fp"><i style="width:${p}%;background:${p < 70 ? 'var(--no)' : 'var(--ok)'}"></i></div><span class="sub p">${p}%</span></div>`; }).join('')}</div>` : ''}
  ${tp.length ? `<h3>Simulado TOPIK I</h3><div class="hsim">${tp.map(h => `<div><b>${h.pc}</b><span class="sub p">${new Date(h.t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</span></div>`).join('')}</div>` : ''}
  ${hl ? `<p class="sub" style="margin-top:14px">${hl} de ${HIST.length} histórias lidas.</p>` : ''}
  ${err.length ? `<h3>O que você mais erra</h3><div class="gota" style="justify-content:flex-start">${err.map(k => `<button class="chip" data-v="${esc(k)}">${kp(achaItem(k).ko)} <span class="sub p">${S.srs[k].x}×</span></button>`).join('')}</div>` : ''}</section>`;
}

/* ---------- teste de rapidez: 60 segundos, letras ou palavras ---------- */
let ACs; function bip(ok) { /* som curto de acerto (duas notas subindo) ou de erro (zumbido grave) */
  try { ACs ||= new (window.AudioContext || window.webkitAudioContext)(); if (ACs.state === 'suspended') ACs.resume(); const t = ACs.currentTime;
    (ok ? [880, 1320] : [196, 147]).forEach((f, i) => { const o = ACs.createOscillator(), g = ACs.createGain(), t0 = t + i * (ok ? .08 : .11); o.type = ok ? 'sine' : 'square'; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(ok ? .28 : .09, t0 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + (ok ? .2 : .26)); o.connect(g).connect(ACs.destination); o.start(t0); o.stop(t0 + .3); }); } catch { }
}
function rapido() {
  scrollTo(0, 0); M.dataset.d = 'musica'; S.rap ||= {};
  const md = [['letras', '아', 'Letras', 'Vê a letra, toca o som: vogais e consoantes.'], ['palavras', '말', 'Palavras', 'Vê a palavra, toca o significado.']];
  M.innerHTML = `<div class="hist"><div class="cab"><h1>Teste de rapidez</h1><p class="sub">60 segundos no total e 5 segundos por pergunta. Acerte o máximo que conseguir: errar ou deixar o tempo acabar custa 3 segundos.</p></div><div class="hl">${md.map(([k, g, t, d]) => `<button class="hc" data-m="${k}" data-d="${k === 'letras' ? 'hangul' : 'musica'}"><span lang="ko">${g}</span><b>${t}</b><small>${esc(d)}${S.rap[k] ? ` Recorde: ${S.rap[k]}` : ''}</small></button>`).join('')}</div><button class="lk" id="vt">Voltar para os treinos</button></div>`;
  $('#vt').onclick = volta_; $$('[data-m]', M).forEach(b => b.onclick = () => jogoRapido(b.dataset.m));
}
function jogoRapido(modo) {
  scrollTo(0, 0); M.dataset.d = modo === 'letras' ? 'hangul' : 'musica';
  const letras = [...LET.values()], conhec = conhecidas().length >= 20 ? conhecidas() : LIC.slice(0, 20).flatMap(l => l.w), pool = modo === 'letras' ? letras : conhec;
  const txt = x => modo === 'letras' ? x.ko : x.ko, resp = x => modo === 'letras' ? x.r : nu(x.pt);
  let baralho = [], qFim = 0, pts = 0, seq = 0, melhor = 0, fim = Date.now() + 60000, atual, vivo = true, erros = [], trava = false, raf;
  M.innerHTML = `<div class="rap"><div class="rt"><div class="rbar"><i></i></div><b id="rs">0</b></div><div class="rcard"><div class="qt"><i></i></div><div id="rg" lang="ko"></div><p class="sub p" id="rq"></p></div><div class="ops q" id="ro"></div><p class="sub p" style="text-align:center" id="rc"></p><button class="lk" id="rx">Parar</button></div>`;
  const novaQ = () => {
    if (!baralho.length) { baralho = mix(pool); if (atual && baralho[0].ko === atual.ko) baralho.push(baralho.shift()); } const a = baralho.shift();
    atual = a; qFim = Date.now() + 5000; const vistos = new Set([resp(a)]), ops = [a];
    for (const x of mix(pool)) { if (ops.length === 4) break; const r = resp(x); if (vistos.has(r)) continue; vistos.add(r); ops.push(x); }
    const o = mix(ops); $('#rg').innerHTML = modo === 'letras' ? glifo(a.ko, 0, 9) : esc(a.ko); $('#rg').className = modo;
    $('#rq').textContent = modo === 'letras' ? (H.isV(a.ko) ? 'vogal' : 'consoante') : '';
    $('#ro').innerHTML = o.map((x, i) => `<button class="op" data-i="${i}">${esc(resp(x))}</button>`).join('');
    $$('#ro .op').forEach((b, i) => b.onclick = () => escolhe(o[i], b));
  };
  const escolhe = (x, b) => {
    if (!vivo || trava) return; const ok = !!x && x.ko === atual.ko; bip(ok);
    if (ok) { pts++; seq++; melhor = Math.max(melhor, seq); b.classList.add('ok'); $('#rs').textContent = pts; $('#rs').classList.remove('pop'); void $('#rs').offsetWidth; $('#rs').classList.add('pop'); $('#rc').textContent = seq >= 3 ? `${seq} seguidas` : ''; setTimeout(() => vivo && novaQ(), 160); }
    else { seq = 0; fim -= 3000; erros.push(atual); b?.classList.add('no'); trava = true; $$('#ro .op').forEach(e => { if (e.textContent === resp(atual)) e.classList.add('ok'); }); $('#rc').textContent = x ? 'menos 3 segundos' : 'Tempo esgotado: menos 3 segundos'; $('.rcard').classList.add('erro'); setTimeout(() => { trava = false; $('.rcard')?.classList.remove('erro'); if (vivo) novaQ(); }, 700); }
  };
  const tick = () => { if (!vivo || !$('.rap')) return; const r = Math.max(0, fim - Date.now()); $('.rbar i').style.width = r / 600 + '%'; $('.rbar').classList.toggle('pouco', r < 10000); if (r <= 0) return acaba(); if (!trava) { const q = Math.max(0, qFim - Date.now()); $('.qt i').style.width = q / 50 + '%'; $('.qt').classList.toggle('pouco', q < 2000); if (q <= 0) escolhe(null, null); } raf = requestAnimationFrame(tick); };
  const acaba = () => {
    vivo = false; cancelAnimationFrame(raf); document.removeEventListener('keydown', tecla); S.rap ||= {}; const rec = pts > (S.rap[modo] || 0); if (rec) S.rap[modo] = pts; dia().n += pts + erros.length; salva(); if (rec && pts) festa();
    const er = [...new Map(erros.map(e => [e.ko, e])).values()].slice(0, 12);
    M.innerHTML = `<div class="rap fimr"><p class="sub">${modo === 'letras' ? 'Letras' : 'Palavras'} em 60 segundos</p><strong class="rnum">${pts}</strong><p>${rec && pts ? 'Novo recorde!' : `Recorde: ${S.rap[modo] || 0}.`} Maior sequência: ${melhor}.</p>${er.length ? `<h3>Para revisar</h3><div class="chw">${er.map(e => `<button data-diz="${esc(e.ko)}"><span lang="ko">${esc(e.ko)}</span><em>${esc(resp(e))}</em></button>`).join('')}</div>` : ''}<div class="chips" style="justify-content:center"><button class="btn d" id="rn">Jogar de novo</button><button class="lk" id="rv">Outro modo</button></div></div>`;
    $('#rn').onclick = () => jogoRapido(modo); $('#rv').onclick = rapido;
  };
  const tecla = e => { if (+e.key >= 1 && +e.key <= 4) $$('#ro .op')[+e.key - 1]?.click(); };
  document.addEventListener('keydown', tecla);
  $('#rx').onclick = () => { fim = Date.now(); };
  novaQ(); tick();
}
