// Category and Works Database
export const categoryData = {
  game: {
    ko: '게임',
    en: 'GAME & SIMULATION',
    desc: '실시간 물리 엔진과 시뮬레이션 알고리즘, WebSocket 기반으로 구현된 인터랙티브 게임 서비스 모음입니다.',
    works: [
      {
        title: 'GRAND THEFT BICYCLE',
        ko: '엄복동 자전거 절도 액션',
        badge: '2D 액션',
        url: 'https://grand-theft-bicycle.onrender.com',
        shot: 'gtb.png',
        desc: '경찰 추격을 따돌리며 자전거를 훔쳐 장물아비 찹샵에 매각하는 2D 탑다운 액션 게임.'
      },
      {
        title: 'CHAOS OMOK',
        ko: '카오스 오목',
        badge: '실시간 멀티',
        url: 'https://chaos-omok.onrender.com',
        shot: 'omok.png',
        desc: '실시간 방 생성과 관전, 친구 초대 기능을 제공하는 WebSocket 멀티플레이 오목.'
      },
      {
        title: 'KEYWAR',
        ko: '키워 · 실시간 1:1 랜덤 키배',
        badge: '랜덤 매칭 · 키배',
        url: 'https://keywar-96xe.onrender.com',
        shot: 'keywar.png',
        desc: 'PLAY를 누르면 즉시 1:1 랜덤 매칭되어 3초 카운트다운 후 주제 없이 바로 붙는 실시간 온라인 키배 아레나.'
      },
      {
        title: 'CONIX',
        ko: '코닉스 · 레트로 오락실 아케이드',
        badge: '오락실 · LAN 멀티',
        url: 'https://conix-nine.vercel.app',
        shot: 'conix.png',
        desc: '팩맨·테트리스·레트로 KOF·아웃런·스페이스 인베이더 등 9종 클래식 아케이드 게임을 오락기 캐비닛 UI와 로컬 2인·WebRTC LAN 멀티플레이로 즐기는 웹 오락실 플랫폼.'
      },
      {
        title: 'VAPOR',
        ko: '베이퍼 · 인디 게임 스토어',
        badge: '스토어 · 장바구니',
        url: 'https://vapor-topaz.vercel.app',
        shot: 'vapor.png',
        desc: '로그인 연동, 장바구니·구매 및 직접 만든 파이썬/인디 게임을 업로드하고 다운로드할 수 있는 스팀 스타일 게임 스토어 플랫폼.'
      }
    ]
  },
  finance: {
    ko: '금융 · 마켓',
    en: 'FINANCE & COMMERCE',
    desc: '실시간 호가창 주식 거래, 가상 계좌 뱅킹, C2C 중고 마켓이 유기적으로 연동된 가상 경제 생태계입니다.',
    works: [
      {
        title: 'NEXUS EXCHANGE',
        ko: '넥서스 가상 증권거래소',
        badge: '주식 거래소',
        url: 'https://nexus-exchange-l9i8.onrender.com',
        shot: 'nexus.png',
        desc: '2.5초 주기 캔들 차트와 실시간 호가창을 보며 주식을 거래하고 직접 기업을 IPO 상장하는 거래소.'
      },
      {
        title: 'ONE BANK',
        ko: '원 뱅크 스마트 인터넷 뱅킹',
        badge: '가상 뱅킹',
        url: 'https://one-bank-lm2p.onrender.com',
        shot: 'onebank.png',
        desc: '가상 계좌(777) 발급, 유저 간 실시간 송금 및 매일 복리 파킹이자를 지급하는 인터넷 뱅킹.'
      },
      {
        title: 'JARKET',
        ko: '자켓 마켓',
        badge: 'C2C 마켓',
        url: 'https://jarket.onrender.com',
        shot: 'jarket.png',
        desc: '유저가 직접 물건을 올려 판매하고 카지노 칩을 벌 수 있는 가상 C2C 중고 마켓.'
      },
      {
        title: 'CADASTRE',
        ko: '카다스터 · 도시 지적도 & 부동산',
        badge: '도시지도 · 부동산등기',
        url: 'https://cadastre-delta.vercel.app',
        shot: 'cadastre.png',
        desc: '확대·축소 및 자유 이동이 가능한 아텔리에 대형 섬 지도 위에서 20개 순수 가상 건물을 매입·공동명의 등기하고, 주민센터 민증 주소지 연동 및 공공 랜드마크를 탐색하는 지적 거래소.'
      }
    ]
  },
  media: {
    ko: '미디어 · 창작',
    en: 'MEDIA & CREATION',
    desc: '자유로운 소통 커뮤니티부터 브라우저 DAW 작곡기, 비디오 스트리밍, 웹소설 집필 서재까지의 창작 플랫폼입니다.',
    works: [
      {
        title: 'PIGSTY',
        ko: '피그스티 자유 커뮤니티',
        badge: '대표작품 · 커뮤니티',
        url: 'https://pigsty.onrender.com',
        shot: 'pigsty.png',
        desc: '자유로운 주제의 사진·영상 피드 및 한글 자모분해 실시간 자동 검열봇이 가동되는 커뮤니티.'
      },
      {
        title: 'SONORA',
        ko: '소노라 작곡 스튜디오 (DAW)',
        badge: '웹 DAW',
        url: 'https://sonora-daw.onrender.com',
        shot: 'sonora.png',
        desc: '비트 시퀀서와 신디사이저, 믹서로 브라우저에서 작곡하고 고음질 WAV로 추출하는 웹 DAW.'
      },
      {
        title: 'NOVA',
        ko: '노바 비디오 스트리밍',
        badge: '비디오 플랫폼',
        url: 'https://nova-hmqj.onrender.com',
        shot: 'nova.png',
        desc: '누구나 자유롭게 영상을 업로드하고 검색과 재생목록으로 시청하는 동영상 플랫폼.'
      },
      {
        title: 'INKVOID',
        ko: '잉크보이드 웹소설 서재',
        badge: '대표작품 · 웹소설',
        url: 'https://inkvoid-eoqx.onrender.com',
        shot: 'inkvoid.png',
        desc: '서재에서 소설을 읽고 직접 작가로서 회차를 집필해 게시할 수 있는 웹소설 플랫폼.'
      },
      {
        title: 'MY BAND',
        ko: '가상 합주 스튜디오',
        badge: '가상 합주 · 악보연주',
        url: 'https://my-band-frbe.onrender.com',
        shot: 'myband.png',
        desc: 'MusicXML 악보를 업로드하고 오케스트라·밴드·마칭밴드 등 원하는 악단으로 합주를 감상하는 스튜디오.'
      },
      {
        title: 'VOICE BAND',
        ko: '보이스 밴드 · 멀티 성대모사 합주',
        badge: '멀티 합주 · 영상 더빙',
        url: 'https://voice-band-smoky.vercel.app',
        shot: 'voiceband.png',
        desc: '대기방에서 랜덤으로 악기를 배정받아 한 명씩 목소리로 악기 소리를 녹음하고, DAY6 공연 영상 보컬 위에 더빙 합주·녹화하는 멀티 스튜디오.'
      },
      {
        title: 'IBM 704 VOX',
        ko: 'IBM 704 음성 합성기',
        badge: '보컬 신스 · TTS',
        url: 'https://ibm704-vox.vercel.app',
        shot: 'ibm704.png',
        desc: '1961년 벨 연구소 IBM 704 Kelly–Lochbaum 성도 모델로 가사와 음정을 입력해 노래를 합성하는 웹 신디사이저.'
      },
      {
        title: 'PULSE',
        ko: '펄스 실시간 개인방송',
        badge: '라이브 · WebRTC',
        url: 'https://pulse-2g12.onrender.com',
        shot: 'pulse.png',
        desc: '화면공유·웹캠 WebRTC 송출, 채팅 창 분리, ONE BANK 실시간 후원 및 TTS 낭독을 지원하는 라이브 방송 플랫폼.'
      },
      {
        title: 'CHIARO',
        ko: '키아로 국립미술관 · 시민 출품',
        badge: '미술관 · 작품 출품',
        url: 'https://chiaro-kappa.vercel.app',
        shot: 'chiaro-v3.png',
        desc: '브라우저 캔버스에 직접 그린 그림을 그대로 걸어 전시하는 아텔리에 시티 국립미술관. 붓·색·되돌리기 도구와 ONEID 인증 작가 표식을 지원합니다.'
      }
    ]
  },
  tool: {
    ko: '도구 · AI',
    en: 'TOOLS & UTILITIES',
    desc: '웹 검색 포털, 위키, 고객센터, 행정·법률 서비스 등 다양한 웹 도구와 플랫폼입니다.',
    works: [
      {
        title: 'WORDLENS',
        ko: '워드렌즈 OCR 단어장',
        badge: '비전 AI',
        url: 'https://wordlens-app.onrender.com',
        shot: 'wordlens.png',
        desc: '단어장 사진을 촬영하면 글자를 인식해 퀴즈 플래시카드 덱으로 생성해 주는 AI 도구.'
      },
      {
        title: 'FAKEPRESS',
        ko: '페이크프레스 신문 조판기',
        badge: '대표작품 · 조판기',
        url: 'https://fakepress-1.onrender.com',
        shot: 'fakepress.png',
        desc: '글을 쓰면 실제 종이 신문 기사 형식으로 실시간 조판해 이미지로 출력해 주는 도구.'
      },
      {
        title: 'KINECTA',
        ko: '키넥타 웹 검색 포탈',
        badge: '웹 검색 · 포탈',
        url: 'https://kinecta.vercel.app',
        shot: 'kinecta.png',
        desc: '딥 포레스트 & 세이지 미니멀 테마로 웹·뉴스·위키·개발·ATELIER J를 통합 검색하는 서핑 포탈.'
      },
      {
        title: 'FOLIO',
        ko: '아뜰리에 시티 공식 위키',
        badge: '공식 위키',
        url: 'https://atelier-wiki.onrender.com/',
        shot: 'folio-home.png',
        desc: '아텔리에 시티의 공식 위키 백과사전. 도시의 사건과 인물, 제도를 기록하고 토론하는 문서 아카이브.'
      },
      {
        title: 'DISPATCH',
        ko: '디스패치 실시간 메신저',
        badge: '메신저 · 파일 전송',
        url: 'https://dispatch-z3rj.onrender.com',
        shot: 'dispatch.png',
        desc: '게스트 방 ID 입장 및 ONEID 로그인, 파일 전송, 프로필 커스텀, 1:1 DM을 지원하는 실시간 웹 메신저.'
      },
      {
        title: 'HELPDESK',
        ko: '통합 고객센터',
        badge: '고객지원',
        url: 'https://oneid-helpdesk.onrender.com/?service=ATELIER%20J',
        shot: 'helpdesk.png',
        desc: '전체 서비스들의 1:1 고객 문의 접수, 기능 제안, 계정 제재 소명 처리를 수행하는 고객센터.'
      },
      {
        title: 'LIVO',
        ko: '리보 · 주변 병원·응급실',
        badge: '헬스케어 · 위치',
        url: 'https://livo-self.vercel.app',
        shot: 'livo.png',
        desc: '현재 위치 기반으로 주변 병·의원, 치과, 약국과 24시간 응급의료기관을 즉시 탐색하는 플랫폼.'
      },
      {
        title: 'AXIS',
        ko: '액시스 · 다차원 성향·설문 포털',
        badge: '성향 테스트 · 통계',
        url: 'https://axis-seven-eta.vercel.app',
        shot: 'axis.png',
        desc: '일상 습관을 다차원 축으로 분석하는 MBTI형 인터랙티브 설문 포털. 일상 습관 기반 정치 성향·정당 노선 테스트 및 실시간 통계·ONEID 로그인 지원.'
      },
      {
        title: 'AGORA',
        ko: '아고라 · 가상 국민의회',
        badge: '가상의회 · 정책입법',
        url: 'https://assembly-lovat.vercel.app',
        shot: 'assembly.png',
        desc: '정당 창당·300석 의석 배분·법안 표결을 진행하며, 의장 승인 시 통합 고객센터 운영정책으로 즉시 반영되는 가상 의회.'
      },
      {
        title: 'CITIZEN PASS',
        ko: '통합 주민센터 · 민증 & 커플인증서',
        badge: '주민센터 · 민증/커플등기',
        url: 'https://citizen-pass-beryl.vercel.app',
        shot: 'citizen-pass.png',
        desc: '3D 홀로그램 주민등록증 발급·신원조회(제1창구)와 전자서명·D-Day 기반 공식 커플인증서 발급·PNG 저장(제2창구)을 제공하는 통합 행정복지센터.'
      },
      {
        title: 'ЦНИИ-1 // PRISON',
        ko: '중앙인민수감교화소 · 인민교정국',
        badge: '수감교화소 · 강제노역',
        url: 'https://prison-gold.vercel.app',
        shot: 'prison.png',
        desc: '수감 시 전 사이트 닉네임 옆에 [⛓️ 수감중] 표식이 각인되며, 시베리아 채석장 돌 깨기 노역·반성문 사면 심사·원뱅크 두부 사식 영치를 제공하는 중앙인민수감교화소.'
      },
      {
        title: 'CURIA',
        ko: '쿠리아 · 중앙사법원 & 변호인 법정',
        badge: '사법원 · 소송/강제집행',
        url: 'https://curia-sigma.vercel.app',
        shot: 'curia.png',
        desc: '민·형사 소장 접수, 원뱅크 에스크로 기반 자유 변호사 선임, 공개 변론(이의 있소!) 및 재판관 판결 선고 시 계좌 강제추심·교화소 자동 투옥이 집행되는 최고 법원.'
      },
      {
        title: 'ANIMA',
        ko: '아니마 · 자율 신경 가소성 AI',
        badge: '신경가소성 AI · ONEID',
        url: 'https://anima-ai-five.vercel.app',
        shot: 'anima.png',
        desc: '실시간 온라인 역전파와 헵(Hebbian) 시냅스 기억 그래프, 자유 에너지(예측 오차)로 다중 사용자에게서 누적 학습하는 자율 인지 AI.'
      },
      {
        title: 'VERITAS',
        ko: '베리타스 · 국립대학교 & 국가고시원',
        badge: '국립대학 · CBT 사법시험',
        url: 'https://veritas-beta-nine.vercel.app',
        shot: 'veritas.png',
        desc: '5개 단과대학 입학·학위기(학사·석사·박사) 수여, 학술원 논문 등재, 대자보 광장 및 CURIA 공인변호사 자격을 검정하는 실전 CBT 국가고시원.'
      },
    ]
  }
};

