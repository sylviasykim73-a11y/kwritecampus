# K-Write Campus

**Write Korean for Real Campus Life**

> 한국 대학생활에서 실제로 필요한 한국어 쓰기를 한 단계씩 연습해 보세요.
> Practice the Korean writing you need for real university life in Korea, one step at a time.

## 1. 프로젝트 소개

K-Write Campus는 한국어를 배우는 외국인 유학생이 회원가입 없이 바로 한국어 쓰기를 연습할 수 있는 웹 학습 앱입니다. 자기소개부터 교수님께 이메일 쓰기까지, 실제 대학생활에서 필요한 8개의 쓰기 미션을 **상황 이해 → 예문 관찰 → 따라 쓰기 → 힌트 보고 바꿔 쓰기 → 자유 쓰기**의 5단계로 학습합니다.

- 백엔드, 로그인, 결제, 외부 AI API 없이 동작하는 프론트엔드 전용 MVP
- 학습 기록은 브라우저의 `localStorage`에 저장
- 한국어 / English 다국어 UI 지원 (중국어·베트남어로 확장 가능한 구조)

## 2. 주요 기능

- 8개의 실전 캠퍼스 상황 쓰기 미션 (난이도 ★☆☆ ~ ★★★)
- 모든 미션에 적용되는 5단계 스캐폴딩 학습 구조
- 오답 시 "틀렸습니다" 대신 단계적으로 부드러워지는 힌트/응원 피드백
- 자유 쓰기 단계는 정오답이 아닌 규칙 기반 체크리스트로 피드백 (최소 길이 / 목표 표현 / 문장 종결)
- XP, 연속 학습일(Streak), 미션 진행률을 홈 화면에서 확인
- 미션 완료 화면에서 내가 직접 쓴 문장을 다시 확인
- 언어 전환(한국어 / English) 및 반응형(모바일 · 태블릿 · 데스크톱) 지원
- 새로고침해도 진행 상황이 유지됨 (`localStorage` 기반)

## 3. 기술 스택

- React 18 + Vite
- React Router v6 (SPA 라우팅)
- Lucide React (아이콘)
- 순수 CSS (CSS 변수 기반 디자인 시스템, 별도 UI 프레임워크 없음)
- 상태 저장: 브라우저 `localStorage`

## 4. 로컬 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속.

빌드:

```bash
npm run build
npm run preview
```

## 5. 프로젝트 구조

```text
k-write-campus/
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ components/       # 재사용 UI 컴포넌트 (카드, 배지, 스텝 컴포넌트 등)
│  ├─ pages/             # Home / Mission / Result 라우트 페이지
│  ├─ data/
│  │  └─ missions.js     # 8개 미션의 학습 콘텐츠 (UI와 분리)
│  ├─ i18n/
│  │  ├─ ko.js
│  │  └─ en.js
│  ├─ utils/
│  │  ├─ checker.js          # 정답/자유 쓰기 판정 로직
│  │  ├─ storage.js          # localStorage read/write
│  │  ├─ streak.js           # 연속 학습일 계산
│  │  ├─ normalizeKorean.js  # 답안 비교용 정규화
│  │  └─ encouragement.js    # 응원 메시지 선택 유틸
│  ├─ hooks/
│  │  ├─ useLanguage.jsx     # 언어 컨텍스트
│  │  └─ useProgress.jsx     # XP/Streak/진행 상황 컨텍스트
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ netlify.toml
├─ vite.config.js
└─ package.json
```

콘텐츠(`data/`)와 번역(`i18n/`), 판정 로직(`utils/checker.js`), UI(`components/`, `pages/`)를 분리해 향후 미션 30개, 100개로 확장하거나 콘텐츠만 교체하기 쉽도록 설계했습니다.

## 6. 학습 콘텐츠 구조

모든 미션은 `src/data/missions.js`에 다음과 같은 형태로 정의됩니다.

```js
{
  id: 1,
  titleKo: '자기소개하기',
  titleEn: 'Introduce Yourself',
  difficulty: 1,       // 1~3, 별점으로 표시
  xp: 20,
  targetExpressions: ['...'],
  steps: [
    { type: 'situation', ... },      // Step 1 상황 이해
    { type: 'example', ... },        // Step 2 예문 관찰
    { type: 'guided-writing', ... }, // Step 3 따라 쓰기 (빈칸 채우기 또는 문장 배열)
    { type: 'transform', ... },      // Step 4 힌트 보고 바꿔 쓰기
    { type: 'free-writing', ... },   // Step 5 자유 쓰기
  ],
}
```

## 7. localStorage 구조

키: `kwrite_campus_data_v1`

```json
{
  "language": "ko",
  "xp": 80,
  "streak": 3,
  "lastStudyDate": "2026-08-25",
  "completedMissions": [1, 2, 3],
  "missionProgress": { "4": 3 },
  "writingHistory": [
    { "missionId": 3, "text": "내일 도서관에서 같이 공부할래요?", "date": "2026-08-25" }
  ]
}
```

- XP는 미션을 **처음** 완료할 때만 지급되며, 재학습 시 중복 지급되지 않습니다.
- Streak는 브라우저의 로컬 날짜 기준으로 계산됩니다 (`src/utils/streak.js`).

## 8. 새 미션 추가 방법

1. `src/data/missions.js`의 배열에 새 미션 객체를 추가합니다 (`id`는 겹치지 않게).
2. 5개의 `steps`를 정의합니다: `situation` → `example` → `guided-writing`(또는 `transform`) → `transform` → `free-writing`.
3. 홈 화면과 미션 카드, 추천 미션 로직은 `missions` 배열을 그대로 참조하므로 별도 코드 수정이 필요 없습니다.
4. 새로운 UI 문자열이 필요하면 `src/i18n/ko.js`, `src/i18n/en.js`에 함께 추가합니다.

## 9. GitHub 업로드 방법

```bash
git init
git add .
git commit -m "Initial K-Write Campus MVP"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

`<YOUR_GITHUB_REPOSITORY_URL>`은 실제 GitHub 저장소 주소로 교체하세요.

## 10. Netlify 배포 방법

### 방법 1 — GitHub 연동

1. Netlify에서 New site from Git → 이 저장소 선택
2. Build command: `npm run build`
3. Publish directory: `dist`
4. `netlify.toml`에 SPA redirect(`/* → /index.html`)가 이미 포함되어 있어 새로고침 시 404가 발생하지 않습니다.

### 방법 2 — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## 11. 향후 확장 계획 (Phase 2)

- **AI 첨삭**: 자유 쓰기 답안을 AI에 전달해 문법·어휘·높임말·자연스러움·상황 적절성 피드백 제공
- **회원 기능**: Supabase / Firebase 연동 로그인, 기기 간 학습 기록 동기화, 교사 대시보드
- **언어 확장**: 중국어, 베트남어, 일본어, 몽골어 UI 추가 (`src/i18n/`에 언어 파일만 추가하면 되는 구조)
- **미션 확장**: 30개, 100개 규모로 콘텐츠 확대

## 남아 있는 제한사항

- 자유 쓰기 평가는 실제 한국어 문법 분석이 아닌 규칙 기반(길이, 목표 표현 포함 여부, 문장 종결 어미) 체크입니다.
- 정답 판정은 사전에 정의된 허용 답안 목록과의 비교이며, 문법적으로 옳지만 목록에 없는 창의적인 답변은 오답으로 처리될 수 있습니다.
- PWA(홈 화면 설치) 기능은 MVP 범위에서는 포함하지 않았습니다.
