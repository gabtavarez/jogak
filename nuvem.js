/* Login com Google e progresso na nuvem, pelo Firebase.
   Para ligar: crie o projeto no Firebase (passo a passo no README.md) e cole a configuração abaixo. */
const FIREBASE = null; // exemplo: { apiKey: '...', authDomain: 'jogak-xxxx.firebaseapp.com', projectId: 'jogak-xxxx', appId: '...' }

let fbUser = null, fbPronto = false, fbErro = '';
const dentroDoClaude = () => !!window.claude?.use; /* dentro do Claude o progresso já usa a conta do Claude */
async function fbCarrega() {
  if (!FIREBASE || dentroDoClaude()) return;
  try {
    const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
    for (const f of ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js'])
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + f; s.onload = ok; s.onerror = no; document.head.append(s); });
    firebase.initializeApp(FIREBASE); fbPronto = true;
    firebase.auth().getRedirectResult().catch(e => { fbErro = e.code || 'erro'; });
    firebase.auth().onAuthStateChanged(async u => {
      fbUser = u;
      if (u) { nuvem = firebase.firestore().collection('progresso').doc(u.uid); nuvemOk = false; if (await desce()) redesenha(); sobe(); }
      else { nuvem = null; nuvemOk = false; }
      if (tela === 'ajustes' && !ses) T.ajustes();
    });
    document.addEventListener('visibilitychange', async () => { if (!fbUser) return; if (document.hidden) sobe(); else if (await desce()) redesenha(); });
  } catch { fbErro = 'Não deu para carregar o login. Confira a internet.'; }
}
async function fbEntra() {
  const p = new firebase.auth.GoogleAuthProvider(), app = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  try { if (app) await firebase.auth().signInWithRedirect(p); else await firebase.auth().signInWithPopup(p); }
  catch (e) { if (/popup|operation-not-supported|web-storage/.test(e.code || '')) await firebase.auth().signInWithRedirect(p).catch(x => avisa('Não deu para entrar: ' + (x.code || 'erro'))); else if (!/cancelled|closed/.test(e.code || '')) avisa('Não deu para entrar: ' + (e.code || 'erro')); }
}
function contaHTML() {
  if (dentroDoClaude()) return '';
  if (!FIREBASE) return '<div><div><b>Conta Google</b><p class="sub p">O login já está pronto no código, falta ligar o Firebase. Enquanto isso, use o código de cópia abaixo para levar o progresso entre aparelhos.</p></div></div>';
  if (!fbPronto) return `<div><div><b>Conta Google</b><p class="sub p">${esc(fbErro || 'Carregando…')}</p></div></div>`;
  return fbUser ? `<div><div><b>Conta Google</b><p class="sub p">Conectado como ${esc(fbUser.email || fbUser.displayName || 'você')}. O progresso sincroniza sozinho entre todos os aparelhos.</p></div><button class="chip" id="fbs">Sair</button></div>`
    : `<div><div><b>Conta Google</b><p class="sub p">Entre para guardar o progresso na nuvem e continuar em qualquer aparelho.${fbErro ? ' Último erro: ' + esc(fbErro) : ''}</p></div><button class="btn d s" id="fbe">Entrar com Google</button></div>`;
}
function ligaConta() { $('#fbe')?.addEventListener('click', fbEntra); $('#fbs')?.addEventListener('click', async () => { await sobe(); await firebase.auth().signOut(); }); }
fbCarrega();
