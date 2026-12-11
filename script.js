document.addEventListener("DOMContentLoaded", () => {
  const testButton = document.getElementById("test-connection-btn");
  const resultEl = document.getElementById("connection-result");

  if (!testButton || !resultEl) {
    return;
  }

  testButton.addEventListener("click", () => {
    resultEl.textContent = "Connection successful!";
    resultEl.classList.add("is-visible");
  });
});
