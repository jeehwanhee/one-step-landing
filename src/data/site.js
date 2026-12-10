// =====================================================================
// 한걸음, 랜딩 페이지의 모든 문구·링크·SEO 정보는 이 파일에서 고칩니다.
// 화면 구조(컴포넌트)는 건드리지 않고 여기 값만 바꾸면 반영돼요.
// =====================================================================

export const SITE = {
  url: 'https://onestep.jeehwanhee.com',
  appName: '한걸음,',
  // 검색어 "한걸음 앱"에 맞춘 제목/설명
  title: '한걸음, - 하루 하나, 작은 일상 퀘스트 앱',
  description:
    '한걸음 앱은 무기력하거나 생활이 흐트러진 날, 물 한 잔·창문 열기처럼 오늘 할 수 있는 작은 일상 퀘스트 하나를 건네는 안드로이드 앱이에요. 퀘스트를 하면 픽셀 동물 공원이 조금씩 채워져요.',
  ogImage: '/img/og.png',
  ogImageAlt: '한걸음, 앱 소개 이미지: "작은 한 걸음으로 같이 시작해요" 문구와 픽셀 동물 공원 화면',
  locale: 'ko_KR',
};

export const LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.jeepark.onestep',
  email: 'jeehwanhee@gmail.com',
  privacy: '/privacy',
  terms: '/terms',
  accountDeletion: '/account-deletion',
  legal: '/legal',
};

export const OPERATOR = {
  name: '청포도스튜디오',
  since: 2026,
};

export const APP_INFO = {
  platform: 'Android',
  price: 0, // 무료
  category: 'LifestyleApplication',
};

export const HERO = {
  title: ['작은 한 걸음으로', '같이 시작해요'],
  description: [
    '한걸음,은 오늘 할 수 있는 아주 작은 일 하나를 건네는 앱이에요.',
    '물 한 잔, 창문 열기 같은 것부터요. 못 해도 괜찮아요.',
  ],
  ctaLabel: 'Google Play에서 받기',
  ctaNote: '안드로이드 · 무료',
  image: {
    src: '/img/park-540.webp',
    srcset: '/img/park-540.webp 540w, /img/park-1080.webp 1080w',
    sizes: '(min-width: 900px) 400px, 82vw',
    width: 540,
    height: 755,
    alt: '하늘과 잔디밭, 나무와 울타리가 있는 한걸음, 앱의 픽셀 공원 화면. 고양이, 병아리, 거북이가 놀고 있어요.',
  },
};

export const QUESTS = {
  title: '이렇게 작게 시작해요',
  description: '거창한 목표 대신, 지금 할 수 있을 만큼만.',
  items: [
    { icon: '💧', title: '물 한 잔 마시기', body: '몸에게 건네는 작은 인사' },
    { icon: '🪟', title: '창문 열고 바람 느끼기', body: '방 안 공기를 한 번 바꿔봐요' },
    { icon: '🎵', title: '좋아하는 노래 한 곡 듣기', body: '3~4분이면 충분해요' },
    { icon: '👣', title: '집 앞 열 걸음 걷기', body: '딱 열 걸음이면 돼요' },
    // 예비 카드: { icon: '🛏️', title: '이불 정리하기', body: '이불만 펴도 방이 달라 보여요' },
  ],
};

export const STEPS = {
  title: '어떻게 동작하나요',
  items: [
    {
      title: '오늘 상태 고르기',
      body: "지금 기분을 '매우 나쁨'부터 '매우 좋음' 중에서 골라요. 솔직하게 골라도 괜찮아요.",
    },
    {
      title: '퀘스트 하나 받기',
      body: '지금 할 만한 작은 퀘스트를 하나 건네드려요. 내키지 않으면 넘겨도 돼요.',
    },
    {
      title: '했으면 공원에, 못 했으면 내일 또',
      body: '해냈다면 짧게 기록을 남기고, 공원에 친구들이 하나둘 찾아와요. 오늘은 어려웠다면 그냥 두고 내일 다시 해요.',
    },
  ],
  image: {
    src: '/img/quest-600.webp',
    srcset: '/img/quest-600.webp 600w, /img/quest-1200.webp 1200w',
    width: 600,
    height: 392,
    alt: "퀘스트 제안 창 예시. '내일 날씨 검색해보기' 퀘스트와 '넘기기', '수락하기' 버튼이 있어요.",
  },
};

export const PARK = {
  title: '나만의 작은 공원',
  description: [
    '퀘스트가 하나둘 쌓이면 공원에 픽셀 친구들이 찾아와요.',
    '서두르지 않아도, 친구들은 기다려줘요.',
  ],
  hint: '친구를 눌러보세요',
  // 대사는 앱 안에 실제로 있는 문구입니다.
  animals: [
    {
      name: '병아리',
      src: '/img/chick.png',
      width: 17,
      height: 18,
      lines: ['조금 천천히 와도 돼', '오늘도 한 걸음씩', '기다리고 있었어!'],
    },
    {
      name: '파랑새',
      src: '/img/bluebird.png',
      width: 20,
      height: 16,
      lines: ['위에서 내려다보면 다 작아', '어디든 갈 수 있어', '바람이 정말 좋아'],
    },
    {
      name: '강아지',
      src: '/img/dog.png',
      width: 24,
      height: 23,
      lines: ['쉬어가도 괜찮은걸', '보고 싶었어', '나랑 산책 갈래?'],
    },
  ],
};

export const CLOSING = {
  title: '오늘은 한 걸음이면 충분해요.',
  ctaLabel: 'Google Play에서 받기',
};

export const HELP = {
  title: '도움이 필요할 때',
  body: [
    '마음이 많이 힘들 때는 혼자 견디지 말고 전문 상담 창구에 연락해 주세요.',
    '한걸음,은 상담이나 의료 서비스를 대신하지 않아요.',
  ],
  // TODO(확인 필요): 공식 출처에서 최신 기관명·전화번호를 확인한 뒤 verified: true로 바꾸세요.
  //   verified: false인 항목은 화면에 표시되지 않습니다.
  //   확인 후보: 자살예방상담전화, 보건복지상담센터, 청년미래센터
  contacts: [
    { name: '정신건강위기상담전화', phone: '1577-0199', note: '365일 24시간', verified: true },
    { name: '자살예방상담전화', phone: 'TODO', note: '24시간', verified: false },
    { name: '보건복지상담센터', phone: 'TODO', note: '', verified: false },
    { name: '청년미래센터', phone: 'TODO', note: '', verified: false },
  ],
};
