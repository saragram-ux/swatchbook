import { loadTokens } from "./tokens.js";

export function initTokenForm(): void {
  const form = document.querySelector<HTMLFormElement>(".tokens_form");
  const error = document.querySelector<HTMLParagraphElement>(".tokens_error");

  if (!form || !error) return;

  function showError(message: string): void {
    error!.textContent = message;
    error!.classList.remove("hidden");
  }

  function hideError(): void {
    error!.classList.add("hidden");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideError();

    if (!form.checkValidity()) {
      showError(
        "Fyll i alla fält. Värdet måste vara en hex-färg, till exempel #B88EFE.",
      );
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const body = await response.json();
        showError(body.error ?? "Kunde inte spara token.");
        return;
      }

      form.reset();
      await loadTokens();
    } catch {
      showError("Kunde inte nå servern. Kontrollera att den är igång.");
    }
  });
}
