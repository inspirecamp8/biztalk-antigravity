# STEP 1. 환경 준비 계획 (Plan)

- **작성일**: 2026-12-28
- **대상 단계**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 1. 환경 준비`
- **규칙 기준**: [AGENTS.md](../AGENTS.md)

---

## 1. 현재 환경 사전 점검 결과

| 항목 | 현재 상태 | 비고 |
|---|---|---|
| GitHub 레포지토리 | 연결 완료 (`origin`) | `https://github.com/inspirecamp8/biztalk-antigravity.git` |
| Python 버전 | `Python 3.12.10` | 요구사항(`3.11+`) 충족 |
| `.env` 파일 | 루트에 존재 | 보안 규칙상 내용 조회·출력·수정 제외 (`UPSTAGE_API_KEY` 사전 설정 가정) |
| `.gitignore` | `.env`만 등록됨 | `.venv/`, `__pycache__/` 등 추가 필요 |
| 디렉토리 및 `.venv` | 미생성 | `backend/`, `frontend/`, `.venv/` 생성 필요 |

---

## 2. 세부 실행 계획

### 2-1. 디렉토리 구조 생성
PRD 기준 목표 구조에 맞춰 폴더 및 Python 패키지 초기화 파일(`__init__.py`)을 생성합니다.
```text
biztalk_antigravity/
├── backend/
│   ├── __init__.py
│   ├── routers/__init__.py
│   ├── services/__init__.py
│   ├── prompts/__init__.py
│   ├── models/__init__.py
│   └── requirements.txt
└── frontend/
    ├── css/
    └── js/
```

### 2-2. `.gitignore` 업데이트
민감 정보 및 불필요한 빌드/캐시 파일이 Git에 추적되지 않도록 아래 항목을 반영합니다.
- `.env`
- `.venv/`
- `__pycache__/`
- `*.pyc`
- `.DS_Store`
- `node_modules/`

### 2-3. `backend/requirements.txt` 작성
Context7 및 PyPI 최신 버전 확인 결과를 바탕으로 의존성을 명시합니다.
- `fastapi>=0.169.1`
- `uvicorn>=0.58.0`
- `langchain>=1.7.0`
- `langchain-upstage>=0.7.7`
- `python-dotenv>=1.2.4`
- `pydantic>=2.14.4`

> 참고: 실제 `.venv` 설치 시 의존성 충돌이 없는 최신 호환 버전을 확인한 뒤 필요 시 버전을 고정합니다.

### 2-4. 가상환경(`.venv`) 생성 및 패키지 설치
- 프로젝트 루트에 `.venv` 가상환경 생성 (`python -m venv .venv`)
- `.venv` 내 `pip`로 `backend/requirements.txt` 패키지 설치 (외부 네트워크 요청 포함, 사용자 사전 승인 후 실행)

### 2-5. 문서 최신화
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `8. 단계별 구현 순서`의 `STEP 1. 환경 준비` 완료 체크(`[x]`)
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `2. 완료 체크리스트` 중 환경 준비 관련 항목(`.env` 및 `.gitignore` 등록 등) 반영
- 필요 시 [AGENTS.md](../AGENTS.md)의 프로젝트 현재 구조 및 패키지 버전 정보 최신화

---

## 3. 완료 검증 기준 (Verification)

1. `backend/`, `frontend/` 하위 디렉토리 생성 확인
2. `git status`로 `.env` 및 `.venv/`가 Git 추적 대상에서 제외되는지 확인
3. `.venv\Scripts\python.exe -c "import fastapi, uvicorn, langchain, langchain_upstage, dotenv, pydantic; print('OK')"` 실행 성공 확인

---

## 4. 사전 확인 요청

위 계획대로 **디렉토리 생성, `.gitignore` 및 `backend/requirements.txt` 작성, `.venv` 가상환경 생성 및 패키지 설치**를 진행하려면 승인이 필요합니다.