const DEEPWEB_HASH = 'bf2886950bc3d4de709fd1c02c64b14ecdc02a07b9d6d8aeb64b0caea8f4df51';
const DEEPWEB_STORAGE_KEY = 'atelier_deep_unlocked';
const deepwebCategory = {
  ko: '딥웹',
  en: 'DEEP WEB · RESTRICTED',
  desc: '접근 코드 인증을 통해서만 열람 가능한 비공개 아카이브 프로젝트입니다.',
  works: [
    {
      title: 'DODGE TOTO',
      ko: '피구 토토',
      badge: '시뮬레이션 · 제한구역',
      url: 'https://dodge-toto.onrender.com',
      shot: 'dodgetoto.png',
      desc: '정통 피구 룰을 장착한 알고리즘 봇들의 60 FPS 경기와 실시간 배당률 토토 시뮬레이션.'
    },
    {
      title: 'NEON STRIP',
      ko: '네온 스트립 슬롯 카지노',
      badge: '카지노 · 제한구역',
      url: 'https://vegas-slots-2izy.onrender.com',
      shot: 'vegas.png',
      desc: '라스베이거스 스타일 슬롯머신과 유저 간 칩 대출 및 상환 시스템이 융합된 가상 카지노.'
    },
    {
      title: 'PIGSTY // DARK',
      ko: '피그스티 다크 · 무검열 심연',
      badge: '노검열 · 제한구역',
      url: 'https://pigsty-dark.onrender.com',
      shot: 'pigsty-dark.png',
      desc: '금칙어 필터와 검열봇이 완전히 해제된 딥웹 전용 무검열 PIGSTY 커뮤니티.'
    }
  ]
};

