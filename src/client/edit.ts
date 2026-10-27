import { getToken, loadTokens } from "./tokens.js";

export function initTokenEdit(): void {
  const list = document.querySelector<HTMLTableSectionElement>(".tokens_list");
  const dialog = document.querySelector<HTMLDialogElement>(".edit-dialog");
  const form = document.querySelector<HTMLFormElement>(".edit-dialog_form");

  if (!list || !dialog || !form) return;

  const cancel = dialog.querySelector<HTMLButtonElement>(".edit-dialog_cancel");
  const error =
    dialog.querySelector<HTMLParagraphElement>(".edit-dialog_error");

  if (!cancel || !error) return;

  const showDialogError = (message: string): void => {
    error.textContent = message;
    error.classList.remove("hidden");
  };

  list.addEventListener("click", (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
      ".tokens_edit",
    );
    if (!button) return;

    const token = getToken(Number(button.dataset.id));

    if (!token) return;

    form.querySelector<HTMLInputElement>('[name="name"]')!.value = token.name;
    form.querySelector<HTMLInputElement>('[name="value"]')!.value = token.value;
    form.querySelector<HTMLInputElement>('[name="key"]')!.value = token.key;
    form.querySelector<HTMLTextAreaElement>('[name="description"]')!.value =
      token.description;

    form.querySelector<HTMLInputElement>(
      `[name="text_color"][value="${token.text_color}"]`,
    )!.checked = true;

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
      showDialogError(
        "Fyll i alla fält. Värdet måste vara en hex-färg, till exempel #B88EFE.",
      );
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
