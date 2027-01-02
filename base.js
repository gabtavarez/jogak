/* Base: dados do curso, progresso, áudio, voz e utilidades. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pw = s => esc(s).replace(/[가-힣]+/g, m => `<span class="pw">${m}</span>`);
const ko = (s, tag = 'span', cls = '') => `<${tag} lang="ko"${cls ? ` class="${cls}"` : ''}>${pw(s)}</${tag}>`;
const kp = (s, tag = 'span', cls = '') => `<${tag} lang="ko"${cls ? ` class="${cls}"` : ''}>${esc(s)}</${tag}>`;
const rico = s => esc(s).replace(/[가-힣ㄱ-ㅣ]+(?:[ .,?!]*[가-힣ㄱ-ㅣ]+)*[?!]?/g, m => `<span lang="ko">${m.replace(/[가-힣]+|[ㄱ-ㅣ]/g, w => `<span class="pw">${w}</span>`)}</span>`);
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pega = (a, n) => mix(a).slice(0, n);
const hoje = (d = 0) => { const t = new Date(); t.setDate(t.getDate() + d); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
const nu = s => s.replace(/\s*\([^)]*\)/g, '').trim();

const ICO = {
  trilha: '<path d="M3 3h10v8H3zM13 3h8v5h-8zM13 8h8v13h-8zM3 11h10v10H3z"/>', revisar: '<path d="M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7"/>',
  alfabeto: '<path d="M4 6h9v13M18 3v18M18 11h4"/>', praticar: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
  caderno: '<path d="M5 3h14v18H5zM9 3v18M13 8h3M13 12h3"/>', ajustes: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  som: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>', mic: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', volta: '<path d="M15 5l-7 7 7 7"/>', frente: '<path d="M9 5l7 7-7 7"/>', dica: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>', vai: '<path d="M5 12h14M13 6l6 6-6 6"/>', lento: '<path d="M4 9v6h4l5 4V5L8 9zM17 12h4"/>'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
/* letra desenhada com os traços reais, na ordem certa */
function glifo(txt, anima, esp = 8) {
  const cs = [...txt]; let n = 0;
  return `<svg class="g${anima ? ' an' : ''}" viewBox="-5 -5 ${cs.length * 110} 110" stroke-width="${esp}" role="img" aria-label="${esc(txt)}">` + cs.map((c, i) => `<g transform="translate(${i * 110})">` + H.strokes(c).map(s => `<path pathLength="1" style="--n:${n++}" d="M${s.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}"/>`).join('') + '</g>').join('') + '</svg>';
}

/* ---------- curso ---------- */
const ICN = { hangul: '아나바야커빠와밥음', inicio: '안나뭐있우십셋잔', rotina: '가봐집날안큰갔봄밥', viagem: '공길역맛옷방꿈약말', fluir: '내고왜면듣더곳첫꼭', musica: '너맘별난손네팬헐', intermediario: '듯데기말점꿈님일반', vida: '맘사친톡판색몸설직' };
const FASES = []; const PAL = new Map(), LET = new Map(), FRA = new Map();
{
  let f, l;
  for (const raw of CURSO.split('\n')) {
    const p = raw.slice(2).split(' | ').map(s => s.trim());
    switch (raw[0]) {
      case '#': FASES.push(f = { id: p[0], nome: p[1], cor: p[2], desc: p[3], ls: [] }); break;
      case '=': f.ls.push(l = { id: f.id + '-' + (f.ls.length + 1), f, t: p[0], meta: p[1], ic: [...ICN[f.id]][f.ls.length], g: [], j: [], w: [], s: [], d: [] }); break;
      case 'g': l.g.push({ t: p[0], p: p[1].split('//') }); break;
      case 'j': { const j = { ko: p[0], r: p[1], h: p[2], l }; l.j.push(j); LET.set(j.ko, j); break; }
      case 'w': { const w = { ko: p[0], pt: p[1], l }; l.w.push(w); if (!PAL.has(w.ko)) PAL.set(w.ko, w); break; }
      case 's': { const m = p[0].match(/\[(.+?)\]/), s = { raw: p[0], ko: p[0].replace(/[\[\]]/g, ''), pt: p[1], gap: m && m[1], op: p[2] ? p[2].split(', ') : [], l }; l.s.push(s); FRA.set(s.ko, s); break; }
      case 'd': { const d = raw.split(' | '); l.d.push({ q: d[0].slice(2), ko: d[1].trim(), pt: d[2].trim() }); }
    }
  }
}
const LIC = FASES.flatMap(f => f.ls);
const achaItem = k => k[0] === 'j' ? LET.get(k.slice(2)) : k[0] === 'w' ? PAL.get(k.slice(2)) || (S.extra[k.slice(2)] && { ko: k.slice(2), pt: S.extra[k.slice(2)], extra: 1 }) : FRA.get(k.slice(2));