let deepUnlocked = sessionStorage.getItem(DEEPWEB_STORAGE_KEY) === '1';

// DOM References
const viewHome = document.getElementById('view_home');
const viewCategory = document.getElementById('view_category');
const brandHomeLink = document.getElementById('brandHomeLink');
const btnBackHome = document.getElementById('btnBackHome');
const navButtons = document.querySelectorAll('.header_nav .nav_btn');
const catTabs = document.querySelectorAll('.cat_tab');
const pillTabs = document.querySelectorAll('.pill_tab');

const deepCodeForm = document.getElementById('deepCodeForm');
const deepCodeInput = document.getElementById('deepCodeInput');
const deepCodeBtn = document.getElementById('deepCodeBtn');
const deepNavEls = document.querySelectorAll('.nav_deepweb, .cat_deepweb, .pill_deepweb');

const catBadge = document.getElementById('catBadge');
const catHeroTitle = document.getElementById('catHeroTitle');
const catHeroDesc = document.getElementById('catHeroDesc');
const categoryCardsGrid = document.getElementById('categoryCardsGrid');

let currentView = 'home'; // 'home' | 'game' | 'finance' | 'media' | 'tool' | 'deepweb'

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function applyDeepWebUI() {
  deepNavEls.forEach((elItem) => {
    elItem.hidden = !deepUnlocked;
  });
  if (deepCodeBtn && deepCodeInput) {
    if (deepUnlocked) {
      deepCodeBtn.textContent = 'LOCK';
      deepCodeBtn.classList.add('is-unlocked');
      deepCodeInput.placeholder = 'UNLOCKED';
      deepCodeInput.value = '';
    } else {
      deepCodeBtn.textContent = 'ENTER';
      deepCodeBtn.classList.remove('is-unlocked');
      deepCodeInput.placeholder = 'ACCESS CODE';
    }
  }
}

