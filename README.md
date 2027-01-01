# Jogak

Curso de coreano em português, do Hangul ao intermediário. Site estático, sem build: `index.html` abre direto.

- `curso.js`: todo o conteúdo em texto (fases, lições, palavras, frases)
- `hangul.js`: montagem de sílabas, pronúncia real, romanização e traços
- `exercicios.js`, `telas.js`, `base.js`: exercícios, telas, progresso e áudio
- `audio/`: vozes geradas com Supertonic

## Ligar o login com Google (Firebase)

O código já está pronto em `nuvem.js`. Falta criar o projeto e colar a configuração.

1. Em https://console.firebase.google.com, crie um projeto (pode chamar de `jogak`). Não precisa de Analytics.
2. **Authentication → Sign-in method → Google**: ative e salve.
3. **Authentication → Settings → Authorized domains**: adicione `jogak-mu.vercel.app`.
4. **Firestore Database → Create database** (modo produção, região `southamerica-east1`). Em **Rules**, cole:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{db}/documents {
       match /progresso/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

5. **Project settings → Your apps → Web (</>)**: registre um app e copie o objeto `firebaseConfig`.
6. Em `nuvem.js`, troque `const FIREBASE = null;` pelo objeto (bastam `apiKey`, `authDomain`, `projectId` e `appId`). Faça commit: a Vercel publica sozinha.

No app da tela de início do iPhone, o login usa redirecionamento. Se ele voltar sem entrar, use **Entrar com Google** no Safari uma vez: depois o progresso sincroniza nos dois.
