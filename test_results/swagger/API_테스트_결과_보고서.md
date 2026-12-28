# Swagger UI API 자동 테스트 결과 보고서

- **테스트 일시**: 2026-12-28
- **테스트 대상**: `http://localhost:8000/docs` (업무 말투 변환기 API v0.1.0)
- **테스트 도구**: Playwright MCP (Chromium Headless, 1280×900)
- **실행 환경**: FastAPI + Uvicorn (`--reload`, 포트 `8000`), Upstage `solar-pro4`

---

## 1. 테스트 결과 요약

| 테스트 항목 | 엔드포인트 | 요청 내용 | 응답 코드 | 결과 |
|---|---|---|---|---|
| Swagger UI 접속 | `GET /docs` | 페이지 로드 확인 | `200 OK` | ✅ PASS |
| Health Check | `GET /health` | 파라미터 없음 | `200 OK` | ✅ PASS |
| 말투 변환 | `POST /api/convert` | `{"text": "내일까지 보고서 제출 어려울 것 같음", "target_audience": "boss"}` | `200 OK` | ✅ PASS |

---

## 2. 세부 테스트 내역 및 화면 캡처

### 2-1. Swagger UI 초기 화면 (`GET /docs`)
- `업무 말투 변환기 API` (OAS 3.1) 및 `GET /health`, `POST /api/convert` 엔드포인트와 스키마(`ConvertRequest`, `ConvertResponse`, `HTTPValidationError`, `ValidationError`)가 정상 표시됨을 확인했습니다.

![Swagger UI 초기 화면](./01_swagger_initial-2026-12-28T06-46-02-300Z.png)

---

### 2-2. `GET /health` 테스트
- **Request URL**: `http://localhost:8000/health`
- **Status Code**: `200 OK`
- **Response Body**:
```json
{
  "status": "ok"
}
```
- **Response Headers**: `content-type: application/json`, `server: uvicorn`

![GET /health 테스트 결과](./02_get_health_result-2026-12-28T06-46-23-516Z.png)

---

### 2-3. `POST /api/convert` 테스트
- **Request URL**: `http://localhost:8000/api/convert`
- **Request Body**:
```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "boss"
}
```
- **Status Code**: `200 OK`
- **Response Body**:
```json
{
  "converted_text": "금일 중으로 보고서를 완성하여 내일 기한 내에 제출하고자 하였으나, 예상치 못한 사항으로 인해 작업에 다소 지연이 발생하였습니다.\n\n이에 따라 부득이하게 내일 제출은 어려울 것으로 보이며, 최대한 신속히 마무리하여 제출 가능 시점을 별도로 공유드리도록 하겠습니다.\n\n갑작스러운 일정 변동으로 불편을 드리게 되어 죄송하며, 너른 양해 부탁드리겠습니다.",
  "target_audience": "boss",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```
- **Response Headers**: `access-control-allow-origin: *`, `content-type: application/json`, `server: uvicorn`

![POST /api/convert 테스트 결과](./03_post_convert_result-2026-12-28T06-47-22-767Z.png)

---

## 3. 종합 의견
- Swagger UI(`/docs`)에서 `GET /health` 및 `POST /api/convert` 모두 정상 동작(`200 OK`)하며, CORS 헤더(`access-control-allow-origin: *`) 및 Upstage `solar-pro4` 모델의 말투 변환 응답이 정상적으로 반환됨을 확인했습니다.