// Render Category Page
function renderCategoryPage(catKey) {
  let data;
  if (catKey === 'all') {
    const baseWorks = Object.values(categoryData).flatMap((cat) => cat.works);
    const allWorks = deepUnlocked ? [...baseWorks, ...deepwebCategory.works] : baseWorks;
    data = {
      ko: '전체 웹사이트',
      en: 'ALL WEBSITES',
      desc: `ATELIER J에서 운영하는 모든 독립 웹 서비스(${allWorks.length}개)를 한눈에 모아 봅니다.`,
      works: allWorks,
    };
  } else if (catKey === 'deepweb') {
    if (!deepUnlocked) {
      navigateTo('home');
      return;
    }
    data = deepwebCategory;
  } else {
    data = categoryData[catKey];
  }
  if (!data) return;

  catBadge.textContent = `${data.ko} · ${data.en}`;
  catHeroTitle.textContent = `${data.ko}`;
  catHeroDesc.textContent = data.desc;

  // Render project cards (alphabetical order by title)
  const sortedWorks = [...data.works].sort((a, b) =>
    a.title.localeCompare(b.title, 'en', { sensitivity: 'base' })
  );

  categoryCardsGrid.innerHTML = sortedWorks
    .map(
      (work) => `
    <article class="cat_project_card">
      <div class="card_img_wrap">
        <img src="shots/${work.shot}" alt="${work.title}" loading="lazy" />
        <span class="card_badge">${work.badge}</span>
      </div>
      <div class="card_text_wrap">
        <div class="card_names">
          <span class="card_ko">${work.ko}</span>
          <h3 class="card_en">${work.title}</h3>
        </div>
        <p class="card_desc">${work.desc}</p>
        <div class="card_actions">
          <a href="${work.url}" target="_blank" rel="noopener" class="btn_launch">웹사이트 바로가기 ↗</a>
        </div>
      </div>
    </article>
  `
    )
    .join('');

  // Update active pill in category page
  pillTabs.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === catKey);
  });
}

