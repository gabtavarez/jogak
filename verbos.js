/* Conjugador: regulares, 하다 e irregulares (ㅂ, ㄷ, ㅅ, ㅎ, 르, ㅡ, ㄹ). */
const CONJ = (() => {
  const S_ = s => new Set(s.split(' '));
  const IRR_B = S_('춥 덥 맵 어렵 쉽 귀엽 부끄럽 외롭 무섭 가볍 무겁 즐겁 반갑 아름답 고맙 차갑 뜨겁 시끄럽 가깝 더럽 돕 곱 그립 밉 새롭 싱겁 괴롭 놀랍 두렵 간지럽 사랑스럽 자연스럽 어지럽');
  const IRR_D = S_('듣 걷 묻 싣 깨닫 일컫'), IRR_S = S_('낫 짓 붓 잇 젓 긋'), IRR_H = S_('그렇 이렇 저렇 어떻 빨갛 파랗 노랗 하얗 까맣 동그랗');
  const claro = v => v === 'ㅏ' || v === 'ㅗ' || v === 'ㅑ';
  const sp = c => H.split(c), jo = (l, v, t = '') => H.join(l, v, t);
  function tipo(st) {
    const [, v, t] = sp(st.at(-1));
    if (st.endsWith('하')) return 'ha';
    if (IRR_H.has(st)) return 'h';
    if (t === 'ㅂ' && IRR_B.has(st)) return 'b';
    if (t === 'ㄷ' && IRR_D.has(st)) return 'd';
    if (t === 'ㅅ' && IRR_S.has(st)) return 's';
    if (st.length > 1 && st.endsWith('르') && !['따르', '치르', '들르'].includes(st)) return 'reu';
    if (!t && v === 'ㅡ') return 'eu';
    if (t === 'ㄹ') return 'l';
    return t ? 'c' : 'v';
  }
  function aeo(st) { /* a forma com 아/어: 가, 먹어, 해, 추워, 몰라 */
    const T = tipo(st), pre = st.slice(0, -1), [l, v, t] = sp(st.at(-1));
    switch (T) {
      case 'ha': return pre + '해';
      case 'h': return pre + jo(l, v === 'ㅑ' ? 'ㅒ' : 'ㅐ');
      case 'b': return pre + jo(l, v) + (st === '돕' || st === '곱' ? '와' : '워');
      case 'd': return pre + jo(l, v, 'ㄹ') + (claro(v) ? '아' : '어');
      case 's': return pre + jo(l, v) + (claro(v) ? '아' : '어');
      case 'reu': { const [pl, pv] = sp(pre.at(-1)); return pre.slice(0, -1) + jo(pl, pv, 'ㄹ') + (claro(pv) ? '라' : '러'); }
      case 'eu': { if (!pre) return jo(l, 'ㅓ'); const pv = sp(pre.at(-1))[1]; return pre + jo(l, claro(pv) ? 'ㅏ' : 'ㅓ'); }
      default: {
        if (t) return st + (claro(v) ? '아' : '어');
        const m = { ㅏ: 'ㅏ', ㅓ: 'ㅓ', ㅐ: 'ㅐ', ㅔ: 'ㅔ', ㅕ: 'ㅕ', ㅗ: 'ㅘ', ㅜ: 'ㅝ', ㅣ: 'ㅕ', ㅚ: 'ㅙ', ㅘ: 'ㅘ', ㅝ: 'ㅝ', ㅙ: 'ㅙ', ㅞ: 'ㅞ', ㅒ: 'ㅒ', ㅖ: 'ㅖ' };
        return m[v] ? pre + jo(l, m[v]) : st + (claro(v) ? '아' : '어');
      }
    }
  }
  const passado = st => { const a = aeo(st), [l, v] = sp(a.at(-1)); return a.slice(0, -1) + jo(l, v, 'ㅆ'); };
  function com(st, e) { /* terminações com (으): 면, 세요, ㄴ, ㄹ 거예요 */
    const T = tipo(st), pre = st.slice(0, -1), [l, v] = sp(st.at(-1)); let s = st;
    if (T === 'b') s = pre + jo(l, v) + '우';
    else if (T === 'd') s = pre + jo(l, v, 'ㄹ') + '으';
    else if (T === 's') s = pre + jo(l, v) + '으';
    else if (T === 'h') s = pre + jo(l, v);
    else if (T === 'l') { if (/^[ㄴㅂ]|^세|^시/.test(e)) s = pre + jo(l, v); else if (e[0] === 'ㄹ') return st + e.slice(1); else return st + e; }
    else if (T === 'c') s = st + '으';
    if (/^[ㄹㄴㅂ]/.test(e)) { const [a, b] = sp(s.at(-1)); return s.slice(0, -1) + jo(a, b, e[0]) + e.slice(1); }
    return s + e;
  }
  const formal = st => { const T = tipo(st); if (T === 'l') return com(st, 'ㅂ니다'); return sp(st.at(-1))[2] ? st + '습니다' : com(st, 'ㅂ니다'); };
  const mod = (st, adj) => adj ? (/[있없]$/.test(st) ? st + '는' : com(st, 'ㄴ')) : (tipo(st) === 'l' ? st.slice(0, -1) + jo(...sp(st.at(-1)).slice(0, 2)) + '는' : st + '는');
  const neg = (st, adj) => !adj && st.length > 1 && st.endsWith('하') ? st.slice(0, -1) + ' 안 해요' : '안 ' + aeo(st) + '요';
  function tudo(dic, adj) {
    const st = dic.slice(0, -1), a = aeo(st), p = passado(st);
    const F = [
      ['Presente educado', a + '요', 'O jeito do dia a dia com qualquer pessoa.'],
      ['Passado', p + '어요', 'Algo que já aconteceu.'],
      ['Futuro e plano', com(st, 'ㄹ 거예요'), adj ? 'Vai ser, deve ser.' : 'Vou fazer, pretendo.'],
      ['Formal', formal(st), 'Notícias, trabalho, anúncios.'],
      ['Informal (banmal)', a, 'Com amigos próximos.'],
      ['Passado informal', p + '어', 'Com amigos próximos.'],
      ['Negação', neg(st, adj), 'Não, com 안.'],
      ['Negação formal', st + '지 않아요', 'Não, com 지 않다.'],
      ...(adj ? [] : [
        ['Querer', st + '고 싶어요', 'Quero fazer.'],
        ['Estou fazendo', st + '고 있어요', 'Agora mesmo.'],
        ['Pedido gentil', com(st, '세요'), 'Faça, por favor.'],
        ['Faça para mim', a + ' 주세요', 'Pedido de favor.'],
        ['Conseguir', com(st, 'ㄹ 수 있어요'), 'Posso, consigo.'],
        ['Vamos (informal)', st + '자', 'Convite entre amigos.']]),
      ['Precisar', a + '야 해요', 'Tenho que.'],
      ['Se, quando', com(st, '면'), 'Condição.'],
      ['Porque', a + '서', 'Motivo neutro.'],
      ['Mas', st + '지만', 'Contraste.'],
      ['Antes de um nome', mod(st, adj), adj ? 'Descreve: ' + mod(st, adj) + ' 것.' : 'O que faz: ' + mod(st, adj) + ' 사람.']
    ];
    if (!adj) F.push(['Antes de um nome (passado)', com(st, 'ㄴ'), 'O que fez: ' + com(st, 'ㄴ') + ' 사람.']);
    return F;
  }
  return { tudo, aeo, tipo, formal, com, passado };
})();
if (typeof module !== 'undefined') module.exports = CONJ;
