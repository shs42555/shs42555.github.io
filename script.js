'use strict';

const korean = {
  skip: '본문으로 건너뛰기', brand: '서한수, 맨 위로', nav: '주 메뉴', language: '표시 언어 선택',
  'nav.about': '소개', 'nav.education': '학업', 'nav.interests': '관심사', 'nav.experience': '경험', 'nav.contact': '연락처',
  'hero.eyebrow': '관심사와 경험을 기록하는 공간', 'hero.hello': '안녕하세요.', 'hero.name': '<span class="ko-name">서한수</span>',
  'hero.intro': '<strong>성균관대학교 지능형소프트웨어학과 재학 중</strong><span class="copy-paragraph">기술과 비즈니스를 잇는 방법을 고민합니다.</span>',
  'hero.explore': '관심사 살펴보기', 'hero.experience': '활동 경험 보기',
  'hero.diagram': 'HS를 중심으로 인공지능, 아이디어, 리듬, 가치라고 적힌 네 원이 연결된 관심사 그림.',
  'hero.caption': '서로 다른 관심사, 하나로 이어지는 호기심', 'hero.school': 'AI · 제품 기획 · 음악 · 회계와 재무', 'hero.scroll': '저를 조금 더 소개합니다',
  'about.title': '기술과 비즈니스를<br><em>함께 봅니다.</em>',
  'about.body': '인공지능과 소프트웨어 개발에 관심이 있습니다.<span class="copy-paragraph">기술을 배우는 데서 그치지 않고, 실제로 쓰이는 제품과 서비스로 발전시키는 과정을 알아가고 싶습니다.</span>',
  'about.direction': '앞으로의 목표', 'about.goal': '프로덕트 매니저(PM)로서 기술과 비즈니스를 연결하고 싶습니다.',
  'education.title': '지금의 <em>배움</em>', 'education.school': '성균관대학교', 'education.major': '지능형소프트웨어학과',
  'education.status': '재학 중', 'education.note': '인공지능과 소프트웨어를 배우며, 실제 문제에 적용할 방법을 고민합니다.',
  'interests.title': '네 가지 <em>관심사</em>',
  'interests.intro': '지능형 에이전트, 제품 기획, 음악, 그리고 회계. 서로 다른 분야를 함께 알아가고 있습니다.', keywords: '관련 키워드',
  'ai.category': '지능형 에이전트', 'ai.title': '강화학습 · 피지컬 AI',
  'ai.body': '변하는 환경에서도 안정적으로 판단하고 행동하는 에이전트에 관심이 있습니다.<span class="copy-paragraph">강화학습을 로봇에 적용해 실제 환경에서 동작하게 하는 방법을 탐구하고 싶습니다.</span>',
  'ai.keywords': '<li>강화학습</li><li>로봇</li><li>환경 적응</li>',
  'product.category': '기술을 제품으로', 'product.title': '제품 기획 · 기술 전략',
  'product.body': '기술 아이디어가 유용한 제품과 서비스가 되는 과정이 흥미롭습니다.<span class="copy-paragraph">사용자에게 필요한 가치와 비즈니스의 방향을 함께 고민하고 싶습니다.</span>',
  'product.keywords': '<li>제품 가치</li><li>기술 전략</li><li>비즈니스</li>',
  'music.category': '무대 안팎에서', 'music.title': '드럼 · 밴드 활동',
  'music.body': '드럼을 연주하고 대학 밴드 ICONIC의 공연부장으로 활동합니다.<span class="copy-paragraph">연주와 공연 준비를 함께 맡으며, 협업과 책임감의 중요성을 배우고 있습니다.</span>',
  'music.keywords': '<li>드럼</li><li>라이브 공연</li><li>팀워크</li>',
  'finance.category': '숫자로 보는 비즈니스', 'finance.title': '회계 · 재무',
  'finance.body': '기업의 활동이 재무제표와 회계 정보에 어떻게 담기는지 궁금합니다.<span class="copy-paragraph">숫자를 통해 기업의 성과를 읽고, 기술과 재무를 함께 고려하는 판단력을 기르고 싶습니다.</span>',
  'finance.keywords': '<li>재무제표</li><li>회계</li><li>의사결정</li>',
  'experience.title': '함께 만든 <em>경험</em>', 'experience.intro': '밴드 공연과 학생회 대외협력에서 사람과 일을 연결하며 배웠습니다.',
  'experience.role': '역할', 'experience.work': '활동 내용', 'experience.takeaway': '배운 점',
  'iconic.type': '대학 밴드', 'iconic.role': '공연부장 · 드러머',
  'iconic.roleDetail': '대학 밴드 ICONIC 공연부장과 드러머로 활동합니다.',
  'iconic.work': '공연 일정과 팀 소통을 조율하고 장비 수요를 파악합니다. 공연 당일에는 현장 운영에 참여합니다.',
  'iconic.takeaway': '역할을 명확히 나누고, 미리 준비하며 소통하는 일이 공연의 완성도를 좌우한다는 점을 배웠습니다.',
  'iconic.keywords': '<li>공연 기획</li><li>팀 조율</li><li>현장 운영</li>',
  'council.type': '학생회 대외협력', 'council.title': '학생회 사무국원',
  'council.affiliation': '성균관대학교 지능형소프트웨어학과',
  'council.role': '학과 학생회 사무국에서 대외협력 업무를 담당했습니다.', 'council.workLabel': '활동 내용',
  'council.work': '외부 기관과 기업에 연락해 제휴·협찬을 논의했습니다.<span class="copy-paragraph">파트너와 학생회 사이에서 요청 사항과 일정, 전달 내용을 조율했습니다.</span>',
  'council.takeaway': '공식적인 소통과 협상, 일정 조율 역량을 키웠습니다.',
  'council.keywords': '<li>대외협력</li><li>제휴</li><li>협찬</li><li>소통과 조율</li>',
  'contact.title': '편하게 <em>연락 주세요.</em>', 'contact.body': '기술과 제품, 음악 등 서로의 관심사를 이야기해요.', 'contact.email': '이메일', 'contact.copy': '이메일 복사',
  'contact.github': 'GitHub의 shs42555 프로필 (새 탭에서 열림)', top: '맨 위로'
};

