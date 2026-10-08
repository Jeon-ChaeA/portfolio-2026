/**
 * 포트폴리오 콘텐츠는 전부 여기 있습니다. 이 파일만 고치면 사이트 전체가 바뀝니다.
 * TODO 표시된 곳을 네 실제 내용으로 교체하세요. 특히 숫자(측정 결과)는
 * 지어내지 말고 실제 값으로 채우세요 - 하이어링 매니저가 가장 먼저 보는 신호입니다.
 */

export const profile = {
  name: "전채아",
  nameEn: "Chae A Jeon",
  // 한 줄 포지셔닝. 바꾸되 15단어 이내로.
  role: "웹 · AI 개발",
  // 히어로 서브 카피 (20단어 이내).
  tagline:
    "디자인 경험을 바탕으로, 아이디어를 실제로 쓰이는 AI 제품으로 만듭니다.\n기획부터 구현과 배포까지 이어가며, 실제 사용으로 연결합니다.",
  email: "ahwon7@naver.com", // TODO: 연락용 메일이 따로 있으면 교체
  github: "https://github.com/Jeon-ChaeA",
  // TODO: 링크드인/블로그 등 추가·교체
  links: [
    { label: "GitHub", href: "https://github.com/Jeon-ChaeA" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/%EC%B1%84%EC%95%84-%EC%A0%84-b92b20379" },
    { label: "Blog", href: "https://chaea-note.tistory.com/" },
  ],
};

/**
 * 케이스 스터디. 실제 자료가 없는 성과 지표는 만들지 않고, 확인 가능한 산출물만 기록합니다.
 */
export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  role?: string;
  focus?: string;
  status?: string;
  videoNote?: string;
  videos?: { src: string; label: string; poster?: string }[];
  stack: string[];
  image: string;
  imageAlt: string;
  href?: string;
};

export const caseStudies: CaseStudy[] = [

  {
    id: "company-ai",
    index: "01",
    title: "회사 홈페이지 · 사내 AI 자동화",
    category: "IN-HOUSE / WEB & AI AUTOMATION",
    summary:
      "회사 홈페이지와 사내 AI 자동화 도구를 하나의 프로젝트로 소개합니다. 직원 계정이 필요한 포털은 데모 영상으로 직접 담았습니다.",
    role: "회사 내·외부 홈페이지 디자인·개발 단독, 사내 AI 자동화 도구 개발",
    focus: "직원 전용 기능을 녹화 영상으로 공개",
    status: "사내 프로젝트, 직원 포털은 계정 접근 필요",
    videos: [
      { src: "/work/employee-portal-automation.mp4", label: "사내 AI 자동화 기능", poster: "/work/employee-portal-automation-poster.jpg" },
      { src: "/work/employee-portal-overview.mp4", label: "직원 포털 둘러보기", poster: "/work/employee-portal-overview-poster.jpg" },
    ],
    stack: [],
    image: "",
    imageAlt: "",
  },
  {
    id: "side-project",
    index: "02",
    title: "사이드 프로젝트",
    category: "INDEPENDENT / IN PROGRESS",
    summary:
      "현재 사이드 프로젝트를 진행하고 있습니다. 프로젝트의 문제와 사용자, 공개 가능한 화면이 정리되면 사례 설명과 링크를 추가합니다.",
    status: "진행 중",
    stack: [],
    image: "",
    imageAlt: "",
  },
  {
    id: "portfolio-2024",
    index: "03",
    title: "포트폴리오 2024",
    category: "PERSONAL / INTERACTIVE WEB",
    summary:
      "3D 램프와 커스텀 인터랙션을 중심으로 기획·디자인·구현을 연결한 개인 웹사이트입니다. 지금의 작업 방식이 시작된 지점을 먼저 보여줍니다.",
    role: "기획 · 디자인 · 프론트엔드 구현",
    focus: "Three.js 램프 · GSAP 모션 · 커스텀 커서",
    stack: ["HTML", "CSS", "JavaScript", "Three.js", "GSAP"],
    image: "/work/portfolio-2024.jpg",
    imageAlt: "2024 포트폴리오의 램프가 있는 메인 화면과 페이지 구성",
    href: "https://jeon-chaea.github.io/portfolio-2024/",
  },
];

