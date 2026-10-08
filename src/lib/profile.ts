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
  lead: "화면을 설계하고 기능까지 완성합니다",
  body: [
    "2025년 모두텍에서 웹 퍼블리싱을 맡았고, 현재는 시버리솔루션스에서 회사 홈페이지와 사내 AI 자동화 도구를 만들고 있습니다.",
    "개발자로 일하신 아버지를 보며 컴퓨터가 움직이는 방식에 호기심을 키웠고, 온라인 강의로 HTML과 CSS를 익히며 웹을 직접 만들기 시작했습니다. 미술 전공과 VMD·그래픽 디자인 경험은 화면의 시각 언어를 세심하게 다루는 기반이 되었습니다.",
    "한국우편사업진흥원과 서울어린이대공원 웹 프로젝트에서는 사용자 관점으로 정보를 살피고, 피드백과 사용성 테스트를 거쳐 화면을 다듬었습니다. 디자인 의도를 실제 인터페이스로 구현하고 팀과 끝까지 조율하며 서비스를 완성합니다.",
  ],
  strengths: [
    {
      label: "VISUAL DESIGN",
      title: "정보가 읽히는 순서를 설계합니다",
      description: "회사 내·외부 홈페이지를 디자인하며 핵심 정보와 다음 행동이 보이도록 타이포그래피·간격·반응형 레이아웃을 정했습니다.",
      proof: "회사 작업 보기",
      href: "#work",
    },
    {
      label: "INTERACTION DESIGN",
      title: "콘셉트를 조작하는 경험으로",
      description: "3D 램프의 점등 토글과 드래그 회전을 구현해 ‘I turn ideas on’이라는 콘셉트를 사용자가 직접 조작하도록 만들었습니다.",
      proof: "램프 직접 보기",
      href: "#top",
    },
    {
      label: "DESIGN TO CODE",
      title: "설계한 UI를 실제 기능으로 연결합니다",
      description: "Journee 팀 프로젝트에서 Figma로 여행 계획 흐름을 설계하고 일러스트를 제작했습니다. Git으로 팀 코드에 통합하며 모달·인터랙션·공공 API 연동을 구현했습니다.",
      proof: "팀 코드 보기",
      href: "https://github.com/ShiftLeftt/travelProduct",
    },
    {
      label: "SERVICE FLOW",
      title: "방문 정보를 예매 준비까지 연결했습니다",
      description: "팀장으로 주제 선정·역할 분담과 와이어프레임·디자인 가이드를 이끌었습니다. 행사·운영 시간·날씨 확인부터 운휴·교통 안내, 티켓 선택·장바구니까지 이어지는 방문 흐름을 설계했습니다.",
      proof: "웹사이트 보기",
      href: "https://jeon-chaea.github.io/seoulchildrensgrandpark_Portfolio/index.html",
    },
  ],
  career: [
    {
      period: "2025.06-현재",
      organization: "시버리솔루션스",
      role: "프로페셔널",
      detail: "내·외부 홈페이지 단독 기획·디자인·개발 · 사내 AI 자동화 도구 개발",
      highlights: [
        { label: "웹디자인", items: ["FAH3 헬기 운항관리시스템", "RadWIA", "드론활동관리시스템"] },
        { label: "단독 수행", items: ["회사 내·외부 홈페이지 디자인 및 개발"] },
        { label: "공동 개발", items: ["KIDCA 홈페이지", "충청연구원 홈페이지"] },
        { label: "전시 기획·참여", items: ["도메인 파악, 아이템 선정, 디자인", "전시회 현장 참여"] },
      ],
    },
    {
      period: "2025.02—2025.05",
      organization: "모두텍",
      role: "SW개발2팀 · 사원 · 퍼블리셔",
      detail: "ETRI·KAIST·수자원공사 시스템 7종 웹 퍼블리싱",
      highlights: [
        { label: "퍼블리싱", items: [
          "AI 통합 플랫폼 (ETRI)",
          "대규모 언어 모델 연동 지식 생성 (ETRI)",
          "얼굴 인식 (ETRI)",
          "VAMS 선박활동감시 서비스 시스템 (KAIST)",
          "무인체계로봇 AI 군집전술 (KAIST)",
          "KOKOBOT 양계농장 통합관리 시스템",
          "수자원공사 모니터링 관리 시스템",
        ] },
      ],
    },
    {
      period: "2022-2024",
      organization: "주식회사 디자인더한",
      role: "VMD",
      detail: "통신업계 VMD · 그래픽 디자인 · 일정 및 이슈 관리",
    },
    {
      period: "2022",
      organization: "주식회사 가유인큐베이팅",
      role: "주임 · 디자인",
      detail: "11.6만·5.2만 팔로워 계정 운영, SNS 광고 콘텐츠, 팝업, 요식업 브랜딩, BI 및 판촉물 디자인",
    },
    {
      period: "2019.07-2022.02",
      organization: "대전과학기술대학교 총학생회",
      role: "부장 · 부총학생회장",
      detail: "구성원과 협업해 교내 행사와 조직 운영을 맡았습니다.",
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
    {
      period: "2026",
      name: "Kookmin AI Builder Challenge",
      award: "팀 최우수상",
      rank: "2등",
      detail: "졸업요건 진단 서비스 ‘졸업각’ · 공동 기획, 디자인·개발 참여, 발표 담당",
      href: "https://github.com/Jeon-ChaeA/AI-BUILDER-CHALLENGE",
    },
  ],
};

