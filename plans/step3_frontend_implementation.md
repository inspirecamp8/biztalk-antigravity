# STEP 3. 프론트엔드 구현 계획 (Plan)

- **작성일**: 2026-12-28
- **대상 단계**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 3. 프론트엔드 구현`
- **규칙 기준**: [AGENTS.md](../AGENTS.md) (`frontend-design`, `karpathy-guidelines` 적용)

---

## 1. 디자인 계획 (`frontend-design` 2단계 프로세스 반영)

### 1-1. 주제 및 사용자
- **주제**: 한국어 비즈니스 커뮤니케이션 말투 변환기
- **핵심 흐름**: 원문 입력 → 수신 대상 선택(4종) → `[변환하기]` → 결과 확인 및 `[복사하기]`

### 1-2. 디자인 토큰
- **Color (5 Hex)**:
  - 배경(Canvas): `#F7F8FA`
  - 패널(Surface): `#FFFFFF`
  - 기본 텍스트(Ink): `#111827` / 보조 텍스트: `#4B5563`
  - 포인트(Accent): `#1D4ED8` (활성 대상 버튼, 변환 CTA, 포커스 링)
  - 테두리(Border): `#E5E7EB`
- **Typography**:
  - 한국어 본문 가독성을 위해 `'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif` 단일 패밀리 사용 (굵기 `400`/`500`/`600`/`700`으로 위계 구분)
- **Layout**:
  - 좌측 정렬 기반, 최대 너비 `960px` 중앙 배치
  - 상단: 서비스 제목 및 간결한 한 줄 안내 + 수신 대상 4종 단일 선택 바
  - 중단: 데스크톱 2열 비교 에디터(좌: 원문 입력 / 우: 변환 결과), 모바일(768px 이하) 1열 상하 스택
  ```text
  [ 업무 말투 변환기 ]
  받는 사람: [상사/임원] [타팀 동료] [고객/외부] [팀 내 동료]
  ┌─────────────────────────┐  ┌─────────────────────────┐
  │ 원문 입력               │  │ 변환 결과               │
  │ (textarea)              │  │ (readonly textarea)     │
  │            [ 변환하기 ] │  │            [ 복사하기 ] │
  └─────────────────────────┘  └─────────────────────────┘
  ```
- **Principles**:
  - 불필요한 장식, ALL-CAPS 영문 라벨, 과도한 애니메이션을 배제하고 실용적인 문서 작성 도구 톤 유지
  - 키보드 포커스 가시성(`:focus-visible`), `prefers-reduced-motion` 존중, 명확한 로딩/에러/복사 피드백 제공

---

## 2. 세부 구현 계획

### 2-1. `frontend/index.html`
- 시맨틱 HTML5 구조 (`<header>`, `<main>`, `<section>`)
- 수신 대상 4종 버튼 (`data-target="boss" | "colleague" | "client" | "team"`, `aria-pressed` 상태 반영)
- 원문 입력 `<textarea id="inputText">` 및 `[변환하기]` 버튼
- 변환 결과 `<textarea id="outputText" readonly>` 및 `[복사하기]` 버튼
- 로딩 상태 안내 및 인라인 오류 메시지 영역

### 2-2. `frontend/css/style.css`
- CSS 변수 기반 토큰 정의 및 반응형 그리드 레이아웃
- 선택된 수신 대상 버튼(`.target-btn.active`)의 명확한 활성 스타일(`#1D4ED8`)
- 로딩 스피너/비활성화 상태, 접근성 포커스 스타일

### 2-3. `frontend/js/app.js`
- `API_BASE` 설정: FastAPI 정적 서빙(`http://localhost:8000`) 및 Vercel 배포 시 동일 오리진(`""`) 사용, 타 포트 로컬 테스트 시 `http://localhost:8000` 폴백
- 수신 대상 4종 단일 선택 토글 (`active` 클래스 및 `aria-pressed` 갱신)
- `[변환하기]` 클릭 시 입력값/대상 검증 → 로딩 상태 표시 → `POST /api/convert` 호출 → 결과 출력 또는 인라인 에러 안내
- `[복사하기]` 클릭 시 `navigator.clipboard.writeText()` 실행 및 `"복사됨"` 상태 피드백

### 2-4. 문서 최신화
- 구현 및 검증 완료 후 [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `2. 완료 체크리스트` (프론트엔드 항목) 및 `8. 단계별 구현 순서 > STEP 3. 프론트엔드 구현` 체크(`[x]`)

---

## 3. 완료 검증 기준 (Verification)

1. `http://localhost:8000/` 접속 시 `index.html` 정상 렌더링 확인
2. 수신 대상 4종 버튼 클릭 시 단일 선택 토글 동작 확인
3. 원문 입력 후 `[변환하기]` 클릭 → 로딩 표시 → 변환 결과 출력 확인 (`POST /api/convert` `200 OK`)
4. `[복사하기]` 클릭 시 클립보드 복사 및 버튼 피드백 확인
5. 모바일/데스크톱 뷰포트에서 레이아웃 깨짐 및 콘솔/네트워크 에러 없음 확인 (Playwright MCP)

---

## 4. 사전 확인 요청

위 계획대로 **STEP 3 프론트엔드 파일 3개(`index.html`, `style.css`, `app.js`) 구현 및 브라우저 검증**을 진행할까요?