// Switch View Router
function navigateTo(targetView) {
  if (targetView === 'deepweb' && !deepUnlocked) {
    targetView = 'home';
  }
  if (targetView === 'home') {
    currentView = 'home';
    viewCategory.classList.remove('active');
    viewHome.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', '#home');
  } else if (targetView === 'all' || targetView === 'deepweb' || categoryData[targetView]) {
    currentView = targetView;
    renderCategoryPage(targetView);
    viewHome.classList.remove('active');
    viewCategory.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', `#${targetView}`);
  }

  // Update header nav active styles
  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === currentView);
  });
}

// Event Listeners
if (deepCodeForm) {
  deepCodeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (deepUnlocked && !deepCodeInput.value.trim()) {
      deepUnlocked = false;
      sessionStorage.removeItem(DEEPWEB_STORAGE_KEY);
      applyDeepWebUI();
      if (currentView === 'deepweb') navigateTo('home');
      else if (currentView === 'all') renderCategoryPage('all');
      return;
    }

    const code = deepCodeInput.value.trim();
    if (!code) return;
    const digest = await sha256Hex(code);
    if (digest === DEEPWEB_HASH) {
      deepUnlocked = true;
      sessionStorage.setItem(DEEPWEB_STORAGE_KEY, '1');
      applyDeepWebUI();
      navigateTo('deepweb');
    } else {
      deepCodeInput.classList.add('is-error');
      setTimeout(() => deepCodeInput.classList.remove('is-error'), 650);
    }
  });
}

// 1. Landing 4 Category side tabs
catTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const cat = tab.dataset.cat;
    navigateTo(cat);
  });
});

// 2. Header nav buttons
navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    navigateTo(view);
  });
});

// 3. Brand Logo (Home link)
if (brandHomeLink) {
  brandHomeLink.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('home');
  });
}