/** 자유 질문 API에서 쓰는 공개 포트폴리오 사실. */
export const assistantContext = `
당신은 ${profile.name}(${profile.nameEn})의 포트폴리오 사이트에 있는 어시스턴트입니다.
방문자(대부분 채용 담당자)의 질문에 ${profile.name}를 대신해 간결하고 정확하게 답합니다.

[후보자 요약]
- 포지션: ${profile.role}
- 한 줄 소개: ${profile.tagline}
- 핵심 분야: 웹 UI 설계·구현, 반응형 웹, 인터랙션, AI 도구 개발.
- 현재 포트폴리오 기술: Next.js, React, TypeScript, Tailwind CSS, Motion, React Three Fiber.

[경력]
${about.career.map((c) => `- ${c.period} ${c.organization} / ${c.role}: ${c.detail}${"highlights" in c && c.highlights ? `; ${c.highlights.map((h) => `${h.label}: ${h.items.join(", ")}`).join("; ")}` : ""}`).join("\n")}

[선택한 웹 프로젝트]
${caseStudies.map((c) => `- ${c.title}: ${c.summary}${c.focus ? ` (구현 포인트: ${c.focus})` : ""}`).join("\n")}
- Journee: Figma로 여행 계획 화면을 설계하고 일러스트 제작, 모달·인터랙션·공공 API 연동 구현, Git으로 팀 코드에 통합.
- 서울어린이대공원: 팀장으로 공동 기획과 역할 분담, 와이어프레임·디자인 가이드 정리. 날짜별 행사·운영 시간·날씨에서 운휴·교통 안내와 티켓 선택·장바구니로 이어지는 화면 흐름 설계.
- Kookmin AI Builder Challenge: 팀이 졸업요건 진단 서비스 '졸업각'을 공동 기획. 후보자는 디자인과 개발에 참여하고 최종 발표를 맡음. 팀 최우수상(2등).

[답변 규칙]
- 질문과 같은 언어로 답하세요(한국어 질문엔 한국어).
- 3~5문장 이내로 간결하게. 모르는 건 지어내지 말고 "포트폴리오에 명시돼 있지 않다"고 답하세요.
- 팀 성과를 후보자 개인의 단독 성과로 표현하지 마세요. 공개되지 않은 기여 범위나 개선 수치를 추측하지 마세요.
- 후보자와 무관한 주제(일반 지식, 코드 대신 작성 등)는 정중히 거절하고 후보자 관련 질문을 유도하세요.
`.trim();