export const archivedWork = [
  { title: "Journee · 국내 여행 계획 서비스", category: "TEAM PROJECT · UI/UX / FRONTEND", href: "https://github.com/ShiftLeftt/travelProduct" },
  { title: "한국우편사업진흥원 리뉴얼", category: "WEB RENEWAL", href: "https://jeon-chaea.github.io/KoreaPostalServiceAgency_Portfolio/" },
  { title: "서울어린이대공원", category: "TEAM PROJECT", href: "https://jeon-chaea.github.io/seoulchildrensgrandpark_Portfolio/index.html" },
  { title: "Class101 UI 재현", category: "INTERFACE STUDY", href: "https://jeon-chaea.github.io/Class101_clone/index.html" },
  { title: "HomeCheck UI 재현", category: "INTERFACE STUDY", href: "https://jeon-chaea.github.io/homeCheck_clone/" },
  { title: "Movie Box UI 재현", category: "INTERFACE STUDY", href: "https://cozy-brioche-0efd54.netlify.app/" },
  { title: "AI Builder Challenge", category: "AI / HACKATHON", href: "https://github.com/Jeon-ChaeA/AI-BUILDER-CHALLENGE" },
  { title: "React 블로그", category: "REACT APP", href: "https://jeon-chaea.github.io/blog_react/" },
  { title: "PetStory", category: "REACT APP", href: "https://github.com/Jeon-ChaeA/petstory_react" },
  { title: "Agency 랜딩 클론", category: "INTERFACE STUDY", href: "https://jeon-chaea.github.io/Agency_clone/" },
  { title: "Google 클론", category: "INTERFACE STUDY", href: "https://jeon-chaea.github.io/googleChrome_clone/" },
  { title: "캘린더", category: "VANILLA JS", href: "https://jeon-chaea.github.io/calender/" },
];

export type InterfaceStudy = {
  title: string;
  descriptor: string;
  stack: string[];
  image: string;
  imageAlt: string;
  href: string;
};

export const interfaceStudies: InterfaceStudy[] = [
  {
    title: "Class101",
    descriptor: "클래스 플랫폼 UI 재현",
    stack: ["HTML", "SCSS", "JavaScript"],
    image: "/work/class101.png",
    imageAlt: "Class101 UI 재현 화면의 데스크톱 목업",
    href: "https://jeon-chaea.github.io/Class101_clone/index.html",
  },
  {
    title: "HomeCheck",
    descriptor: "부동산 서비스 UI 재현",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/work/homecheck.png",
    imageAlt: "HomeCheck 부동산 서비스 UI 재현 화면의 데스크톱 목업",
    href: "https://jeon-chaea.github.io/homeCheck_clone/",
  },
  {
    title: "Movie Box",
    descriptor: "콘텐츠 탐색 UI 재현",
    stack: ["React"],
    image: "/work/moviebox.png",
    imageAlt: "Movie Box 콘텐츠 탐색 UI 재현 화면의 데스크톱 목업",
    href: "https://cozy-brioche-0efd54.netlify.app/",
  },
];

/**
 * About 섹션 본문. TODO: 네 실제 서사로.
 */
