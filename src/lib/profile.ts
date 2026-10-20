/**
 * 포트폴리오 콘텐츠는 전부 여기 있습니다. 이 파일만 고치면 사이트 전체가 바뀝니다.
 * TODO 표시된 곳을 네 실제 내용으로 교체하세요. 특히 숫자(측정 결과)는
 * 지어내지 말고 실제 값으로 채우세요 - 하이어링 매니저가 가장 먼저 보는 신호입니다.
 */

export const profile = {
  name: "전채아",
  nameEn: "Chae A Jeon",
  // 한 줄 포지셔닝. 바꾸되 15단어 이내로.
  role: "웹 풀스택 엔지니어",
  // 히어로 서브 카피 (20단어 이내).
  tagline:
    "아이디어를 직접 구현해 실제로 쓰이는 제품으로 만듭니다.\n프론트엔드와 AI 자동화, 디자인까지 혼자 연결하는 엔지니어 전채아입니다.",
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
    title: "사내 업무 포털 · AI 자동화",
    category: "IN-HOUSE / FULL-STACK PORTAL",
    summary:
      "사내 전 직원이 쓰는 그룹웨어를 기획부터 프론트엔드·백엔드까지 혼자 만들었습니다. 공지·근태·전자결재·자산·조직 등 10개 모듈과 품의·출장보고·공문·계약·발주·견적 등 결재·문서 10여 종을 담았고, 출장 교통비 자동계산(네이버 지도·오피넷 유가 API)과 결재·일정 알림 자동 발송으로 반복 업무를 줄였습니다. 공지·뉴스 글 초안 작성과 PDF 문서 요약은 Anthropic·Google AI SDK로 구현했고, 같은 기간 회사 홈페이지(seaburysolutions.co.kr)도 단독으로 만들어 운영 중입니다.",
    role: "기획·UI·프론트엔드·백엔드 단독 (pnpm 모노레포)",
    focus: "전 직원 사용 · 10개 모듈 · 교통비 자동계산 · 공지 초안·PDF 요약 AI",
    status: "사내 프로젝트, 직원 포털은 계정 접근 필요",
    videos: [
      { src: "/work/employee-portal-automation.mp4", label: "사내 AI 자동화 기능", poster: "/work/employee-portal-automation-poster.jpg" },
      { src: "/work/employee-portal-overview.mp4", label: "직원 포털 둘러보기", poster: "/work/employee-portal-overview-poster.jpg" },
    ],
    stack: [
      "React 19 · Vite",
      "TypeScript",
      "Express 5 · Node 24",
      "PostgreSQL · Drizzle ORM",
      "JWT 인증 · 4단계 권한",
      "Anthropic · Google AI SDK",
      "node-cron 배치 · Nodemailer",
      "네이버 지도 · 오피넷 API",
      "Orval 코드젠",
      "pnpm 모노레포",
    ],
    image: "/work/seabury-home.jpg",
    imageAlt: "시버리솔루션스 홈페이지 메인 — 산업 디지털 전환 솔루션 소개 화면",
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
  lead: "설계한 화면을 직접 구현해 작동하게 만듭니다",
  body: [
    "시버리솔루션스에서 16개월째 회사 내·외부 홈페이지를 혼자 기획·디자인·개발하고, 전자결재·근태·자산을 아우르는 사내 그룹웨어를 프론트엔드·백엔드 단독으로 만들었습니다. 앞서 모두텍에서는 ETRI·KAIST 등 시스템 7종의 웹을 퍼블리싱했습니다.",
    "React·TypeScript로 인터랙션과 공공 API 연동을 구현하고, Node·Express·PostgreSQL로 백엔드까지 직접 다룹니다. 이 포트폴리오도 Next.js와 React Three Fiber로 설계·구현했고, HTML·CSS부터 독학으로 시작해 지금의 풀스택 범위까지 스스로 넓혀왔습니다.",
    "미술 전공과 VMD·그래픽 디자인 경험 덕분에 구현할 화면을 직접 디자인하는 것까지 혼자 해결합니다. 디자인 의도를 바로 코드로 옮기고, 팀 프로젝트에서는 Git으로 통합하며 서비스를 끝까지 완성합니다.",
  ],
  strengths: [
    {
      label: "FULL-STACK · AI",
      title: "제품을 프론트엔드부터 백엔드까지 혼자 만듭니다",
      description: "사내 전 직원이 쓰는 그룹웨어(10개 모듈)를 React 19·Express 5·PostgreSQL(Drizzle ORM) 모노레포로 혼자 구현했습니다. 출장 교통비 자동계산(네이버 지도·오피넷 유가 API)과 결재·일정 알림 자동 발송을 만들고, 공지·뉴스 글 초안 작성과 PDF 문서 요약은 Anthropic·Google AI SDK로 구현했습니다.",
      proof: "포털 데모 보기",
      href: "#work",
    },
    {
      label: "INTERACTION",
      title: "콘셉트를 조작 가능한 인터랙션으로 구현합니다",
      description: "React Three Fiber로 3D 램프의 점등 토글과 드래그 회전을 구현하고 헤드라인 ‘on.’의 색 변화와 연결했습니다. 이 포트폴리오 자체도 Next.js·TypeScript로 직접 만들었습니다.",
      proof: "램프 직접 보기",
      href: "#top",
    },
    {
      label: "COLLABORATION",
      title: "설계한 UI를 팀 코드로 함께 구현합니다",
      description: "Journee 팀 프로젝트에서 Figma로 여행 계획 흐름을 설계한 뒤, 여행 계획 모달·인터랙션·공공 API 연동을 React로 구현하고 Git으로 팀 코드에 통합했습니다.",
      proof: "팀 코드 보기",
      href: "https://github.com/ShiftLeftt/travelProduct",
    },
    {
      label: "DESIGN",
      title: "구현할 화면을 직접 디자인합니다",
      description: "미술 전공과 VMD·그래픽 디자인 경험으로, 회사 내·외부 홈페이지의 타이포그래피·간격·반응형 레이아웃을 정보가 읽히는 순서대로 설계하고 직접 구현해 운영 중입니다.",
      proof: "회사 홈페이지 보기",
      href: "https://www.seaburysolutions.co.kr/",
    },
  ],
  career: [
    {
      period: "2025.06-현재",
      organization: "시버리솔루션스",
      role: "프로페셔널",
      detail: "내·외부 홈페이지 단독 기획·디자인·개발 · 사내 그룹웨어(전자결재·근태·자산) 풀스택 단독 개발",
      highlights: [
        { label: "웹디자인", items: ["FAH3 헬기 운항관리시스템", "RadWIA", "드론활동관리시스템"] },
        { label: "단독 수행", items: ["회사 내·외부 홈페이지 디자인 및 개발", "사내 그룹웨어 풀스택(React·Express·PostgreSQL)"] },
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
  awards: [
    {
      period: "2026",
      name: "Kookmin AI Builder Challenge",
      award: "팀 2등",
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
- 핵심 분야: 프론트엔드 구현(React·TypeScript·Next.js), 인터랙션, 반응형 웹, 사내 그룹웨어 풀스택 개발(React·Express·PostgreSQL, 공지 초안·PDF 요약 AI 기능 포함), UI 디자인.
- 현재 포트폴리오 기술: Next.js, React, TypeScript, Tailwind CSS, Motion, React Three Fiber.

[경력]
${about.career.map((c) => `- ${c.period} ${c.organization} / ${c.role}: ${c.detail}${"highlights" in c && c.highlights ? `; ${c.highlights.map((h) => `${h.label}: ${h.items.join(", ")}`).join("; ")}` : ""}`).join("\n")}

[선택한 웹 프로젝트]
${caseStudies.map((c) => `- ${c.title}: ${c.summary}${c.focus ? ` (구현 포인트: ${c.focus})` : ""}`).join("\n")}
- Journee: Figma로 여행 계획 화면을 설계하고 일러스트 제작, 모달·인터랙션·공공 API 연동 구현, Git으로 팀 코드에 통합.
- 서울어린이대공원: 팀장으로 공동 기획과 역할 분담, 와이어프레임·디자인 가이드 정리. 날짜별 행사·운영 시간·날씨에서 운휴·교통 안내와 티켓 선택·장바구니로 이어지는 화면 흐름 설계.
- Kookmin AI Builder Challenge: 팀이 졸업요건 진단 서비스 '졸업각'을 공동 기획. 후보자는 디자인과 개발에 참여하고 최종 발표를 맡음. 팀 2등.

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
    a: "현재 시버리솔루션스에서는 회사 내·외부 홈페이지를 혼자 기획·디자인·개발하고, 전자결재·근태·자산을 아우르는 사내 그룹웨어를 프론트·백엔드 단독으로 만들었습니다(React·Express·PostgreSQL, Anthropic·Google AI SDK 연동). FAH3·RadWIA·드론활동관리시스템은 웹디자인, KIDCA·충청연구원 홈페이지는 공동 개발에 참여했습니다. 이전 모두텍에서는 ETRI·KAIST 등 시스템 7종의 웹 퍼블리싱을 맡았습니다.",
    evidence: { label: "경력과 맡은 역할", href: "#about" },
  },
  {
    q: "사내 포털(그룹웨어)은 어떻게 혼자 만들었나요?",
    a: "사내 전 직원이 쓰는 그룹웨어로, 공지·근태·전자결재·자산·조직 등 10개 모듈과 결재·문서 10여 종을 기획부터 프론트엔드·백엔드까지 혼자 만들었습니다. React 19·Express 5·PostgreSQL(Drizzle ORM) 모노레포로 구성하고, JWT 기반 4단계 권한으로 관리자·직원 포털을 분리했습니다. 출장 교통비는 거주지 주소·차량 유종을 받아 네이버 지도 거리와 오피넷 유가로 자동 계산해 수기로는 10분 가까이 걸리던 계산을 수초로 줄였고, 일정·결재·연차 이벤트는 이메일·알림·팝업으로 자동 발송합니다. 공지·뉴스 글 초안 작성과 PDF 문서 요약은 Anthropic·Google AI SDK로 구현했습니다.",
    evidence: { label: "포털 데모 보기", href: "#work" },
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
    a: "팀원들과 졸업요건 진단 서비스 ‘졸업각’을 함께 기획했습니다. 저는 디자인과 개발 작업에 모두 참여하고 최종 발표도 맡았습니다. 성적을 바탕으로 졸업요건을 진단하고 남은 학기 계획을 제안하는 서비스로, 팀이 2등을 받았습니다.",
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