// 4. Subpage back button
if (btnBackHome) {
  btnBackHome.addEventListener('click', () => {
    navigateTo('home');
  });
}

// 5. Category page pill switcher
pillTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    navigateTo(target);
  });
});

// 6. Handle URL Hash on load
window.addEventListener('DOMContentLoaded', () => {
  initOneIdAuth();
  applyDeepWebUI();
  const hash = window.location.hash.replace('#', '');
  if (hash === 'all' || (hash === 'deepweb' && deepUnlocked) || categoryData[hash]) {
    navigateTo(hash);
  } else {
    navigateTo('home');
  }
});

// 7. Popstate (browser back/forward)
window.addEventListener('popstate', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'all' || (hash === 'deepweb' && deepUnlocked) || categoryData[hash]) {
    navigateTo(hash);
  } else {
    navigateTo('home');
  }
});

// 8. ONEID PKCE OAuth Authentication
const ONEID_URL = 'https://oneid-ruddy.vercel.app';
const ONEID_CLIENT_ID = 'atelierj';
const TOKEN_KEY = 'atelierj_oneid_token';
const USER_KEY = 'atelierj_oneid_user';

function toBase64Url(bytes) {
  let str = '';
  bytes.forEach((b) => { str += String.fromCharCode(b); });
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function randomBase64Url(len = 32) {
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return toBase64Url(bytes);
}

async function sha256Base64Url(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return toBase64Url(new Uint8Array(digest));
}

function getRedirectUri() {
  return `${window.location.origin}/`;
}

function renderOneIdBtn(user) {
  const btn = document.getElementById('oneidAuthBtn');
  if (!btn) return;
  if (user && user.nickname) {
    btn.textContent = `${user.nickname}님 · 로그아웃`;
    btn.title = '클릭하면 로그아웃합니다';
  } else {
    btn.textContent = 'ONEID 로그인';
    btn.title = 'ONEID 통합 로그인';
  }
}

async function startOneIdLogin() {
  const verifier = randomBase64Url(48);
  const state = randomBase64Url(24);
  const challenge = await sha256Base64Url(verifier);
  sessionStorage.setItem('atelierj_pkce_verifier', verifier);
  sessionStorage.setItem('atelierj_pkce_state', state);

  const params = new URLSearchParams({
    client_id: ONEID_CLIENT_ID,
    redirect_uri: getRedirectUri(),
    code_challenge: challenge,
    state,
  });
  window.location.assign(`${ONEID_URL}/login.html?${params.toString()}`);
}

async function initOneIdAuth() {
  const btn = document.getElementById('oneidAuthBtn');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        renderOneIdBtn(null);
      } else {
        startOneIdLogin().catch(console.error);
      }
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get('code');
  const state = urlParams.get('state');

  if (code) {
    const savedState = sessionStorage.getItem('atelierj_pkce_state');
    const verifier = sessionStorage.getItem('atelierj_pkce_verifier');
    sessionStorage.removeItem('atelierj_pkce_state');
    sessionStorage.removeItem('atelierj_pkce_verifier');

    const cleanUrl = `${window.location.pathname}${window.location.hash || ''}`;
    window.history.replaceState({}, document.title, cleanUrl);

    if (verifier && (!savedState || savedState === state)) {
      try {
        const res = await fetch(`${ONEID_URL}/api/oauth/token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client_id: ONEID_CLIENT_ID,
            code,
            redirect_uri: getRedirectUri(),
            code_verifier: verifier,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          localStorage.setItem(TOKEN_KEY, data.access_token);
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
          renderOneIdBtn(data.user);
          return;
        }
      } catch (err) {
        console.error('ONEID token exchange failed:', err);
      }
    }
  }

  const token = localStorage.getItem(TOKEN_KEY);
  const cachedUser = localStorage.getItem(USER_KEY);
  if (cachedUser) {
    try { renderOneIdBtn(JSON.parse(cachedUser)); } catch { /* ignore */ }
  }
  if (token) {
    try {
      const res = await fetch(`${ONEID_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const user = await res.json();
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        renderOneIdBtn(user);
      } else {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        renderOneIdBtn(null);
      }
    } catch { /* keep cached UI if offline */ }
  }
}

if (window.self !== window.top) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.getAttribute('target') === '_blank' && /^https?:\/\//i.test(a.href)) {
      e.preventDefault();
      window.parent.postMessage({ type: 'KINECTA_OPEN_URL', url: a.href, title: a.textContent.trim() }, '*');
    }
  });
}


