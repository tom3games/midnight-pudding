// 韓国語（2026-12-02）。日本語の文から訳す。寝言は短く、説明は한다체。
;(function () {
  const D = window.MP_DATA
  const FAM = { sister: ['누나', '쿨쿨'], dad: ['아빠', '드르렁'], dog: ['강아지', '푸스스'], mom: ['엄마', '고고고'] }
  for (const f of D.FAMILY) { f.ko = FAM[f.id][0]; f.snoreKo = FAM[f.id][1] }
  const IT = { pudding: '푸딩', karaage: '닭튀김', cheesecake: '치즈케이크', yogurt: '누나의 요거트', beer: '아빠의 캔맥주', cake: '홀케이크' }
  for (const i of D.ITEMS) i.ko = IT[i.id]
  D.SUB_OK.ko = ['푸딩 하나로 참은 대단한 사람', '조금 욕심낸 사람', '다이어트는 내일부터', '냉장고 절반을 들고 나온 사람', '가족의 아침밥을 없앤 사람', '냉장고를 비워 버린 전설']
  const NG = { sister: '누나에게 들킨 야식범', dad: '아빠와 눈이 마주친 야식범', dog: '강아지에게 신고당한 사람', mom: '엄마에게 잡힌 현행범', dawn: '아침 햇살을 받은 야식범' }
  for (const k in NG) D.SUB_NG[k].ko = NG[k]
  const OK = {
    sister: ['그거…내…요거트…', '음냐…내 최애가…귀여워…', '…이름…써 놨는데…'],
    dad: ['음냐…푸딩은…하루에 하나만…', '드르렁…냉장고…닫았나…', '…그거…아빠 맥주…'],
    dog: ['…왕…(다 봤어)', '…끼잉…(나도…)', '…음냐…멍…(공범)'],
    mom: ['가계부…푸딩값이…안 맞아…', '누구야…한밤중에…부스럭…', '다이어트…내일부터…라며…'],
  }
  const BAD = {
    sister: ['사진 찍었어. 가족 단톡방에 보낼게', '그거 내 거 맞지?', '다이어트 중 아니었어?'],
    dad: ['…아빠 맥주만은 돌려줘', '아빠는 아무것도 못 봤다. 잔다', '한 입만 줘'],
    dog: ['멍! (신고했어요)', '멍멍! (나눠줘)', '끼잉 (내 몫은?)'],
    mom: ['지금이 몇 시인 줄 알아', '다이어트 중 아니었어?', '그거 내일 도시락용인데'],
  }
  for (const k in OK) { D.TALK.ok[k].ko = OK[k]; D.TALK.ng[k].ko = BAD[k] }
  D.STR.ko = {
    full: '한밤의 푸딩 작전',
    title1: '한밤의', title2: '푸딩 작전', tag: '가족이 깨기 전에, 냉장고의 푸딩을 가져와라.',
    start: '시작', how: '게임 방법', howA: '게임 방법', back: '돌아가기', go: '해 보기',
    howTitle: '게임 방법',
    how1pc: '스페이스 키나 마우스를 <b>누르고 있는 동안만</b> 나아간다. 떼면 멈춘다.', how1sp: '화면을 <b>누르고 있는 동안만</b> 나아간다. 손가락을 떼면 멈춘다.',
    how2: '가족의 <b>코골이가 큰 동안</b>만 움직여라. 조용할 때 움직이면 “음…?” 게이지가 쌓인다. 코골이는 <b>갑자기 뚝 멈추기도</b> 한다.',
    how3: '<b>삐걱거리는 판자</b>와 <b>장난감</b>은 소리가 난다. 코골이에 묻혀서 밟아라. <b>잠결에 걷는 아빠</b>가 돌아다닌다. 부딪히면 안아 버린다.',
    how4: '냉장고는 눌러서 연다. 계속 누르면 <b>계속 꺼낸다</b>. 떼면 닫고 돌아간다. <b>불빛에 엄마와 강아지가 깨기 쉽다</b>.',
    how5: '가족이 <b>일어나 앉으면 바로 얼어라</b>. 보고 있는 동안 움직이면 발각. 아침 4:10까지 내 방으로.',
    tutPc: '스페이스 키나<br>마우스를 <b>누르는 동안</b> 나아간다', tutSp: '화면을 <b>누르는 동안</b> 나아간다',
    tut2: '코골이가 <b>큰 동안</b>만 움직여라', tutGo: '탭해서 시작', tutGoPc: '클릭해서 시작',
    holdPc: '누른 채로 나아간다', holdSp: '누른 채로 나아간다',
    sigGo: '지금이야!', sigStop: '조용히…', sigFreeze: '얼음!', sigFridge: '눌러서 열어라', sigGrab: '누르면 집고 / 떼면 돌아간다', sigFull: '더는 못 들어! 놔!',
    toDawn: '아침까지', creak: '삐걱', toy: '삑', hmm: '음…?', apnea: '뚝…', wake: '…누구?', door: '끼이익', close: '탁',
    hug: '음냐…베개…', hugMe: '놔줘~!', got: '획득!',
    caughtMom: '뭐 하는 거야', caughtDad: '…푸딩?', caughtSis: '그거 내 거야!', caughtDog: '멍!', caughtMe: '히이익~!',
    dawnMsg: '따르르릉! 아침이다!', yum: '행복해~', mogu: '냠냠',
    resOk: '성공', resNg: '발각', ninja: '야식 닌자', minarai: '야식 견습', kyu: '급', dan: '단', kaiden: '마스터',
    xPost: 'X에 올리기', rItems: '가져온 것', rWakes: '깨운 횟수', rTime: '기록', rTurns: '뒤척임', sec: '초', ko: '개', kai: '번',
    talkOk: '가족의 잠꼬대', talkNg: '가족의 한마디',
    again: '한 번 더', homeA: '타이틀로', toTitle: '타이틀', skip: '탭해서 건너뛰기',
    lang: 'KO', none: '없음', rest: '그 외',
  }
})()