const translatedContent = [...document.querySelectorAll('[data-i18n]')].map(node => ({node, key: node.dataset.i18n, english: node.innerHTML}));
const translatedAttributes = [
  ...[...document.querySelectorAll('[data-i18n-aria]')].map(node => ({node, key:node.dataset.i18nAria, attr:'aria-label', english:node.getAttribute('aria-label')})),
  ...[...document.querySelectorAll('[data-i18n-alt]')].map(node => ({node, key:node.dataset.i18nAlt, attr:'alt', english:node.getAttribute('alt')}))
];
const englishTitle = document.title;
const metaNodes = [...document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[name="twitter:title"], meta[name="twitter:description"]')].map(node => ({node, english:node.content}));
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');
const languageButtons = [...document.querySelectorAll('[data-language]')];
const interestDiagram = document.querySelector('.hero-art img');
const emailCopyButton = document.querySelector('#copy-email');
const emailCopyStatus = document.querySelector('#email-copy-status');
let currentLanguage = 'en';

function menuLabel(isOpen) {
  return currentLanguage === 'ko' ? (isOpen ? '닫기' : '메뉴') : (isOpen ? 'Close' : 'Menu');
}

function closeMenu() {
  navigation?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = menuLabel(false);
}

function setLanguage(language, persist = false) {
  currentLanguage = language === 'ko' ? 'ko' : 'en';
  translatedContent.forEach(({node, key, english}) => {
    node.innerHTML = currentLanguage === 'ko' ? (korean[key] ?? english) : english;
  });
  translatedAttributes.forEach(({node, key, attr, english}) => {
    node.setAttribute(attr, currentLanguage === 'ko' ? (korean[key] ?? english) : english);
  });
  interestDiagram?.setAttribute('src', currentLanguage === 'ko' ? 'assets/connections-ko.svg' : 'assets/connections.svg?v=2');
  if (emailCopyStatus) emailCopyStatus.textContent = '';
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === 'ko' ? '서한수 — 관심사와 경험' : englishTitle;
  metaNodes.forEach(({node, english}) => {
    node.content = currentLanguage === 'en' ? english : (node.getAttribute('property') === 'og:title' || node.name === 'twitter:title' ? '서한수 — 관심사와 경험' : '성균관대학교 지능형소프트웨어학과 서한수. 인공지능, 제품 기획, 음악, 회계와 재무에 대한 관심과 ICONIC·학생회 활동을 소개합니다.');
  });
  const localeMeta = document.querySelector('meta[property="og:locale"]');
  const alternateMeta = document.querySelector('meta[property="og:locale:alternate"]');
  if (localeMeta) localeMeta.content = currentLanguage === 'ko' ? 'ko_KR' : 'en_US';
  if (alternateMeta) alternateMeta.content = currentLanguage === 'ko' ? 'en_US' : 'ko_KR';
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === currentLanguage)));
  closeMenu();
  if (persist) {
    try { localStorage.setItem('hansoo-homepage-language', currentLanguage); } catch { /* File URLs and privacy modes may block storage. */ }
    const status = document.querySelector('#language-status');
    if (status) status.textContent = currentLanguage === 'ko' ? '한국어로 변경했습니다.' : 'Language changed to English.';
  }
  updateActiveSection();
}

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = menuLabel(isOpen);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language, true)));
emailCopyButton?.addEventListener('click', async () => {
  const address = document.querySelector('a[href^="mailto:"]')?.getAttribute('href')?.slice(7);
  try {
    if (!address || !navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(address);
    emailCopyStatus.textContent = currentLanguage === 'ko' ? '이메일을 복사했습니다.' : 'Email copied.';
  } catch {
    emailCopyStatus.textContent = currentLanguage === 'ko'
      ? '자동 복사가 되지 않습니다. 위 이메일 주소를 선택해 복사해 주세요.'
      : 'Could not copy automatically. Select the email address above and copy it.';
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

const sections = [...document.querySelectorAll('section[id]')];
let scrollFramePending = false;
function updateActiveSection() {
  if (!navigation) return;
  const cutoff = (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 85) + 90;
  let active = null;
  sections.forEach(section => { if (section.getBoundingClientRect().top <= cutoff) active = section.id; });
  // The last section is too short to reach the cutoff, so mark it once the page is scrolled to the bottom.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom && sections.length) active = sections[sections.length - 1].id;
  navigation.querySelectorAll('a').forEach(link => {
    if (active && link.getAttribute('href') === `#${active}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', () => {
  if (!scrollFramePending) {
    scrollFramePending = true;
    requestAnimationFrame(() => { updateActiveSection(); scrollFramePending = false; });
  }
}, {passive:true});
window.addEventListener('resize', updateActiveSection);

let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('hansoo-homepage-language') || 'en'; } catch { /* English remains available without storage. */ }
setLanguage(savedLanguage);
document.documentElement.classList.add('js');
document.querySelector('.language-switch')?.removeAttribute('hidden');
document.querySelector('.email-copy')?.removeAttribute('hidden');
