const isSeparateLocalPort =
  window.location.protocol === "file:" ||
  ((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") &&
    window.location.port !== "8000");

const API_BASE = isSeparateLocalPort ? "http://localhost:8000" : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingIndicator = document.getElementById("loadingIndicator");
const errorBanner = document.getElementById("errorBanner");

let copyResetTimer = null;

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.hidden = false;
}

function clearError() {
  errorBanner.textContent = "";
  errorBanner.hidden = true;
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
  loadingIndicator.hidden = !isLoading;
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    clearError();
  });
});

async function convertTone() {
  const text = inputText.value.trim();
  const activeButton = document.querySelector(".target-btn.active");
  const targetAudience = activeButton?.dataset.target;

  if (!text) {
    showError("변환할 내용을 입력해 주세요.");
    inputText.focus();
    return;
  }

  if (!targetAudience) {
    showError("받는 사람을 선택해 주세요.");
    return;
  }

  clearError();
  setLoading(true);

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        target_audience: targetAudience,
      }),
    });

    if (!response.ok) {
      let detail = "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
      try {
        const errorData = await response.json();
        if (typeof errorData.detail === "string") {
          detail = errorData.detail;
        }
      } catch {
        // JSON 파싱 실패 시 기본 안내 문구 유지
      }
      throw new Error(detail);
    }

    const data = await response.json();
    outputText.value = data.converted_text ?? "";
  } catch (error) {
    showError(error.message || "서버와 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const result = outputText.value.trim();
  if (!result) {
    showError("먼저 말투를 변환해 주세요.");
    return;
  }

  clearError();

  try {
    await navigator.clipboard.writeText(result);
  } catch {
    outputText.select();
    document.execCommand("copy");
  }

  copyBtn.textContent = "복사됨";
  if (copyResetTimer) {
    clearTimeout(copyResetTimer);
  }
  copyResetTimer = setTimeout(() => {
    copyBtn.textContent = "복사하기";
  }, 1800);
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
