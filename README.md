# 🚀 Portfolio — Setup Guide

## 폴더 구조

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # 네비게이션 바
│   │   ├── Hero.jsx         # 히어로 섹션 (마우스 인터랙션)
│   │   ├── About.jsx        # 자기소개 섹션
│   │   ├── TechStack.jsx    # 기술 스택 (3D 카드)
│   │   ├── Projects.jsx     # 프로젝트 그리드 + 모달
│   │   └── Contact.jsx      # 연락처 섹션
│   ├── data/
│   │   ├── personal.js      # ✏️ 이름, 소개, 연락처 정보
│   │   ├── techStack.js     # ✏️ 기술 스택 목록
│   │   └── projects.js      # ✏️ 프로젝트 목록
│   ├── hooks/
│   │   ├── useInView.js     # 스크롤 감지 훅
│   │   └── useMousePosition.js
│   ├── styles/
│   │   └── globals.css      # 전역 스타일
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ⚡ 실행 방법

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 시작
npm run dev

# 3. 빌드
npm run build

# 4. 빌드 미리보기
npm run preview
```

## ✏️ 개인 정보 수정 방법

### 1단계: 기본 정보 수정
`src/data/personal.js` 파일을 열어서:
- `name`, `nameEn` → 본인 이름
- `bio` → 자기소개 (배열로 단락 분리)
- `location` → 위치
- `avatarUrl` → `/public/` 폴더에 사진 넣고 경로 지정
- `contactInfo` 객체 → 이메일, GitHub, LinkedIn URL

### 2단계: 기술 스택 수정
`src/data/techStack.js` 파일에서:
- 기술 추가: 배열에 새 객체 추가
- 기술 삭제: 해당 객체 제거
- `level` → 숙련도 (0~100)
- `color` → 기술 대표 색상

### 3단계: 프로젝트 수정
`src/data/projects.js` 파일에서:
- `featured: true` → 상단 큰 카드로 표시 (최대 2개 권장)
- `imageUrl` → `/public/` 폴더에 스크린샷 넣고 경로 지정
- `githubUrl`, `liveUrl` → 없으면 빈 문자열 `""`

### 4단계: 사진 추가
`/public/` 폴더에:
- `avatar-placeholder.png` → 프로필 사진으로 교체
- 각 프로젝트 스크린샷 추가

## 🎨 디자인 커스텀

`tailwind.config.js`에서 색상 변경:
```js
colors: {
  accent:  '#00e5ff',  // ← 메인 포인트 컬러 (청록색)
  accent2: '#7c3aed',  // ← 서브 포인트 컬러 (보라색)
  bg:      '#080c14',  // ← 배경색
}
```

## 🚀 배포

### Vercel (추천)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
# dist/ 폴더를 gh-pages 브랜치에 배포
```

### Netlify
- Netlify에 GitHub 레포 연결
- Build command: `npm run build`
- Publish directory: `dist`

## 💡 확장 아이디어

1. **블로그 섹션** — MDX 또는 Notion API로 글 연동
2. **다크/라이트 토글** — `useTheme` 훅 추가
3. **다국어 지원** — `i18n` 라이브러리로 한/영 전환
4. **커스텀 커서 개선** — 호버 시 크기 변화 추가
5. **3D 배경** — Three.js particle system
6. **프로젝트 필터링** — 태그별 필터 기능
7. **방문자 수 카운터** — Vercel Analytics 연동
8. **이메일 폼** — EmailJS로 서버리스 이메일 전송