/**
 * 데모용 미리 준비된 Q&A. (실제 Claude API 호출 대신 이 답변을 재생합니다 - 공개 데모 비용 0.)
 * assistantContext의 사실에 근거해 작성. 지표를 지어내지 않습니다. TODO로 보강.
 */
export type DemoAnswer = {
  q: string;
  a: string;
  evidence: { label: string; href: string; external?: boolean };
};

export const demoAnswers: DemoAnswer[] = [
  {
    q: "실무에서 혼자 맡은 일과 팀으로 맡은 일은 무엇인가요?",
    a: "현재 시버리솔루션스에서는 회사 내·외부 홈페이지를 혼자 기획·디자인·개발하고 사내 AI 자동화 도구도 개발합니다. FAH3·RadWIA·드론활동관리시스템은 웹디자인, KIDCA·충청연구원 홈페이지는 공동 개발에 참여했습니다. 이전 모두텍에서는 ETRI·KAIST 등 시스템 7종의 웹 퍼블리싱을 맡았습니다.",
    evidence: { label: "경력과 맡은 역할", href: "#about" },
  },
  {
    q: "Journee에서 디자인한 화면을 어떻게 기능으로 옮겼나요?",
    a: "Figma로 여행 계획 화면과 흐름을 정리하고 서비스용 일러스트를 제작했습니다. 이어 여행 계획 모달·인터랙션·공공 API 연동을 구현하고, Git으로 변경 사항을 공유해 팀 코드에 통합했습니다.",
    evidence: { label: "Journee 팀 프로젝트", href: "https://github.com/ShiftLeftt/travelProduct", external: true },
  },
  {
    q: "서울어린이대공원에서 팀장으로 어떤 화면 흐름을 설계했나요?",
    a: "팀장으로 주제 선정·역할 분담을 이끌고 와이어프레임과 디자인 가이드를 팀과 정리했습니다. 방문 전 필요한 정보를 확인하는 순서에 맞춰 날짜별 행사·운영 시간·날씨를 메인에, 운휴·교통 안내를 상세 화면에 배치한 뒤 티켓 선택으로 이어지게 했습니다. 구매 화면은 연령별 수량 선택, 합계 계산, 장바구니로 이어집니다.",
    evidence: { label: "서울어린이대공원 화면", href: "https://jeon-chaea.github.io/seoulchildrensgrandpark_Portfolio/index.html", external: true },
  },
  {
    q: "AI Builder Challenge에서 본인이 맡은 역할과 결과는 무엇인가요?",
    a: "팀원들과 졸업요건 진단 서비스 ‘졸업각’을 함께 기획했습니다. 저는 디자인과 개발 작업에 모두 참여하고 최종 발표도 맡았습니다. 성적을 바탕으로 졸업요건을 진단하고 남은 학기 계획을 제안하는 서비스로, 팀이 최우수상(2등)을 받았습니다.",
    evidence: { label: "졸업각 프로젝트 저장소", href: "https://github.com/Jeon-ChaeA/AI-BUILDER-CHALLENGE", external: true },
  },
  {
    q: "디자인 경험을 개발 결과물에 어떻게 활용했나요?",
    a: "이 포트폴리오에서는 3D 램프의 조명 상태와 헤드라인 ‘on.’의 색 변화를 연결해 시각 콘셉트를 인터랙션으로 만들었습니다. Journee에서는 Figma로 정리한 여행 계획 흐름과 일러스트를 모달·공공 API 연동까지 이어갔습니다. 두 작업 모두 디자인에서 정한 의도를 사용자가 조작할 수 있는 기능으로 옮긴 사례입니다.",
    evidence: { label: "3D 램프 직접 조작", href: "#top" },
  },
];

/** 데모 입력창 아래 제안 질문. (위 Q&A에서 자동 생성) */
export const sampleQuestions = demoAnswers.map((d) => d.q);
