export function showError(message) {
  const error = document.querySelector(".tokens_error");
  if (!error) return;

  error.textContent = message;
  error.classList.remove("hidden");
}

export function hideError() {
  document.querySelector(".tokens_error")?.classList.add("hidden");
}
