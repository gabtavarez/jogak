/* Conteúdo extra: histórias graduadas, pares de sons e temas do simulado. */
const HIST = [
  { id: 'h1', t: 'A manhã do Minsu', ko: '민수의 아침', depois: 'inicio-8', linhas: [
    ['민수는 학생이에요.', 'Minsu é estudante.'],
    ['아침에 카페에 가요.', 'De manhã ele vai a uma cafeteria.'],
    ['커피 한 잔하고 빵을 주문해요.', 'Ele pede um café e um pão.'],
    ['커피는 사천 원이에요.', 'O café custa quatro mil wons.'],
    ['민수는 여기에서 책을 읽어요.', 'Minsu lê um livro aqui.']],
    perg: [['O que o Minsu pede?', ['Um café e um pão', 'Um chá e um bolo', 'Só água', 'Um kimchi']], ['Quanto custa o café?', ['4.000 wons', '5.000 wons', '1.000 wons', '40.000 wons']], ['O que ele faz na cafeteria?', ['Lê um livro', 'Estuda inglês', 'Encontra a mãe', 'Dorme']]] },
  { id: 'h2', t: 'Um fim de semana', ko: '주말', depois: 'rotina-9', linhas: [
    ['토요일에 친구를 만났어요.', 'No sábado encontrei um amigo.'],
    ['우리는 같이 영화를 봤어요.', 'Vimos um filme juntos.'],
    ['영화가 정말 재미있었어요.', 'O filme foi muito divertido.'],
    ['그리고 떡볶이를 먹었어요.', 'Depois comemos tteokbokki.'],
    ['떡볶이는 조금 매웠어요.', 'O tteokbokki estava um pouco apimentado.'],
    ['일요일에는 집에서 쉬었어요.', 'No domingo descansei em casa.']],
    perg: [['O que fizeram no sábado?', ['Viram um filme', 'Foram à praia', 'Jogaram futebol', 'Estudaram']], ['Como estava o tteokbokki?', ['Um pouco apimentado', 'Sem gosto', 'Frio', 'Doce demais']], ['O que fez no domingo?', ['Descansou em casa', 'Trabalhou', 'Viajou', 'Foi ao show']]] },
  { id: 'h3', t: 'Primeira vez em Seul', ko: '서울 여행', depois: 'viagem-9', linhas: [
    ['저는 처음으로 서울에 왔어요.', 'Vim a Seul pela primeira vez.'],
    ['공항에서 지하철을 탔어요.', 'Peguei o metrô no aeroporto.'],
    ['명동역에서 내렸어요.', 'Desci na estação Myeongdong.'],
    ['호텔은 역 근처에 있었어요.', 'O hotel ficava perto da estação.'],
    ['저녁에 삼겹살을 먹었어요.', 'À noite comi samgyeopsal.'],
    ['내일은 궁에 갈 거예요.', 'Amanhã vou a um palácio.']],
    perg: [['Como saiu do aeroporto?', ['De metrô', 'De táxi', 'De ônibus', 'A pé']], ['Onde ficava o hotel?', ['Perto da estação', 'Perto do mar', 'No aeroporto', 'Longe do centro']], ['O que vai fazer amanhã?', ['Ir a um palácio', 'Voltar para casa', 'Ir a Busan', 'Trabalhar']]] },
  { id: 'h4', t: 'Por que estudo coreano', ko: '한국어 공부', depois: 'fluir-9', linhas: [
    ['저는 한국 노래를 좋아해서 한국어를 공부해요.', 'Estudo coreano porque gosto de música coreana.'],
    ['처음에는 정말 어려웠지만 지금은 재미있어요.', 'No começo foi bem difícil, mas agora é divertido.'],
    ['매일 삼십 분씩 연습해요.', 'Pratico trinta minutos todo dia.'],
    ['시간이 있으면 드라마도 봐요.', 'Quando tenho tempo, também vejo dramas.'],
    ['내년에 한국에 가면 한국어로 말하고 싶어요.', 'Quando for à Coreia ano que vem, quero falar em coreano.']],
    perg: [['Por que estuda coreano?', ['Porque gosta de música coreana', 'Por causa do trabalho', 'Porque mora na Coreia', 'Por causa da escola']], ['Quanto pratica por dia?', ['30 minutos', '3 horas', '10 minutos', '1 hora']], ['O que quer fazer na Coreia?', ['Falar em coreano', 'Comprar roupas', 'Ver um jogo', 'Estudar inglês']]] },
  { id: 'h5', t: 'Dia de show', ko: '콘서트 날', depois: 'musica-8', linhas: [
    ['드디어 콘서트 날이야!', 'Finalmente chegou o dia do show!'],
    ['응원봉을 들고 친구랑 갔어.', 'Fui com uma amiga levando o lightstick.'],
    ['모두 같이 노래했어.', 'Todo mundo cantou junto.'],
    ['내 최애가 나를 봤어!', 'Meu bias olhou para mim!'],
    ['정말 꿈같았어.', 'Pareceu um sonho.']],
    perg: [['O que levou ao show?', ['O lightstick', 'Um presente', 'Uma câmera', 'Um livro']], ['Com quem foi?', ['Com uma amiga', 'Sozinho', 'Com a mãe', 'Com o namorado']], ['Como foi?', ['Pareceu um sonho', 'Foi chato', 'Choveu muito', 'Foi cancelado']]] },
  { id: 'h6', t: 'Um sábado sem fim', ko: '게임하는 날', depois: 'vida-5', linhas: [
    ['토요일 밤에 친구랑 피시방에 갔어.', 'Sábado à noite fui com um amigo à lan house.'],
    ['처음 세 판은 다 졌어.', 'Perdemos as três primeiras partidas.'],
    ['그래도 포기하지 않았어.', 'Mesmo assim não desistimos.'],
    ['마지막 판에서 친구가 캐리했어.', 'Na última partida meu amigo carregou o time.'],
    ['결국 이겼어! 진짜 꿀잼이었어.', 'No fim ganhamos! Foi divertido demais.']],
    perg: [['Onde foram?', ['À lan house', 'Ao cinema', 'A um café', 'Ao parque']], ['O que aconteceu nas três primeiras partidas?', ['Perderam todas', 'Ganharam todas', 'Empataram', 'Não jogaram']], ['Como terminou?', ['Ganharam no fim', 'Desistiram', 'O computador quebrou', 'Foram embora cedo']]] },
  { id: 'h7', t: 'A entrevista', ko: '면접', depois: 'intermediario-8', linhas: [
    ['오늘 저는 서울에서 면접을 봤습니다.', 'Hoje fiz uma entrevista em Seul.'],
    ['팀장님이 제 경력에 대해 물어보셨습니다.', 'O líder da equipe perguntou sobre minha experiência.'],
    ['저는 브라질에서 개발자로 삼 년 일했다고 했습니다.', 'Disse que trabalhei três anos como desenvolvedor no Brasil.'],
    ['면접이 끝나고 긴장이 조금 풀렸습니다.', 'Quando a entrevista acabou, relaxei um pouco.'],
    ['결과는 다음 주에 나온다고 합니다.', 'Dizem que o resultado sai semana que vem.']],
    perg: [['Onde foi a entrevista?', ['Em Seul', 'Em Busan', 'No Brasil', 'Online']], ['Sobre o que perguntaram?', ['A experiência profissional', 'A família', 'O salário', 'A comida favorita']], ['Quando sai o resultado?', ['Semana que vem', 'Hoje', 'Amanhã', 'Daqui a um ano']]] }
];
/* pares de sons: grupos que o ouvido brasileiro confunde */
const OUV = [
  { n: 'ㄱ · ㅋ · ㄲ', d: 'Relaxado, soprado ou travado.', g: [['가', '카', '까'], ['고', '코', '꼬'], ['구', '쿠', '꾸'], ['기', '키', '끼'], ['굴', '꿀']] },
  { n: 'ㄷ · ㅌ · ㄸ', d: 'O mesmo trio com a língua nos dentes.', g: [['다', '타', '따'], ['도', '토', '또'], ['디', '티', '띠'], ['달', '탈', '딸']] },
  { n: 'ㅂ · ㅍ · ㅃ', d: 'O trio com os lábios.', g: [['바', '파', '빠'], ['보', '포', '뽀'], ['비', '피', '삐'], ['불', '풀', '뿔'], ['방', '빵']] },
  { n: 'ㅈ · ㅊ · ㅉ', d: 'O trio do "tch".', g: [['자', '차', '짜'], ['조', '초', '쪼'], ['지', '치', '찌'], ['자다', '차다', '짜다']] },
  { n: 'ㅅ · ㅆ', d: 'S normal ou s apertado.', g: [['사', '싸'], ['소', '쏘'], ['시', '씨'], ['살', '쌀'], ['사다', '싸다']] },
  { n: 'ㅓ · ㅗ', d: 'Ó aberto ou ô de lábios redondos.', g: [['어', '오'], ['거', '고'], ['서', '소'], ['너', '노'], ['거기', '고기']] },
  { n: 'ㅡ · ㅜ', d: 'Lábios esticados ou redondos.', g: [['으', '우'], ['그', '구'], ['스', '수'], ['드', '두']] },
  { n: 'Final ㄴ · ㅇ · ㅁ', d: 'Onde a sílaba termina: língua, garganta ou lábios.', g: [['반', '방', '밤'], ['간', '강', '감'], ['산', '상', '삼']] }
];
/* tema de cada lição, para o simulado ("무엇에 대한 이야기입니까?") */
const TEMA = { 'inicio-5': '가족', 'inicio-6': '가격', 'inicio-8': '음식', 'rotina-2': '취미', 'rotina-4': '시간', 'rotina-8': '날씨', 'rotina-9': '음식', 'viagem-1': '여행', 'viagem-3': '교통', 'viagem-4': '음식', 'viagem-5': '쇼핑', 'viagem-6': '숙소', 'viagem-8': '건강', 'musica-7': '취미', 'vida-1': '기분', 'vida-2': '사랑', 'vida-5': '게임', 'vida-6': '옷', 'vida-7': '건강', 'vida-8': '날짜', 'vida-9': '직업', 'intermediario-8': '일' };
const TEMA_PT = { 가족: 'família', 가격: 'preço', 음식: 'comida', 취미: 'hobby', 시간: 'horário', 날씨: 'clima', 여행: 'viagem', 교통: 'transporte', 쇼핑: 'compras', 숙소: 'hospedagem', 건강: 'saúde', 기분: 'sentimento', 사랑: 'amor', 게임: 'jogo', 옷: 'roupa', 날짜: 'data', 직업: 'profissão', 일: 'trabalho' };
