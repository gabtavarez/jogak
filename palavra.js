/* Toque numa palavra: significado, partícula, pronúncia e como se escreve. Também a festa de fim e as boas-vindas. */
const PART = { 에서는: 'lugar da ação + tópico', 에서: 'lugar da ação, ou origem', 에게: 'para (alguém)', 한테: 'para (alguém), informal', 까지: 'até', 부터: 'desde, a partir de', 처럼: 'como, igual a', 보다: 'do que (comparação)', 하고: 'e, com', 이랑: 'e, com (informal)', 랑: 'e, com (informal)', 으로: 'por, para, de (meio ou direção)', 로: 'por, para, de (meio ou direção)', 은: 'marca o assunto (tópico)', 는: 'marca o assunto (tópico)', 이: 'marca o sujeito', 가: 'marca o sujeito', 을: 'marca o objeto', 를: 'marca o objeto', 에: 'em, para, às (lugar, destino, tempo)', 도: 'também', 의: 'de (posse)', 만: 'só, apenas', 요: 'deixa educado', 이에요: 'é, sou (educado)', 예요: 'é, sou (educado)', 이야: 'é (informal)', 야: 'é (informal)', 입니다: 'é, sou (formal)' };
const PK = Object.keys(PART).sort((a, b) => b.length - a.length);
const FIMV = ['아요', '어요', '았어요', '었어요', '고', '지만', '면', '으면', '는', '은', '을', '기', '세요', '으세요', '습니다', '다', '는데', '려고', '으려고', '러', '으러', '고 싶어요', '지 마', '자', '네요', '잖아', 'ㄹ', 'ㄴ', 'ㄹ 거예요', 'ㅂ니다', '아', '어', '았어', '었어'].map(f => H.jamos(f.replace(/ /g, '')).join(''));
let VERB = null;
function verbos() { /* forma de dicionário (de "(가다)" nas palavras) -> palavra */
  if (VERB) return VERB; VERB = new Map();
  for (const w of PAL.values()) { const m = w.pt.match(/\(([가-힣]+다)\)/); if (m && !VERB.has(m[1])) VERB.set(m[1], w); }
  return VERB;
}
const temW = k => PAL.get(k) || (S.extra[k] && { ko: k, pt: S.extra[k], extra: 1 });
const DIC = {안녕히: "em paz (안녕히 가세요 = vá em paz, tchau)", 제: "meu, minha (forma humilde de 내)", 제가: "eu (sujeito, forma humilde)", 가브리엘: "Gabriel", 가브리엘이에요: "sou o Gabriel (가브리엘 + 이에요)", 가브리엘이라고: "chamado Gabriel (이라고 = que se chama)", 만나서: "ao conhecer, ao encontrar (만나다)", 아니에요: "não é, não sou (아니다, forma educada)", 아니야: "não é (아니다, informal)", 오천: "cinco mil", 십이월: "dezembro", 이십오일이에요: "é dia 25", 두: "dois (antes de contador)", 세: "três (antes de contador)", 마리: "contador de animais", 명: "contador de pessoas", 스물다섯: "vinte e cinco", 살이에요: "tem … anos (살 = anos de idade)", 시예요: "são … horas (시 = hora + 예요)", 시에: "às … horas", 좀: "um pouco; suaviza pedidos (tipo \"por favor\")", 무슨: "que, qual (tipo de)", 왔어요: "veio, cheguei (오다, passado)", 몇: "quantos, quanto", 어떻게: "como", 홍대입구역에서: "na estação Hongik Univ.", 이호선을: "a linha 2 (o metrô)", 번: "número; vez", 맵게: "de forma picante (맵다)", 매운: "picante (맵다)", 입어: "veste (입다)", 입고: "vestindo (입다)", 봐도: "mesmo se tentar (보다 + 도)", 돼요: "pode, tudo bem (되다)", 됐어요: "ficou, virou (되다, passado)", 되세요: "é, chama (되다, honorífico)", 되어: "tornando-se (되다)", 계산할게요: "vou pagar (계산하다)", 조금: "um pouco", 깎아: "dê desconto (깎다)", 체크인할: "fazer check-in", 수: "possibilidade; ㄹ 수 있다 = poder", 맡길: "deixar sob guarda (맡기다)", 싶어요: "quero (고 싶다, educado)", 싶어: "quero (고 싶다, informal)", 불러: "chame (부르다)", 한번: "uma vez", 기다려: "espere (기다리다)", 거예요: "vai (futuro: ㄹ 거예요)", 계속: "continuamente", 그: "esse, aquele", 그건: "isso (그것은)", 막혀서: "porque está travado (막히다)", 추우니까: "porque está frio (춥다)", 있으면: "se tiver, se estiver", 있을: "que vai estar, que vai ter", 있었어요: "estava, tinha", 있어: "tem, está (informal)", 있고: "tem/está e", 있는데요: "tenho… (suaviza o pedido)", 있으세요: "tem? está? (honorífico)", 있습니다: "tem, há (formal)", 잘할: "que vai fazer bem", 잘하는: "que faz bem", 잘하시네요: "você é bom nisso (honorífico)", 잘못: "errado, errada", 들으면: "se ouvir (듣다)", 음식: "comida", 음식에: "à comida", 적이: "experiência (ㄴ 적이 있다 = já fiz)", 이번: "desta vez, este", 이번이: "desta vez é", 여행한: "que viajou", 번도: "nem uma vez", 가야: "precisa ir (아/어야 하다)", 피우면: "se fumar", 일어나야: "precisa acordar", 해도: "mesmo se fizer", 빛나: "brilha (빛나다)", 빛나요: "brilha (빛나다)", 꿈같아: "é como um sonho", 많아: "há muito (많다, informal)", 많아요: "há muito (많다)", 많이: "muito", 떠나지: "partir, deixar (떠나다)", 마: "não (~지 마 = não faça)", 마세요: "não faça (~지 마세요)", 포기하지: "desistir (포기하다)", 볼래: "quer ver? (보다)", 울지: "chorar (울다)", 잡아: "segure (잡다)", 말했잖아: "eu já disse", 아: "ah", 최고예요: "é o melhor", 나왔어요: "saiu, foi lançado (나오다)", 년: "ano(s)", 된: "que se tornou, que completou (되다)", 다음: "próximo", 주에: "na semana", 시험이지: "é prova, né", 생각인: "é uma ideia", 사람인데: "sou/é pessoa, e/mas", 만날까요: "vamos nos encontrar? (만나다)", 비싼데: "é caro, mas (비싸다)", 온다고: "dizem que vem (오다)", 가자고: "sugeriu ir (가다)", 연습하라고: "mandou praticar (연습하다)", 맛있대요: "dizem que é gostoso", 추워졌어요: "ficou frio (춥다)", 좋아하게: "passar a gostar (좋아하다)", 쉬워져요: "vai ficando fácil (쉽다)", 모아요: "junta, economiza (모으다)", 위해서: "para, com o objetivo de", 끝까지: "até o fim", 뵙게: "encontrar (honorífico de 보다)", 서울역입니다: "é a estação de Seul (formal)", 반갑습니다: "prazer em conhecer (formal)", 반이다: "é metade", 뛰어요: "bate, corre (뛰다)"};
function entende(t) {
  t = t.replace(/[^가-힣]/g, ''); if (!t) return null;
  const f = FRA.get(t); if (f) return { ko: t, pt: f.pt, frase: 1 };
  if (temW(t)) return { ...temW(t), forma: t };
  if (PART[t]) return { ko: t, pt: PART[t], so: 1 };
  if (DIC[t]) return { ko: t, pt: DIC[t], forma: t };
  const hada = b => { const w = verbos().get(b + '하다'); return w && { ko: b, pt: w.pt.replace(/\s*\([^)]*\)/, '').split(',')[0] + ' (de ' + b + '하다)' }; };
  if (hada(t)) return hada(t);
  for (const p of PK) if (t.length > p.length && t.endsWith(p)) { const b = t.slice(0, -p.length); if (temW(b)) return { ...temW(b), forma: t, part: p }; if (hada(b)) return { ...hada(b), forma: t, part: p }; }
  const jt = H.jamos(t).join(''); let best = null;
  for (const [d, w] of verbos()) {
    let st = d.slice(0, -1), j = jt;
    if (st.endsWith('하')) for (const [a, b] of [['했어요', '하았어요'], ['해요', '하어요'], ['해서', '하어서'], ['했어', '하았어'], ['해', '하어']]) if (t.endsWith(a)) j = H.jamos(t.slice(0, -a.length) + b).join('');
    const js = H.jamos(st).join(''); if (!j.startsWith(js)) continue; const resto = j.slice(js.length);
    if ((resto === '' || FIMV.includes(resto) || resto.startsWith('ㅇㅓ') || resto.startsWith('ㅇㅏ')) && (!best || js.length > best.n)) best = { n: js.length, d, w };
  }
  const hm = t.match(/^(.+?)(하|해|했)/); if (hm && temW(hm[1]) && !best) { const w = temW(hm[1]); return { ko: hm[1] + '하다', pt: 'fazer: ' + w.pt, forma: t, verbo: 1 }; }
  if (best && best.n >= 2) return { ko: best.d, pt: best.w.pt.replace(/\s*\([^)]*\)/, ''), forma: t, verbo: 1 };
  return null;
}
const SOMF = { ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' }, ENDF = { ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㅍ: 'ㅂ' };
function somFinal(esc_, fala, prox) { /* som do batchim nesta palavra: igual, muda, some ou passa para a próxima sílaba */
  if (H.CL[esc_]) return '';
  const base = ENDF[esc_] || esc_; if (!fala) return prox === 'ㅇ' ? 'mudo' : 'liga → ' + (H.RL[prox] || '');
  const f = ENDF[fala] || fala; return f === base ? SOMF[base] || '' : 'vira ' + (SOMF[f] || f);
}
function soletra(t) { /* blocos com traço animado e as letras de cada um */
  const cs = [...t], fs = [...H.say(t)], ok = fs.length === cs.length;
  return `<div class="sol">${cs.map((c, k) => [c, k]).filter(([c]) => H.isSyl(c) || H.isJ(c)).map(([c, k]) => `<div class="bl"><div class="gl">${glifo(c, 1, 8)}</div><div class="jm">${(H.isSyl(c) ? H.split(c).map((j, n) => [j, n]).filter(x => x[0]) : [[c, -1]]).flatMap(([j, n]) => [...(H.CL[j] || j)].map(x => [x, n, j])).map(([j, n, o]) => { const l = LET.get(j); let r = l?.r || H.RV[j] || H.RL[j] || '', cl = '';
    if (j === 'ㅇ' && n === 0) { r = 'mudo'; cl = 'mu'; }
    else if (n === 2) { const sf = ok && H.isSyl(fs[k]) ? somFinal(o, H.split(fs[k])[2], H.isSyl(fs[k + 1] || '') ? H.split(fs[k + 1])[0] : '') : ''; if (sf) { r = sf; if (/^(vira|liga)/.test(sf)) cl = 'mud'; if (sf === 'mudo') cl = 'mu'; } else if (!H.CL[o]) r = SOMF[ENDF[o] || o] || r; }
    return `<button data-jm="${j}"${cl ? ` class="${cl}"` : ''} title="${n === 2 ? 'batchim (final)' : ''}"><span lang="ko">${j}</span><small>${esc(r)}</small></button>`; }).join('')}</div></div>`).join('')}</div>`;
}
function consulta(t, alvo) {
  const ws = t.replace(/[^가-힣ㄱ-ㅣ ]/g, ' ').trim().split(/\s+/).filter(Boolean); if (ws.length > 1 && !FRA.get(ws.join(' '))) return varias(ws);
  t = t.replace(/[^가-힣ㄱ-ㅣ]/g, ''); if (!t) return;
  if (H.isJ(t) && t.length === 1 && LET.get(t)) return verLetra(t);
  const r = entende(t), base = r?.ko || t, dentro = !!ses, id = 'w:' + base, tem = !!S.srs[id];
  const frase = alvo?.closest('[data-fr]')?.dataset.fr, fr = frase && FRA.get(frase);
  folha(`<div class="cp">${fig(base, 'fgc')}<div class="cw"><span lang="ko" class="ko">${esc(t)}</span><span class="sons">${bsom(t)}${blen(t)}</span></div>${leitura(t)}
  ${r ? `<p class="pt">${esc(r.pt)}</p>${r.part ? `<p class="nt">${ko(base, 'b')} + ${ko(r.part, 'b')} <span class="sub">${esc(PART[r.part])}</span></p>` : r.verbo ? `<p class="nt">Forma conjugada de ${ko(base, 'b')}</p>` : ''}` : `<p class="pt sub" id="cpq">${pensa ? 'Ainda não está no curso.' : 'Esta palavra ainda não está no curso.'}</p>`}
  ${fr && fr.ko !== t ? `<p class="nt sub">Na frase: ${esc(fr.pt)}</p>` : ''}</div>
  <h3 class="cpt">Como se escreve <button class="lk p" id="rev">ver de novo</button></h3>${soletra(t)}
  <div class="sons" style="justify-content:flex-start;flex-wrap:wrap">${dentro ? '' : `<button class="btn l s" id="cpt">Treinar escrita</button>`}${r && !r.frase && !r.so && !tem ? `<button class="btn s d" id="cpg">Guardar na revisão</button>` : r && tem ? '<span class="sub p">Já está na sua revisão</span>' : ''}${!r && pensa ? '<button class="btn s d" id="cpi">Perguntar ao Claude</button>' : ''}</div>`);
  $('#folha').classList.add('cons'); diz(t, 0, null, !vozKo() && !fala);
  $('#rev').onclick = () => { const s = $('.sol', $('#folha')); s.outerHTML = soletra(t); liga1(); };
  const liga1 = () => $$('[data-jm]', $('#folha')).forEach(b => b.onclick = () => { const j = b.dataset.jm; if (LET.get(j)) verLetra(j); else diz(j); }); liga1();
  $('#cpt')?.addEventListener('click', () => { $('#folha').close(); treino(t, r?.pt || ''); });
  $('#cpg')?.addEventListener('click', e => { if (!PAL.has(base)) S.extra[base] = r.pt; novo(id); salva(); e.target.outerHTML = '<span class="sub p">Guardada. Volta amanhã na revisão.</span>'; nav(); });
  $('#cpi')?.addEventListener('click', async e => {
    const b = e.target; b.disabled = true; b.textContent = 'Perguntando…';
    try { const j = await pensa.json(`Palavra coreana: "${t}"${frase ? ` (na frase "${frase}")` : ''}. Para um brasileiro aprendendo coreano, responda SOMENTE JSON: {"base":"forma de dicionário em Hangul","pt":"significado curto em português do Brasil","nota":"uma frase curta explicando a forma: partícula, conjugação ou contração; ou string vazia"}`);
      if (!b.isConnected) return; const q = $('#cpq'); q.classList.remove('sub'); q.textContent = String(j.pt || ''); if (j.nota) q.insertAdjacentHTML('afterend', `<p class="nt">${rico(String(j.nota))}</p>`);
      const k = String(j.base || t).replace(/[^가-힣 ]/g, '').trim() || t; b.outerHTML = `<button class="btn s d" id="cpg2">Guardar ${esc(k)} na revisão</button>`;
      $('#cpg2').onclick = ev => { if (!PAL.has(k)) S.extra[k] = String(j.pt || ''); novo('w:' + k); salva(); ev.target.outerHTML = '<span class="sub p">Guardada.</span>'; nav(); };
    } catch (x) { if (b.isConnected) { b.disabled = false; b.textContent = x?.code === 'rate_limited' ? 'Espere um pouco e tente de novo' : 'Tentar de novo'; } }
  });
}
document.addEventListener('click', e => {
  const w = e.target.closest('.pw'); if (!w || e.target.closest('button,a,.op,.tile,[data-v],[data-diz],textarea,input')) return;
  e.stopPropagation(); if (ses && ses.fase === 'faz' && !ses.ex.livre && !ses.ex.consulta) return avisa('Responda primeiro. Depois toque na palavra para ver o que significa.');
  consulta(w.textContent, w);
});
$('#folha').addEventListener('close', () => $('#folha').classList.remove('cons'));

/* festa de retalhos ao fechar uma lição */
function festa(n = 34) {
  vibra('festa'); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const cs = ['#2b4a8f', '#cf3f69', '#f0b429', '#5c7f4c', '#74478a', '#c0402b', '#3b3945'], d = document.createElement('div'); d.className = 'festa'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = Array.from({ length: n }, () => { const s = 8 + Math.random() * 14; return `<i style="left:${Math.random() * 100}%;width:${s}px;height:${s * (.6 + Math.random() * .8)}px;background:${cs[Math.random() * 7 | 0]};--x:${(Math.random() - .5) * 220}px;--r:${(Math.random() - .5) * 900}deg;animation-delay:${Math.random() * .35}s;animation-duration:${1.6 + Math.random() * 1.2}s"></i>`; }).join('');
  document.body.append(d); setTimeout(() => d.remove(), 3400);
}
/* números que sobem */
function conta(root) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; $$('[data-n]', root).forEach(el => { const n = +el.dataset.n, t0 = performance.now(); if (!n) return; const f = t => { const p = Math.min(1, (t - t0) / 700); el.textContent = Math.round(n * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); }

/* boas-vindas, uma vez */
function boasVindas() {
  folha(`<h2>Como o Jogak funciona</h2><div class="bv">${[['아', 'Siga a trilha', 'Cada lição ensina poucas coisas e costura um retalho. Sem energia, sem limite: faça quantas quiser.'], ['뭐', 'Toque nas palavras', 'Qualquer palavra coreana sublinhada mostra o que significa, como se pronuncia e como se escreve, traço por traço.'], ['또', 'Revise um pouco por dia', 'O que você aprendeu volta na aba Revisar pouco antes de você esquecer.']].map(([g, t, p], i) => `<div style="--i:${i}"><span>${glifo(g, 1, 9)}</span><div><b>${t}</b><p class="sub p">${p}</p></div></div>`).join('')}</div><button class="btn d" data-x>Vamos lá</button>`);
  S.boas = 1; salva();
}

function varias(ws) { /* várias palavras: cada uma com o sentido, toque para abrir */
  const t = ws.join(' ');
  folha(`<div class="cp"><div class="cw"><span lang="ko" class="ko" style="font-size:clamp(28px,7vw,40px)">${esc(t)}</span><span class="sons">${bsom(t)}${blen(t)}</span></div>${leitura(t)}</div><h3 class="cpt">Palavra por palavra</h3><div class="pal" style="display:block">${ws.map(w => { const r = entende(w); return `<button data-w="${esc(w)}">${kp(w, 'span', 'k')}<span class="m"><span>${r ? esc(r.pt) : '<span class="sub">ainda não está no curso</span>'}</span>${r?.part ? `<span class="sub p">${esc(r.ko)} + ${esc(r.part)}</span>` : ''}</span></button>`; }).join('')}</div><p class="sub p">Toque numa palavra para ver como se escreve.</p>`);
  $('#folha').classList.add('cons'); diz(t, 0, null, !vozKo() && !fala); $$('[data-w]', $('#folha')).forEach(b => b.onclick = () => consulta(b.dataset.w));
}
