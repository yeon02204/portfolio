export const projects = [
  {
    id: 1,
    title: "꼬강 — AI 쇼핑 매니져",
    subtitle: "검색 기반 AI 상품 추천 시스템",
    description:
      "OpenAI GPT와 Naver Shopping API를 통합한 대화형 쇼핑 추천 시스템. 사용자가 추천받고자 하는 정보를 입력하면 AI가 맞춤형 제품을 추천합니다.",
    longDescription:
      "Spring Boot 기반 백엔드와 세션 기반 대화 흐름 관리를 구현했습니다. AI는 자연어 처리만 담당하고, 모든 비즈니스 로직(필터링, 스코어링, 추천 결정)은 서버에서 분리 처리하는 엄격한 역할 분리 구조를 설계했습니다. Railway 플랫폼에 배포되었으며 CORS, 세션 쿠키 등 실제 운영 이슈를 해결했습니다.",
    tech: ["Spring Boot", "Java", "OpenAI API", "Naver Shopping API", "Railway"],
    tags: ["AI", "E-Commerce", "Backend"],
    color: "#00e5ff",
    githubUrl: "https://github.com/yeon02204/recommendation-backend",
    liveUrl: "https://recommendation-backend-production.up.railway.app/index.html",
    imageUrl: "/projects/kkokang.PNG", // 🖼️ 프로젝트 스크린샷 경로
    featured: true,
    year: "2026",
    metrics: ["AI 대화 턴 처리", "상품 API 통합", "세션 기반 상태관리"],
  },
  {
    id: 2,
    title: "연애의 온도 — 연애 시뮬레이션",
    subtitle: "캐릭터 AI 연애 시뮬레이션 게임",
    description:
      "Node.js와 MySQL로 구축한 AI 연애 시뮬레이션 게임. 각 캐릭터에 고유한 AI 인격을 부여하고 감정 점수 기반 스토리 분기를 구현했습니다.",
    longDescription:
      "9개 테이블 DB 스키마 설계, 시간대별 대화 변화, 호감도 알고리즘, 챕터 진행 시스템을 포함하는 복합 시스템입니다. 캐릭터별 성격 프롬프트 엔지니어링과 콘텐츠 필터링 메커니즘을 구현했습니다.",
    tech: ["Node.js", "Express", "MySQL", "OpenAI API", "HTML/CSS/JS"],
    tags: ["Game", "AI", "Fullstack"],
    color: "#7c3aed",
    githubUrl: "https://github.com/yourid/love-letter",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    year: "2025",
    metrics: ["9개 테이블 DB 설계", "캐릭터 AI 인격 시스템", "감정 스코어 알고리즘"],
  },
  {
    id: 3,
    title: "타이핑 마스터",
    subtitle: "정보처리기사 자격증 대비 타이핑 연습 & 학습 앱",
    description:
      "정보처리기사 자격증 시험 대비를 위한 타이핑 연습 겸 학습 웹 애플리케이션. 실시간 속도/정확도 측정과 성과 추적 기능을 포함합니다.",
    longDescription:
      "Vanilla JS로 구현된 경량 앱으로, 실시간 WPM 측정, 오타 하이라이팅, 단계별 난이도 시스템을 구현했습니다. 별도 라이브러리 없이 성능 최적화된 이벤트 처리를 구현한 것이 특징입니다.",
    tech: ["JavaScript", "HTML", "CSS"],
    tags: ["Frontend", "Tool", "Education"],
    color: "#f59e0b",
    githubUrl: "https://github.com/yourid/typing-master",
    liveUrl: "",
    imageUrl: "",
    featured: false,
    year: "2024",
    metrics: ["실시간 WPM 측정", "오타 감지 시스템", "단계별 난이도"],
  },
  {
    id: 4,
    title: "터미널 행맨 게임",
    subtitle: "터미널로 즐기는 간단한 파이썬 행맨 게임",
    description:
    "Python을 활용해 터미널 기반 스펠링 챌린지 게임을 구현했습니다. 중복 없는 랜덤 출제 로직과 게임 상태 관리 구조를 설계했습니다.",

    longDescription:
    "random.choice() 기반 단어 출제 로직을 개선해 remaining_words 구조로 중복 문제를 제거했습니다. life, score, used_letters, underbar 등 상태 변수를 분리하여 게임 흐름을 체계적으로 관리했으며, 입력값 검증 로직을 통해 UX를 고려한 콘솔 인터랙션을 구현했습니다.",
    tech: ["Python"],
    tags: ["Python"],
    color: "#10b981",
    githubUrl: "https://github.com/yeon02204/SPELLING-CHALLENGE-GAME",
    liveUrl: "",
    imageUrl: "",
    featured: false,
    year: "2025",
    metrics: ["중복 없는 랜덤 출제 구조 설계","상태 변수 분리 및 흐름 제어","입력값 검증 로직 구현"]
  },
]