/* ---------- progresso ---------- */
const VAZIO = () => ({ v: 1, done: {}, srs: {}, dias: {}, extra: {}, cfg: { rom: true, fala: true, voz: 1, meta: 10, t: 0, vib: 1 }, zerou: 0, boas: 0 });
let S = VAZIO(), nuvem = null, nuvemOk = false;
const CH = 'jogak';
function junta(a, b) { /* une dois aparelhos sem perder nada */
  if (!b || b.v !== 1) return a;
  if ((b.zerou || 0) > (a.zerou || 0)) return { ...VAZIO(), ...b }; if ((a.zerou || 0) > (b.zerou || 0)) return a;
  const o = { ...VAZIO(), ...a, done: { ...b.done, ...a.done }, srs: { ...b.srs }, dias: { ...b.dias }, extra: { ...b.extra, ...a.extra }, cfg: (b.cfg?.t || 0) > (a.cfg.t || 0) ? { ...a.cfg, ...b.cfg } : a.cfg };
  for (const k in a.srs) if (!o.srs[k] || a.srs[k].u >= o.srs[k].u) o.srs[k] = a.srs[k];
  o.boas = Math.max(a.boas || 0, b.boas || 0); o.conq = { ...(b.conq || {}), ...(a.conq || {}) }; o.semOk = { ...(b.semOk || {}), ...(a.semOk || {}) }; o.cartN = Math.max(a.cartN || 0, b.cartN || 0); o.conjN = Math.max(a.conjN || 0, b.conjN || 0); o.hist = { ...(b.hist || {}), ...(a.hist || {}) }; o.ouv = (a.ouv && Object.keys(a.ouv).length >= Object.keys(b.ouv || {}).length) ? a.ouv : b.ouv || a.ouv || {}; o.rap = { ...(b.rap || {}) }; for (const k in a.rap || {}) o.rap[k] = Math.max(a.rap[k], o.rap[k] || 0); o.topik = (a.topik || []).length >= (b.topik || []).length ? a.topik || [] : b.topik; o.importVisto = a.importVisto || b.importVisto || 0; o.dicaPw = Math.max(a.dicaPw || 0, b.dicaPw || 0); o.ultimo = a.ultimo || b.ultimo || '';
  o.meio = { ...(b.meio || {}) }; for (const k in a.meio || {}) if (!o.meio[k] || a.meio[k].t >= o.meio[k].t) o.meio[k] = a.meio[k];
  for (const k in o.meio) if (o.done[k] && o.done[k].t > o.meio[k].t) delete o.meio[k];
  for (const k in a.dias) { const x = a.dias[k], y = o.dias[k]; o.dias[k] = y ? { s: Math.max(x.s, y.s), n: Math.max(x.n, y.n), ok: Math.max(x.ok || 0, y.ok || 0) } : x; }
  return o;
}
try { S = junta(S, JSON.parse(localStorage.getItem(CH))); } catch { }
if (S.cfg.vib === undefined) S.cfg.vib = 1;
let grava = 0, gravando = null;
function salva() {
  try { localStorage.setItem(CH, JSON.stringify(S)); } catch { }
  clearTimeout(grava); grava = setTimeout(sobe, 1200);
}
async function sobe() {
  if (!nuvem || !nuvemOk) return; if (gravando) { await gravando; return sobe(); }
  gravando = nuvem.set({ json: JSON.stringify(S) }).catch(() => { }); await gravando; gravando = null;
}
async function desce() {
  if (!nuvem) return false;
  try {
    const s = await nuvem.get(); if (s.metadata?.fromCache) return false;
    const antes = JSON.stringify(S); if (s.exists) { try { S = junta(S, JSON.parse(s.data().json)); } catch { } }
    nuvemOk = true; if (JSON.stringify(S) !== antes) { try { localStorage.setItem(CH, JSON.stringify(S)); } catch { } return true; }
  } catch { } return false;
}
const dia = () => S.dias[hoje()] ||= { s: 0, n: 0 };
/* repetição espaçada: i = intervalo em dias, e = facilidade, d = dia da revisão, u = última vez */
function nota(k, ok) {
  const c = S.srs[k] || { i: 0, e: 2.3, x: 0 };
  if (ok) { c.i = c.i < 1 ? 1 : c.i < 3 ? 3 : c.i < 7 ? 7 : Math.min(240, Math.round(c.i * c.e)); c.e = Math.min(2.7, c.e + .05); }
  else { c.i = 0; c.x++; c.e = Math.max(1.4, c.e - .2); }
  c.d = hoje(c.i); c.u = Date.now(); S.srs[k] = c;
}
const novo = (k, i = 1) => { if (!S.srs[k]) S.srs[k] = { i, e: 2.3, x: 0, d: hoje(i), u: Date.now() }; };
const vencidos = () => Object.keys(S.srs).filter(k => S.srs[k].d <= hoje() && achaItem(k)).sort((a, b) => S.srs[a].i - S.srs[b].i || S.srs[a].u - S.srs[b].u);
const proxima = () => LIC.find(l => !S.done[l.id]);
const conhecidas = () => [...PAL.values()].filter(w => S.srs['w:' + w.ko]);

