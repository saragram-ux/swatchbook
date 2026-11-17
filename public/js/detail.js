import { getToken } from "./tokens.js";

export function initTokenDetail() {
  const list = document.querySelector(".tokens_list");
  const dialog = document.querySelector(".detail-dialog");

  if (!list || !dialog) return;

  list.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;

    const row = event.target.closest(".tokens_item");
    if (!row) return;

    const token = getToken(Number(row.dataset.id));
    if (!token) return;

    dialog.style.setProperty("--swatch", token.value);
    dialog.querySelector(".detail-dialog_name").textContent = token.name;
    dialog.querySelector(".detail-dialog_key").textContent = token.key;
    dialog.querySelector(".detail-dialog_value").textContent = token.value;
    dialog.querySelector(".detail-dialog_collection").textContent =
      token.collection ?? "";
    dialog.querySelector(".detail-dialog_ink").textContent =
      token.text_color === "white" ? "Vit" : "Svart";
    dialog.querySelector(".detail-dialog_description").textContent =
      token.description;

    dialog.showModal();
  });
}
