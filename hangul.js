/* Motor de Hangul: montar/desmontar sílabas, pronúncia real, romanização, traços. */
const H = (() => {
  const L = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
  const T = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const CL = { ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ' };
  const VC = { ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ' };
  const inv = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k])), CLi = inv(CL), VCi = inv(VC);
  const isSyl = c => c >= '가' && c <= '힣', isV = c => V.includes(c), isJ = c => c >= 'ㄱ' && c <= 'ㅣ';
  const split = c => { const n = c.charCodeAt(0) - 0xac00; return [L[n / 588 | 0], V[(n % 588) / 28 | 0], T[n % 28]]; };
  const join = (l, v, t = '') => String.fromCharCode(0xac00 + L.indexOf(l) * 588 + V.indexOf(v) * 28 + T.indexOf(t));

  /* teclas -> texto: aceita a sequência de jamos digitada e monta os blocos */
  function compose(keys) {
    let out = '', l = '', v = '', t = '';
    const flush = () => { out += l && v ? join(l, v, t) : l + v; l = v = t = ''; };
    for (const k of keys) {
      if (!isJ(k)) { flush(); out += k; continue; }
      if (isV(k)) {
        if (t) { const c = CL[t]; let m = t; if (c) { m = c[1]; t = c[0]; } else t = ''; flush(); l = m; v = k; }
        else if (v) { if (VCi[v + k]) v = VCi[v + k]; else { flush(); v = k; } }
        else v = k;
      } else if (!v) { if (l) flush(); l = k; }
      else if (!l) { flush(); l = k; }
      else if (!t) { if (T.includes(k)) t = k; else { flush(); l = k; } }
      else if (CLi[t + k]) t = CLi[t + k];
      else { flush(); l = k; }
    }
    flush(); return out;
  }
  const jamos = s => [...s].flatMap(c => isSyl(c) ? split(c).filter(Boolean) : isJ(c) ? [c] : []);
  const keysOf = s => [...s].flatMap(c => isSyl(c) ? split(c).filter(Boolean).flatMap(j => [...(CL[j] || VC[j] || j)]) : [...(CL[c] || VC[c] || c)]);

  const END = { ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄳ: 'ㄱ', ㄺ: 'ㄱ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㅀ: 'ㄹ', ㄻ: 'ㅁ', ㅍ: 'ㅂ', ㄿ: 'ㅂ', ㅄ: 'ㅂ' };
  const ASP = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' }, TEN = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' }, NAS = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
  const EXC = { 나의: '나에', 너의: '너에', 서울역은: '서울려근', 서울역에: '서울려게', 서울역: '서울력', 서울역입니다: '서울려김니다', 십육: '심뉵', 못해요: '모태요', 할일: '할릴' };
  function sayWord(w, tense) {
    if (EXC[w]) return EXC[w];
    const s = [...w].map(split);
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b = s[i + 1]; let t = a[2];
      if (i || a[0] !== 'ㅇ') { if (a[1] === 'ㅢ') a[1] = 'ㅣ'; }
      if (a[1] === 'ㅖ' && a[0] !== 'ㅇ' && a[0] !== 'ㄹ') a[1] = 'ㅔ';
      if (a[1] === 'ㅕ' && 'ㅈㅉㅊ'.includes(a[0])) a[1] = 'ㅓ';
      if (!t) continue;
      if (!b) { a[2] = END[t] || t; continue; }
      const n = b[0];
      if (n === 'ㅇ') {
        if (t === 'ㅇ') continue;
        if (t === 'ㅎ') { a[2] = ''; continue; }
        if (t === 'ㄶ' || t === 'ㅀ') { a[2] = ''; b[0] = CL[t][0]; continue; }
        if (b[1] === 'ㅣ' && (t === 'ㄷ' || t === 'ㅌ')) { a[2] = ''; b[0] = t === 'ㄷ' ? 'ㅈ' : 'ㅊ'; continue; }
        if (CL[t]) { a[2] = CL[t][0]; b[0] = CL[t][1] === 'ㅅ' ? 'ㅆ' : CL[t][1]; } else { a[2] = ''; b[0] = t; }
        continue;
      }
      if ('ㅎㄶㅀ'.includes(t)) {
        const rest = t === 'ㅎ' ? '' : CL[t][0];
        if (ASP[n] && n !== 'ㅂ') { a[2] = rest; b[0] = ASP[n]; continue; }
        if (n === 'ㅅ') { a[2] = rest; b[0] = 'ㅆ'; continue; }
        t = rest || (n === 'ㄴ' ? 'ㄴ' : 'ㄷ');
      }
      if (n === 'ㅎ') {
        if (t === 'ㅈ' || t === 'ㄵ') { a[2] = t === 'ㅈ' ? '' : 'ㄴ'; b[0] = 'ㅊ'; continue; }
        const e = END[t] || t;
        if (ASP[e]) { if (t === 'ㄺ' || t === 'ㄼ') a[2] = 'ㄹ'; else a[2] = ''; b[0] = ASP[t === 'ㄼ' ? 'ㅂ' : e]; continue; }
      }
      if (t === 'ㄺ' && n === 'ㄱ') { a[2] = 'ㄹ'; b[0] = 'ㄲ'; continue; }
      const hard = 'ㄵㄼㄾ'.includes(t); t = END[t] || t;
      if (NAS[t]) {
        if (n === 'ㄴ' || n === 'ㅁ') t = NAS[t]; else if (n === 'ㄹ') { t = NAS[t]; b[0] = 'ㄴ'; }
        else if (tense && TEN[n]) b[0] = TEN[n];
      } else if (hard && tense && TEN[n]) b[0] = TEN[n];
      else if ((t === 'ㅁ' || t === 'ㅇ') && n === 'ㄹ') b[0] = 'ㄴ';
      else if (t === 'ㄴ' && n === 'ㄹ') t = 'ㄹ';
      else if (t === 'ㄹ' && n === 'ㄴ') b[0] = 'ㄹ';
      a[2] = t;
    }
    return s.map(x => join(...x)).join('');
  }
  const say = (txt, tense = true) => txt.replace(/[가-힣]+/g, w => sayWord(w, tense));
  const RL = { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' };
  const RV = { ㅏ: 'a', ㅐ: 'ae', ㅑ: 'ya', ㅒ: 'yae', ㅓ: 'eo', ㅔ: 'e', ㅕ: 'yeo', ㅖ: 'ye', ㅗ: 'o', ㅘ: 'wa', ㅙ: 'wae', ㅚ: 'oe', ㅛ: 'yo', ㅜ: 'u', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu', ㅡ: 'eu', ㅢ: 'ui', ㅣ: 'i' };
  const RT = { '': '', ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' };
  const roman = txt => say(txt, false).replace(/[가-힣]+/g, w => [...w].map(split).map(([l, v, t], i, a) => (i && l === 'ㄹ' && a[i - 1][2] === 'ㄹ' ? 'l' : RL[l]) + RV[v] + RT[t]).join('')).replace(/[ㄱ-ㅣ]/g, j => RV[j] || RL[j]);

  /* número -> leitura sino-coreana, para conferir a fala transcrita com dígitos */
  const D = [...'영일이삼사오육칠팔구'];
  const num = n => { n = +n; if (!n) return D[0]; let o = ''; for (const [k, s] of [[1e4, '만'], [1e3, '천'], [100, '백'], [10, '십'], [1, '']]) { const q = n / k | 0; n %= k; if (q) o += (q === 1 && s ? '' : q > 9 ? num(q) : D[q]) + s; } return o; };
  const clean = s => s.replace(/[\d,.]*\d/g, m => num(m.replace(/\D/g, ''))).replace(/[^가-힣]/g, '');
  function likeness(a, b) {
    const x = jamos(say(clean(a))), y = jamos(say(clean(b))), m = x.length, n = y.length; if (!m || !n) return 0;
    let p = [...Array(n + 1).keys()];
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); p = c; }
    return 1 - p[n] / Math.max(m, n);
  }

  /* traços, em caixa 0–100, na ordem oficial */
  const arc = (cx, cy, r) => Array.from({ length: 33 }, (_, i) => { const a = -Math.PI / 2 - i / 32 * 2 * Math.PI; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const S = {
    ㄱ: [[[14, 18], [82, 18], [80, 45], [70, 86]]], ㄴ: [[[18, 14], [18, 80], [86, 80]]],
    ㄷ: [[[18, 18], [84, 18]], [[18, 18], [18, 80], [86, 80]]],
    ㄹ: [[[18, 14], [82, 14], [82, 48]], [[18, 48], [82, 48]], [[18, 48], [18, 84], [87, 84]]],
    ㅁ: [[[19, 18], [19, 82]], [[19, 18], [81, 18], [81, 82]], [[19, 82], [81, 82]]],
    ㅂ: [[[20, 12], [20, 86]], [[80, 12], [80, 86]], [[20, 48], [80, 48]], [[20, 86], [80, 86]]],
    ㅅ: [[[50, 12], [46, 42], [12, 86]], [[48, 38], [88, 86]]], ㅇ: [arc(50, 50, 37)],
    ㅈ: [[[15, 18], [83, 18], [52, 50], [12, 88]], [[53, 49], [88, 88]]],
    ㅊ: [[[38, 5], [62, 5]], [[15, 27], [83, 27], [52, 56], [12, 90]], [[53, 55], [88, 90]]],
    ㅋ: [[[14, 18], [82, 18], [80, 45], [70, 88]], [[14, 50], [79, 50]]],
    ㅌ: [[[18, 16], [84, 16]], [[18, 49], [82, 49]], [[18, 16], [18, 83], [86, 83]]],
    ㅍ: [[[12, 18], [88, 18]], [[35, 18], [35, 82]], [[65, 18], [65, 82]], [[10, 82], [90, 82]]],
    ㅎ: [[[38, 6], [62, 6]], [[12, 28], [88, 28]], [arc(50, 66, 25)][0]],
    ㅏ: [[[40, 0], [40, 100]], [[40, 47], [95, 47]]], ㅑ: [[[40, 0], [40, 100]], [[40, 34], [95, 34]], [[40, 60], [95, 60]]],
    ㅓ: [[[5, 47], [62, 47]], [[62, 0], [62, 100]]], ㅕ: [[[5, 34], [62, 34]], [[5, 60], [62, 60]], [[62, 0], [62, 100]]],
    ㅣ: [[[50, 0], [50, 100]]], ㅐ: [[[22, 3], [22, 97]], [[22, 47], [78, 47]], [[78, 0], [78, 100]]],
    ㅒ: [[[22, 3], [22, 97]], [[22, 34], [78, 34]], [[22, 60], [78, 60]], [[78, 0], [78, 100]]],
    ㅔ: [[[0, 47], [42, 47]], [[42, 3], [42, 97]], [[84, 0], [84, 100]]],
    ㅖ: [[[0, 34], [42, 34]], [[0, 60], [42, 60]], [[42, 3], [42, 97]], [[84, 0], [84, 100]]],
    ㅗ: [[[50, 8], [50, 72]], [[0, 72], [100, 72]]], ㅛ: [[[34, 8], [34, 72]], [[66, 8], [66, 72]], [[0, 72], [100, 72]]],
    ㅜ: [[[0, 28], [100, 28]], [[50, 28], [50, 98]]], ㅠ: [[[0, 28], [100, 28]], [[34, 28], [34, 98]], [[66, 28], [66, 98]]], ㅡ: [[[0, 50], [100, 50]]]
  };
  const fit = (st, [x, y, w, h]) => st.map(s => s.map(([a, b]) => [x + a * w / 100, y + b * h / 100]));
  const DBL = { ㄲ: 'ㄱㄱ', ㄸ: 'ㄷㄷ', ㅃ: 'ㅂㅂ', ㅆ: 'ㅅㅅ', ㅉ: 'ㅈㅈ' };
  const cons = (c, [x, y, w, h]) => { const d = DBL[c] || CL[c]; return d ? [...fit(S[d[0]], [x, y, w * .5, h]), ...fit(S[d[1]], [x + w * .5, y, w * .5, h])] : fit(S[c], [x, y, w, h]); };
  const flat = v => 'ㅗㅛㅜㅠㅡ'.includes(v);
  function strokes(c) {
    if (isJ(c)) {
      if (!isV(c)) return cons(c, DBL[c] ? [4, 18, 92, 64] : [14, 14, 72, 72]);
      if (VC[c]) return [...fit(S[VC[c][0]], [6, 42, 58, 40]), ...fit(S[VC[c][1]], [62, 8, 34, 84])];
      return flat(c) ? fit(S[c], [10, 26, 80, 48]) : fit(S[c], [26, 10, 50, 80]);
    }
    const [l, v, t] = split(c), m = VC[v]; let r;
    if (m) r = t ? [cons(l, [8, 5, 46, 32]), fit(S[m[0]], [4, 39, 56, 19]), fit(S[m[1]], [64, 4, 32, 54])] : [cons(l, [8, 8, 46, 44]), fit(S[m[0]], [4, 56, 58, 30]), fit(S[m[1]], [64, 5, 32, 90])];
    else if (flat(v)) r = t ? [cons(l, [22, 3, 56, 32]), fit(S[v], [6, 37, 88, 24])] : [cons(l, [20, 5, 60, 48]), fit(S[v], [5, 56, 90, 36])];
    else r = t ? [cons(l, [8, 6, 48, 46]), fit(S[v], [60, 3, 34, 54])] : [cons(l, [6, 18, 50, 62]), fit(S[v], [60, 5, 34, 90])];
    if (t) r.push(cons(t, [20, 64, 62, 33]));
    return r.flat();
  }
  return { L, V, T, CL, VC, split, join, compose, jamos, keysOf, say, roman, likeness, strokes, isSyl, isJ, isV, RL, RV };
})();
if (typeof module !== 'undefined') module.exports = H;