export const about = {
  lead: "저는 경계를 나눠 일하지 않습니다.",
  body: [
    "2025년부터 IT 솔루션 기업에서 프로페셔널로 일하며 회사 홈페이지와 사내 AI 자동화 도구를 개발하고 있습니다.",
    "개발자로 일하신 아버지를 보며 컴퓨터가 움직이는 방식에 호기심을 키웠고, 온라인 강의로 HTML과 CSS를 익히며 웹을 직접 만들기 시작했습니다. 미술 전공과 VMD·그래픽 디자인 경험은 화면의 시각 언어를 세심하게 다루는 기반이 되었습니다.",
    "한국우편사업진흥원과 서울어린이대공원 웹 프로젝트에서는 사용자 관점으로 정보를 살피고, 피드백과 사용성 테스트를 거쳐 화면을 다듬었습니다. 디자인 의도를 실제 인터페이스로 구현하고 팀과 끝까지 조율하며 서비스를 완성합니다.",
  ],
  strengths: [
    {
      label: "VISUAL TRANSLATION",
      title: "시각 감각을 정보 구조로",
      description: "미술과 VMD 경험을 바탕으로 색·타이포그래피·간격을 조율해, 정보가 먼저 읽히고 다음 행동이 자연스럽게 이어지는 화면을 설계합니다.",
      proof: "DESIGN ARCHIVE · 2022-2026",
    },
    {
      label: "INTERACTION DESIGN",
      title: "브랜드 인상을 움직임으로",
      description: "2024 포트폴리오에서 3D 조명과 커스텀 커서, GSAP 모션을 직접 구현해 시각 콘셉트가 사이트 탐색 경험으로 이어지게 했습니다.",
      proof: "PORTFOLIO · 2024",
    },
    {
      label: "UI/UX TO IMPLEMENTATION",
      title: "기획한 흐름을 실제 기능으로",
      description: "Journee 팀 프로젝트에서 UI/UX와 일러스트를 디자인하고 여행 계획 모달, 인터랙션, 공공 API 연동까지 구현했습니다.",
      proof: "JOURNEE · TEAM PROJECT",
    },
    {
      label: "USER-CENTERED DESIGN",
      title: "사용자 반응으로 완성도를 높입니다",
      description: "한국우편사업진흥원과 서울어린이대공원 프로젝트에서 정보를 사용자 관점으로 살피고, 피드백과 사용성 테스트를 반영해 화면을 개선했습니다.",
      proof: "PUBLIC WEB · USER FEEDBACK",
    },
  ],
  career: [
    {
      period: "2025-현재",
      organization: "IT 솔루션 기업",
      role: "프로페셔널",
      detail: "회사 홈페이지 · 사내 AI 자동화 도구 개발",
      highlights: [
        { label: "웹디자인", items: ["FAH3 헬기 운항관리시스템", "RadWIA", "드론활동관리시스템"] },
        { label: "단독 수행", items: ["회사 내·외부 홈페이지 디자인 및 개발"] },
        { label: "공동 개발", items: ["KIDCA 홈페이지", "충청연구원 홈페이지"] },
        { label: "전시 기획·참여", items: ["도메인 파악, 아이템 선정, 디자인", "전시회 현장 참여"] },
      ],
    },
    {
      period: "2022-2024",
      organization: "주식회사 디자인더한",
      role: "VMD",
      detail: "통신업계 VMD 업무, 그래픽 디자인, 일정과 이슈 정리",
    },
    {
      period: "2022",
      organization: "주식회사 카우인큐베이팅",
      role: "주임 · 디자인",
      detail: "11.6만·5.2만 팔로워 계정 운영, SNS 광고 콘텐츠, 팝업, 요식업 브랜딩, BI 및 판촉물 디자인",
    },
    {
      period: "2019.07-2022.02",
      organization: "대전과학기술대학교 총학생회",
      role: "부장 · 부총학생회장",
      detail: "총학생회 활동을 통해 구성원과 협업하고, 행사와 조직 운영을 담당했습니다.",
    },
  ],
  education: [
    { period: "2026.09-현재", organization: "국민대학교 소프트웨어융합대학원", detail: "소프트웨어 전공 · 재학" },
    { period: "2019-2025", organization: "대전과학기술대학교", detail: "유아교육과 졸업" },
    { period: "2016-2019", organization: "대전예술고등학교", detail: "미술과 졸업" },
  ],
  training: [
    { period: "2024-2025", organization: "대전그린컴퓨터아트학원", detail: "스마트웹&콘텐츠개발 프론트엔드 과정" },
    { period: "2024", organization: "강남 그린컴퓨터아트학원", detail: "웹퍼블리싱 & 웹개발 기초, 42시간" },
    { period: "2022.02-2022.07", organization: "대전그린컴퓨터아트학원", detail: "편집출판디자인 양성과정 (Illustrator, Photoshop, InDesign), 720시간" },
  ],
  certifications: [
    "유치원정교사 2급 · 2022",
    "MOS Excel 2016 · 2021",
    "MOS PowerPoint 2016 · 2021",
  ],
  awards: [
    { period: "2026", name: "Kookmin AI Builder Challenge", award: "최우수상", rank: "2등" },
  ],
};

