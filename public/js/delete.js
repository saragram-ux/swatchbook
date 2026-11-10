import { loadTokens } from "./tokens.js";
import { showError, hideError } from "./errors.js";

export function initTokenDelete() {
  const list = document.querySelector(".tokens_list");
  if (!list) return;

  list.addEventListener("click", async (event) => {
    const button = event.target.closest(".tokens_delete");
    if (!button) return;

    hideError();

    try {
      const response = await fetch(`/api/tokens/${button.dataset.id}`, {
        method: "DELETE",
      });

      if (response.status !== 204) {
        showError("Kunde inte ta bort token. Den kan redan vara borttagen.");
        return;
      }

      await loadTokens();
    } catch {
      showError("Kunde inte nå servern. Kontrollera att den är igång.");
    }
  });
}
