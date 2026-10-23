export function showError(message: string): void {
  const error = document.querySelector<HTMLParagraphElement>(".tokens_error");
  if (!error) return;

  error.textContent = message;
  error.classList.remove("hidden");
}

export function hideError(): void {
  document.querySelector(".tokens_error")?.classList.add("hidden");
}