/** AI 데모가 답변의 근거로 쓰는 컨텍스트. 사실만, 간결하게. TODO로 보강. */
export const assistantContext = `
당신은 ${profile.name}(${profile.nameEn})의 포트폴리오 사이트에 있는 어시스턴트입니다.
방문자(대부분 채용 담당자)의 질문에 ${profile.name}를 대신해 간결하고 정확하게 답합니다.

[후보자 요약]
- 포지션: ${profile.role}
- 한 줄 소개: ${profile.tagline}
- 강점: 웹 기획·시각 설계·프론트엔드 구현을 연결하고 인터랙션을 직접 완성.
- 핵심 분야: 웹 UI 설계·구현, 반응형 웹, 인터랙션, AI 데모.
- 기술: ${[...new Set(caseStudies.flatMap((c) => c.stack))].join(", ")}.

[선택한 웹 프로젝트]
${caseStudies.map((c) => `- ${c.title}: ${c.summary}${c.focus ? ` (구현 포인트: ${c.focus})` : ""}`).join("\n")}

[답변 규칙]
- 질문과 같은 언어로 답하세요(한국어 질문엔 한국어).
- 3~5문장 이내로 간결하게. 모르는 건 지어내지 말고 "포트폴리오에 명시돼 있지 않다"고 답하세요.
- 후보자와 무관한 주제(일반 지식, 코드 대신 작성 등)는 정중히 거절하고 후보자 관련 질문을 유도하세요.
`.trim();

/**
 * 데모용 미리 준비된 Q&A. (실제 Claude API 호출 대신 이 답변을 재생합니다 - 공개 데모 비용 0.)
 * assistantContext의 사실에 근거해 작성. 지표를 지어내지 않습니다. TODO로 보강.
 */
export const demoAnswers: { q: string; a: string }[] = [
  {
    q: "현재 맡고 있는 업무의 범위는 어떻게 되나요?",
    a: "회사 내·외부 홈페이지는 기획·디자인·개발을 혼자 맡고, 사내 AI 자동화 도구도 개발합니다. FAH3 헬기 운항관리시스템·RadWIA·드론활동관리시스템은 웹디자인, KIDCA·충청연구원 홈페이지는 공동 개발로 참여했습니다. 전시 업무는 분야 조사와 아이템 선정부터 디자인, 현장 참여까지 맡았습니다.",
  },
  {
    q: "팀 프로젝트에서 디자인과 개발을 어떻게 연결했나요?",
    a: "Journee 팀 프로젝트에서 Figma로 여행 계획 흐름과 화면을 정리하고, 서비스에 맞는 일러스트를 직접 제작했습니다. 이후 여행 계획 모달·인터랙션·공공 API 연동을 구현하고, Git으로 변경 사항을 공유해 팀 코드에 통합했습니다.",
  },
  {
    q: "서울어린이대공원 프로젝트에서 사용자 흐름을 어떻게 설계했나요?",
    a: "팀장으로 주제 선정과 역할 분담을 이끌고, 와이어프레임과 디자인 가이드를 팀과 정리했습니다. 메인에서는 날짜별 행사·운영 시간·날씨를 확인하고, 상세 화면에서 운휴 일정과 교통 정보를 살핀 뒤 티켓 구매로 이어지도록 화면 흐름을 구성했습니다. 구매 화면에서는 연령별 수량을 선택하면 합계가 계산되고 장바구니에 이어져, 방문 정보 탐색부터 예매 준비까지 한 흐름으로 동작합니다.",
  },
  {
    q: "여러 역할을 연결하는 강점이 실제 결과로 이어진 사례는 무엇인가요?",
    a: "제 강점은 시각 설계를 실제 기능으로 끝까지 연결하는 실행력입니다. 회사 내·외부 홈페이지는 디자인·개발을 단독으로 맡았고, Journee에서는 Figma 화면 설계와 일러스트 제작에 이어 여행 계획 모달·인터랙션·공공 API를 구현해 Git으로 팀 코드에 통합했습니다. 최근 팀으로 참가한 Kookmin AI Builder Challenge에서 최우수상(2등)을 받았습니다.",
  },
];

/** 데모 입력창 아래 제안 질문. (위 Q&A에서 자동 생성) */
export const sampleQuestions = demoAnswers.map((d) => d.q);