/* ---------- áudio ---------- */
let IDX = null; const PACK = {}, CLIP = new Map(); let AC, toc, fala = null, vez = 0;
const AUDV = 5;
fetch('audio/indice.json?v=' + AUDV).then(r => r.json()).then(j => { IDX = j; const l = proxima(); if (l) setTimeout(() => prepara((l.w[0] || {}).ko), 800); if (l?.f.id === 'hangul') setTimeout(() => prepara('아'), 1200); }).catch(() => { });
const el = new Audio(); el.preload = 'auto';
function wav(b, o, d) {
  const r = b.sampleRate, a = Math.max(0, o * r | 0), c = b.getChannelData(0).subarray(a, Math.min(b.length, a + d * r | 0)), v = new DataView(new ArrayBuffer(44 + c.length * 2));
  const t = (p, s) => [...s].forEach((x, i) => v.setUint8(p + i, x.charCodeAt(0)));
  t(0, 'RIFF'); v.setUint32(4, 36 + c.length * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, r, true); v.setUint32(28, r * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, c.length * 2, true);
  for (let i = 0; i < c.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, c[i])) * 32767, true);
  return URL.createObjectURL(new Blob([v], { type: 'audio/wav' }));
}
async function clipe(txt) {
  if (CLIP.has(txt)) return CLIP.get(txt); const e = IDX?.[txt]; if (!e) return null;
  PACK[e[0]] ||= fetch('audio/' + e[0] + '.mp3?v=' + AUDV).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => (AC ||= new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 24000)).decodeAudioData(b)).catch(x => { delete PACK[e[0]]; throw x; });
  const u = wav(await PACK[e[0]], e[1], e[2]); CLIP.set(txt, u); return u;
}
const prepara = t => clipe(t).catch(() => { });
const vozesKo = () => (window.speechSynthesis?.getVoices() || []).filter(v => v.lang.replace('_', '-').toLowerCase().startsWith('ko'));
const nota_ = v => (/premium/i.test(v.name) ? 4 : /enhanced|aprimorad|melhorad|neural|natural/i.test(v.name) ? 3 : /yuna|google|sunhi|heami/i.test(v.name) ? 2 : 1) - (/siri|grandma|grandpa|eddy|reed|rocko|shelley|flo|sandy/i.test(v.name) ? 3 : 0);
const vozKo = () => { const vs = vozesKo(); return vs.find(v => v.voiceURI === S.cfg.vozNome) || vs.sort((a, b) => nota_(b) - nota_(a))[0]; };
function cala() { vez++; el.pause(); window.speechSynthesis?.cancel(); fala?.stop?.(); marca(null); }
function marca(b) { toc?.classList.remove('toca'); toc = b; b?.classList.add('toca'); }
/* o iPhone só libera som depois de um toque: toca um silêncio no primeiro */
addEventListener('pointerdown', () => { if (el.src) return; el.src = wav({ sampleRate: 8000, length: 80, getChannelData: () => new Float32Array(80) }, 0, .01); el.play().catch(() => { }); }, { once: true, capture: true });
async function diz(txt, lento, botao, soGravado) {
  if (H.isJ(txt)) txt = H.isV(txt) ? H.join('ㅇ', txt) : H.join(txt, 'ㅏ');
  cala(); const eu = vez; marca(botao); const vel = (lento ? .68 : 1) * (S.cfg.voz || 1);
  try {
    const ap = S.cfg.vozAp && vozKo(); const u = ap ? null : await clipe(txt).catch(() => null); if (eu !== vez) return;
    if (u) { el.src = u; el.playbackRate = vel; el.preservesPitch = true; await el.play(); await new Promise(r => { el.onended = el.onpause = r; }); }
    else if (soGravado) return;
    else if (vozKo()) await new Promise(r => { const f = new SpeechSynthesisUtterance(txt); f.voice = vozKo(); f.lang = 'ko-KR'; f.rate = vel * .92; f.onend = f.onerror = r; speechSynthesis.speak(f); });
    else if (fala) await fala.speak(txt, { language: 'ko', rate: Math.max(.7, Math.min(1.5, vel)) });
    else avisa('Este texto novo não tem áudio gravado e seu aparelho não tem voz coreana instalada.');
  } catch { } finally { if (eu === vez) marca(null); }
}
const bsom = (t, c = '') => `<button class="som ${c}" data-diz="${esc(t)}" aria-label="Ouvir">${ico('som')}</button>`;
const blen = t => `<button class="som len" data-diz="${esc(t)}" data-len="1" aria-label="Ouvir devagar">${ico('lento')}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-diz]'); if (b) { e.stopPropagation(); diz(b.dataset.diz, b.dataset.len, b); } });

/* ---------- microfone: reconhecimento do navegador (ko-KR) ou ditado do Claude ---------- */
let ditado = null; const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let srNao = window.self !== window.top;
const temMic = () => !!ditado || (SR && !srNao);
function escuta(parcial) { /* devolve {fim: Promise<[textos]>, para()} ; precisa ser chamado direto do clique */
  cala(); let para, txt = '', ok, ruim; const fim = new Promise((a, b) => { ok = a; ruim = b; });
  if (ditado) {
    const off = [ditado.onPartial(({ text }) => parcial(txt + ' ' + text)), ditado.onFinal(({ text }) => { txt += ' ' + text; parcial(txt); }), ditado.onState(({ state }) => { if (state === 'idle') fecha(); })];
    let foi = 0; const fecha = () => { if (foi++) return; off.forEach(f => typeof f === 'function' && f()); ok([txt.trim()]); };
    const t = setTimeout(() => para(), 9000); para = () => { clearTimeout(t); Promise.resolve(ditado.stop()).catch(() => { }).then(fecha); };
    ditado.start().catch(e => { clearTimeout(t); if (!foi++) ruim(e); });
  } else {
    const r = new SR(); r.lang = 'ko-KR'; r.interimResults = true; r.maxAlternatives = 4; let alt = [];
    r.onresult = e => { const x = [...e.results]; alt = [...x[x.length - 1]].map(a => x.slice(0, -1).map(y => y[0].transcript).join('') + a.transcript); parcial(alt[0]); };
    r.onerror = e => { if (/not-allowed|service/.test(e.error)) { srNao = true; ruim({ code: 'not_granted' }); } }; r.onend = () => ok(alt); r.start(); para = () => r.stop();
  }
  return { fim, para: () => para() };
}

/* vibração: Vibration API no Android; no iPhone (iOS 18+) um interruptor nativo escondido dá o toque */
const vibra = (() => { let lab; const P = { toque: 8, leve: 14, ok: 22, erro: [30, 70, 30], festa: [25, 50, 25, 50, 70] };
  return t => { if (S.cfg.vib === 0) return; try {
    if (navigator.vibrate) { navigator.vibrate(P[t] || 10); return; }
    if (!lab) { lab = document.createElement('label'); lab.setAttribute('aria-hidden', 'true'); lab.style.cssText = 'position:fixed;left:-200px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none'; lab.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.append(lab); }
    const n = t === 'festa' ? 3 : t === 'erro' ? 2 : 1; for (let i = 0; i < n; i++) setTimeout(() => lab.click(), i * 110);
  } catch { } }; })();
let avT; function avisa(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('v'); clearTimeout(avT); avT = setTimeout(() => a.classList.remove('v'), 4200); }

/* ---------- o que só existe dentro do Claude: nuvem, ditado, voz, conversa ---------- */
let pensa = null;
async function liga() {
  const c = window.claude; if (!c?.use) return; const u = n => c.use(n).catch(() => null);
  u('dictation').then(x => ditado = x); u('tts').then(x => fala = x); u('sample').then(x => { if (x) { pensa = x; redesenha(); } });
  const [db, user] = await Promise.all([u('db'), u('user')]); if (!db || !user) return;
  try { const id = await user.id(); if (!id) return; nuvem = db.doc('data/users/' + id + '/progresso'); if (await desce()) redesenha(); sobe(); } catch { }
  document.addEventListener('visibilitychange', async () => { if (document.hidden) sobe(); else if (await desce()) redesenha(); });
}

/* ilustração da palavra (Fluent Emoji, MIT) */
const temImg = k => typeof IMG !== 'undefined' && !!IMG[k];
const fig = (k, c = '') => temImg(k) ? `<img class="fig ${c}" src="img/${IMG[k]}.svg" alt="" draggable="false">` : '';
