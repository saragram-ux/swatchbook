import { getToken, loadTokens } from "./tokens.js";
import { getInvalidMessage } from "./errors.js";

export function initTokenEdit() {
  const list = document.querySelector(".tokens_list");
  const dialog = document.querySelector(".edit-dialog");
  const form = document.querySelector(".edit-dialog_form");

  if (!list || !dialog || !form) return;

  const cancel = dialog.querySelector(".edit-dialog_cancel");
  const error = dialog.querySelector(".edit-dialog_error");

  if (!cancel || !error) return;

  const showDialogError = (message) => {
    error.textContent = message;
    error.classList.remove("hidden");
  };

  list.addEventListener("click", (event) => {
    const button = event.target.closest(".tokens_edit");
    if (!button) return;

    const token = getToken(Number(button.dataset.id));

    if (!token) return;

    form.querySelector('[name="name"]').value = token.name;
    form.querySelector('[name="value"]').value = token.value;
    form.querySelector('[name="key"]').value = token.key;
    form.querySelector('[name="description"]').value = token.description;
    form.querySelector('[name="collection_id"]').value = String(
      token.collection_id ?? "",
    );

    form.querySelector(
      `[name="text_color"][value="${token.text_color}"]`,
    ).checked = true;

    dialog.dataset.id = String(token.id);
    error.classList.add("hidden");
    dialog.showModal();
  });

  cancel.addEventListener("click", () => {
    dialog.close();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.classList.add("hidden");

    if (!form.checkValidity()) {
      showDialogError(getInvalidMessage(form));
      form.querySelector(":invalid")?.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch(`/api/tokens/${dialog.dataset.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const body = await response.json();
        showDialogError(body.error ?? "Kunde inte spara ändringarna.");
        return;
      }

      dialog.close();
      await loadTokens();
    } catch {
      showDialogError("Kunde inte nå servern. Kontrollera att den är igång.");
    }
  });
}
