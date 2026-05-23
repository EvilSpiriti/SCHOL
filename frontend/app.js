const statusEl = document.getElementById("status");

async function checkBackend() {
  try {
    const response = await fetch("http://localhost:8000/health");
    if (!response.ok) {
      throw new Error("Backend is unavailable");
    }

    const data = await response.json();
    statusEl.textContent = `Backend доступен: ${data.status}`;
  } catch (_error) {
    statusEl.textContent = "Backend пока недоступен. Запустите сервис backend.";
  }
}

checkBackend();
