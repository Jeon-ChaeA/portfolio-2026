/**
 * 포트폴리오 콘텐츠는 전부 여기 있습니다. 이 파일만 고치면 사이트 전체가 바뀝니다.
 * TODO 표시된 곳을 네 실제 내용으로 교체하세요. 특히 숫자(측정 결과)는
 * 지어내지 말고 실제 값으로 채우세요 — 하이어링 매니저가 가장 먼저 보는 신호입니다.
 */

export const profile = {
  name: "전채아",
  nameEn: "Chae A Jeon",
  // 한 줄 포지셔닝. 바꾸되 15단어 이내로.
  role: "제너럴리스트 프로덕트 엔지니어",
  // 히어로 서브 카피 (20단어 이내).
  tagline:
    "디자인 경험을 바탕으로, 아이디어를 실제로 쓰이는 AI 제품으로 만듭니다.\n기획부터 구현과 배포까지 연결하는 프로덕트 엔지니어 전채아입니다.",
  email: "ahwon7@naver.com", // TODO: 연락용 메일이 따로 있으면 교체
  github: "https://github.com/Jeon-ChaeA",
  // TODO: 링크드인/블로그 등 추가·교체
  links: [
    { label: "GitHub", href: "https://github.com/Jeon-ChaeA" },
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
  summary: string;
  role: string; // 내가 직접 소유한 범위
  decision: string; // 기술/제품 의사결정과 그 이유
  result: string; // 프로젝트 산출물 또는 확인된 결과
  stack: string[];
  href?: string; // 라이브/레포 링크 (있으면)
};

export const caseStudies: CaseStudy[] = [
  {
    id: "project-01",
    index: "01",
    title: "AI 기반 사내 업무 자동화 도구", // TODO
    summary:
      "반복되는 리서치·문서 작업을 LLM 파이프라인으로 자동화한 내부 도구. 기획·UI·백엔드·배포를 혼자 담당.",
    role: "제품 기획, 프롬프트 설계, 프론트/서버 구현, 배포·모니터링 전부",
    decision:
      "실시간 응답 UX가 중요해 서버리스 + 스트리밍 구조를 택했고, 비용 통제를 위해 작업 난이도별로 모델을 분기했습니다.", // TODO
    result: "반복 리서치·문서 작업을 돕는 사내 도구를 직접 기획·배포",
    stack: ["Next.js", "TypeScript", "Claude API", "Vercel"],
  },
  {
    id: "project-02",
    index: "02",
    title: "프로덕트 랜딩 & 대시보드", // TODO
    summary:
      "0에서 1까지 만든 제품의 랜딩 페이지와 운영 대시보드. 데이터 시각화와 전환 설계에 집중.",
    role: "정보구조 설계, 디자인 시스템, 컴포넌트 구현, 성능 최적화",
    decision:
      "디자인 일관성과 유지보수를 위해 토큰 기반 컴포넌트 시스템을 먼저 세팅한 뒤 화면을 조립했습니다.", // TODO
    result: "디자인 시스템을 기반으로 랜딩 페이지와 대시보드를 구현",
    stack: ["React", "Tailwind", "Chart 라이브러리"],
  },
  {
    id: "project-03",
    index: "03",
    title: "인터랙티브 포트폴리오 (2024)", // 기존 작업 — 성장 서사용으로 유지
    summary:
      "손코딩으로 만든 풀페이지 포트폴리오. Three.js 3D, 커스텀 인터랙션. 지금의 출발점.",
    role: "기획, 디자인, 퍼블리싱, 인터랙션 구현 전부",
    decision:
      "프레임워크 없이 바닐라로 구현해 브라우저 동작과 레이아웃 원리를 바닥부터 익혔습니다.",
    result: "기획 3일·디자인 4일·개발 12일, 단독 완주",
    stack: ["HTML", "CSS", "JavaScript", "Three.js"],
    href: "https://jeon-chaea.github.io/chaea_portfolio/",
  },
];

/**
 * About 섹션 본문. TODO: 네 실제 서사로.
 */
export const about = {
  lead: "저는 경계를 나눠 일하지 않습니다.",
  body: [
    "퍼블리셔로 출발해 지금은 기획·디자인·구현·자동화를 하나의 흐름으로 다루는 프로덕트 엔지니어로 일합니다. 문제를 정의하는 단계부터 배포 후 운영까지, 제품이 실제로 작동하게 만드는 전 과정을 책임지는 걸 좋아합니다.",
    "최근에는 LLM을 제품에 녹여 넣는 일에 집중하고 있습니다. 이 포트폴리오에 올라온 AI 데모도 직접 설계하고 배포한 작동하는 기능입니다.", // TODO
  ],
  // 아이콘 그리드 대신 "이걸 어떻게 쓰는지" 맥락으로. TODO
  practice: [
    { k: "기획", v: "문제 정의, 사용자 흐름, 범위 설정" },
    { k: "디자인", v: "디자인 시스템, UI, 인터랙션" },
    { k: "구현", v: "React / Next.js / TypeScript, API 연동" },
    { k: "자동화", v: "LLM 파이프라인, 배포, 운영 스크립트" },
  ],
};

/** AI 데모가 답변의 근거로 쓰는 컨텍스트. 사실만, 간결하게. TODO로 보강. */
export const assistantContext = `
당신은 ${profile.name}(${profile.nameEn})의 포트폴리오 사이트에 있는 어시스턴트입니다.
방문자(대부분 채용 담당자)의 질문에 ${profile.name}를 대신해 간결하고 정확하게 답합니다.

[후보자 요약]
- 포지션: ${profile.role}
- 한 줄 소개: ${profile.tagline}
- 강점: 기획→디자인→구현→자동화를 혼자 end-to-end로 수행. 최근 LLM 기반 제품에 집중.
- 핵심 분야: 프로덕트 엔지니어링, AI 애플리케이션 개발, 기술 기획·아키텍처.
- 기술: React, Next.js, TypeScript, Tailwind, Claude API, Vercel, HTML/CSS/JS, Three.js, Figma.

[주요 프로젝트]
${caseStudies.map((c) => `- ${c.title}: ${c.summary} (역할: ${c.role} / 결과: ${c.result})`).join("\n")}

[답변 규칙]
- 질문과 같은 언어로 답하세요(한국어 질문엔 한국어).
- 3~5문장 이내로 간결하게. 모르는 건 지어내지 말고 "포트폴리오에 명시돼 있지 않다"고 답하세요.
- 후보자와 무관한 주제(일반 지식, 코드 대신 작성 등)는 정중히 거절하고 후보자 관련 질문을 유도하세요.
`.trim();

/**
 * 데모용 미리 준비된 Q&A. (실제 Claude API 호출 대신 이 답변을 재생합니다 — 공개 데모 비용 0.)
 * assistantContext의 사실에 근거해 작성. 지표를 지어내지 않습니다. TODO로 보강.
 */
export const demoAnswers: { q: string; a: string }[] = [
  {
    q: "어떤 프로덕트를 만들었나요?",
    a: "기획부터 배포까지 혼자 end-to-end로 만든 제품들이 있어요. 반복되는 리서치·문서 작업을 LLM 파이프라인으로 자동화한 사내 도구를 직접 기획·구현·배포했고, 0에서 1까지 만든 제품의 랜딩 페이지와 운영 대시보드도 디자인 시스템부터 세워 구현했습니다. 2024년에는 프레임워크 없이 바닐라로 인터랙티브 포트폴리오를 손코딩으로 완주하며 지금의 출발점을 만들었어요.",
  },
  {
    q: "AI 관련 경험을 알려주세요.",
    a: "최근에는 LLM을 실제 제품에 녹여 넣는 일에 집중하고 있어요. 반복 업무를 자동화하는 사내 도구를 프롬프트 설계부터 서버리스 구현·배포까지 직접 담당했고, 비용을 통제하려고 작업 난이도별로 모델을 분기하는 구조를 설계했습니다. 지금 보고 계신 이 포트폴리오의 AI 데모 기능도 제가 직접 설계한 것이고요. 말로 설명하기보다 작동하는 걸 만들어 보여주는 쪽을 선호합니다.",
  },
  {
    q: "가장 자신 있는 프로젝트는?",
    a: "하나를 꼽자면 LLM 기반 사내 자동화 도구예요. 제품 기획, 프롬프트 설계, 프론트·서버 구현, 배포·모니터링까지 전부 혼자 소유했기 때문에 '디자인부터 런칭까지 연결한다'는 제 강점이 가장 잘 드러난 작업입니다. 실시간 응답 UX를 위해 서버리스+스트리밍 구조를 택한 것처럼, 기술 선택의 이유를 설명할 수 있다는 점도 자신 있어요.",
  },
];

/** 데모 입력창 아래 제안 질문. (위 Q&A에서 자동 생성) */
export const sampleQuestions = demoAnswers.map((d) => d.q);
