let loadedTokens = [];

export async function loadTokens() {
  const list = document.querySelector(".tokens_list");
  const template = document.querySelector("#token-row");

  if (!list || !template) return;

  const response = await fetch("/api/tokens");

  if (!response.ok) {
    throw new Error(`Kunde inte hämta tokens: ${response.status}`);
  }

  const tokens = await response.json();

  loadedTokens = tokens;

  list.replaceChildren();

  tokens.forEach((token) => {
    const row = template.content.firstElementChild.cloneNode(true);

    row.querySelector(".tokens_name").textContent = token.name;
    row.querySelector(".tokens_key").textContent = token.key;
    row.querySelector(".tokens_value").textContent = token.value;
    row.querySelector(".tokens_collection").textContent =
      token.collection ?? "";

    row.style.setProperty("--swatch", token.value);
    row.dataset.ink = token.text_color;

    const deleteButton = row.querySelector(".tokens_delete");
    deleteButton.dataset.id = String(token.id);
    deleteButton.setAttribute("aria-label", `Ta bort ${token.name}`);

    const editButton = row.querySelector(".tokens_edit");
    editButton.dataset.id = String(token.id);
    editButton.setAttribute("aria-label", `Redigera ${token.name}`);

    list.append(row);
  });

  const count = document.querySelector(".tokens_count");
  if (count) count.textContent = `${tokens.length} tokens`;
}

export function getToken(id) {
  return loadedTokens.find((token) => token.id === id);
}
