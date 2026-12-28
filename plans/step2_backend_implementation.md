# STEP 2. 백엔드 구현 계획 (Plan)

- **작성일**: 2026-12-28
- **대상 단계**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 2. 백엔드 구현`
- **규칙 기준**: [AGENTS.md](../AGENTS.md)

---

## 1. 사전 조사 결과 (Context7 기준)

1. **Upstage `solar-pro4` & `langchain-upstage` (`0.7.7`)**
   - Upstage 공식 문서 기준 정확한 모델 ID는 소문자 **`"solar-pro4"`** 입니다. (PRD 본문의 `solar-Pro4` 표기 대신 `"solar-pro4"` 사용)
   - `ChatUpstage(model="solar-pro4")`는 환경 변수 `UPSTAGE_API_KEY`를 자동으로 읽습니다.
   - `SystemMessage`, `HumanMessage` 리스트를 `chat.invoke([...])`로 전달하고 `response.content`로 변환 결과를 추출합니다.
2. **FastAPI (`0.169.1`) 정적 페이지 라우팅**
   - `StaticFiles(directory=FRONTEND_DIR, html=True)`를 API 라우트(`/health`, `/api/...`, `/docs`) 등록 이후 앱 루트(`/`)에 마운트하면 `index.html` 및 `css/`, `js/` 정적 자산을 모두 서빙할 수 있습니다.

---

## 2. 세부 구현 계획

### 2-1. `backend/models/schemas.py` — Pydantic 요청/응답 스키마
- `TargetAudience = Literal["boss", "colleague", "client", "team"]`
- `ConvertRequest`:
  - `text: str` (공백 제외 1자 이상 검증, 미충족 시 `422` 반환)
  - `target_audience: TargetAudience` (`boss` / `colleague` / `client` / `team` 외 값 입력 시 `422` 반환)
- `ConvertResponse`:
  - `converted_text: str`
  - `target_audience: TargetAudience`
  - `original_text: str`

### 2-2. `backend/prompts/templates.py` — 수신 대상별 시스템 프롬프트
- PRD 5장 기준 4종(`boss`, `colleague`, `client`, `team`) 시스템 프롬프트 정의
- 변환 결과만 깔끔하게 출력하도록 지시(불필요한 부연 설명 최소화)

### 2-3. `backend/services/tone_converter.py` — LangChain + `solar-pro4` 연동
- `python-dotenv`의 `load_dotenv()`로 `.env` 로드 (`UPSTAGE_API_KEY` 사용, 코드 내 키 하드코딩 금지)
- `ChatUpstage(model="solar-pro4")`로 `SystemMessage` + `HumanMessage` 호출
- 변환된 문자열(`str`) 반환

### 2-4. `backend/routers/convert.py` — API 라우터 (`POST /api/convert`)
- `APIRouter()` 생성
- `@router.post("/convert", response_model=ConvertResponse)` 구현
- `convert_tone(request.text, request.target_audience)` 호출
- LLM 호출 실패 등 서버 오류 시 `HTTPException(status_code=500, detail="LLM API 호출 중 오류가 발생했습니다.")` 반환

### 2-5. `backend/main.py` — FastAPI 앱, CORS, Health Check, 정적 페이지 라우팅
- `FastAPI(title="업무 말투 변환기 API")` 생성
- `CORSMiddleware` 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
- `GET /health` → `{"status": "ok"}`
- `app.include_router(convert.router, prefix="/api")`
- `frontend/` 디렉토리 `StaticFiles(..., html=True)` 마운트 (API/Swagger 라우트 이후 마지막에 등록)
- `backend/` 디렉토리에서 `uvicorn main:app --reload --port 8000` 또는 프로젝트 루트에서 `uvicorn backend.main:app` 모두 동작하도록 import 경로 처리

### 2-6. 문서 최신화
- 구현 및 검증 완료 후 [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `2. 완료 체크리스트` (백엔드 항목) 및 `8. 단계별 구현 순서 > STEP 2. 백엔드 구현` 체크(`[x]`)

---

## 3. 완료 검증 기준 (Verification)

1. 로컬 서버 기동 확인 (`uvicorn main:app --port 8000` in `backend/`)
2. `GET /health` → `200 OK`, `{"status": "ok"}` 확인
3. `GET /docs` → `200 OK` (Swagger UI 접근 확인)
4. `POST /api/convert` 유효 요청 테스트 → `200 OK` 및 `converted_text`, `target_audience`, `original_text` 반환 확인
5. `POST /api/convert` 잘못된 요청(빈 `text`, 잘못된 `target_audience`) → `422` 반환 확인
6. 서버 기동 중 에러 로그 없음 확인

---

## 4. 사전 확인 요청

위 계획대로 **STEP 2 백엔드 파일 5개 구현 및 서버/API 동작 검증**을 진행할까요?
