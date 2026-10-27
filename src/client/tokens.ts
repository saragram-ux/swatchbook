import type { Token } from "../shared/types.js";

let loadedTokens: Token[] = [];

export async function loadTokens(): Promise<void> {
  const list = document.querySelector<HTMLTableSectionElement>(".tokens_list");
  const template = document.querySelector<HTMLTemplateElement>("#token-row");

  if (!list || !template) return;

  const response = await fetch("/api/tokens");

  if (!response.ok) {
    throw new Error(`Kunde inte hämta tokens: ${response.status}`);
  }

  const tokens: Token[] = await response.json();

  loadedTokens = tokens;

  list.replaceChildren();

  tokens.forEach((token) => {
    const row = template.content.firstElementChild!.cloneNode(
      true,
    ) as HTMLTableRowElement;

    row.querySelector(".tokens_name")!.textContent = token.name;
    row.querySelector(".tokens_key")!.textContent = token.key;
    row.querySelector(".tokens_value")!.textContent = token.value;

    row.style.setProperty("--swatch", token.value);
    row.dataset.ink = token.text_color;

    const deleteButton =
      row.querySelector<HTMLButtonElement>(".tokens_delete")!;
    deleteButton.dataset.id = String(token.id);
    deleteButton.setAttribute("aria-label", `Ta bort ${token.name}`);

    const editButton = row.querySelector<HTMLButtonElement>(".tokens_edit")!;
    editButton.dataset.id = String(token.id);
    editButton.setAttribute("aria-label", `Redigera ${token.name}`);

    list.append(row);
  });

  const count = document.querySelector(".tokens_count");
  if (count) count.textContent = `${tokens.length} tokens`;
}

export function getToken(id: number): Token | undefined {
  return loadedTokens.find((token) => token.id === id);
}
