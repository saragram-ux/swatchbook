let loadedTokens = [];

export async function loadTokens() {
  const response = await fetch("/api/tokens");

  if (!response.ok) {
    throw new Error(`Kunde inte hämta tokens: ${response.status}`);
  }

  loadedTokens = await response.json();
  renderTokens();
}

export function renderTokens() {
  const list = document.querySelector(".tokens_list");
  const template = document.querySelector("#token-row");

  if (!list || !template) return;

  const search = document.querySelector("#token-search");
  const query = search ? search.value.trim().toLowerCase() : "";

  const visible = loadedTokens.filter(
    (token) =>
      token.name.toLowerCase().includes(query) ||
      token.key.toLowerCase().includes(query),
  );

  list.replaceChildren();

  visible.forEach((token) => {
    const row = template.content.firstElementChild.cloneNode(true);

    row.querySelector(".tokens_name").textContent = token.name;
    row.querySelector(".tokens_key").textContent = token.key;
    row.querySelector(".tokens_value").textContent = token.value;
    row.querySelector(".tokens_collection").textContent =
      token.collection ?? "";

    row.style.setProperty("--swatch", token.value);
    row.dataset.ink = token.text_color;
    row.dataset.id = String(token.id);

    const deleteButton = row.querySelector(".tokens_delete");
    deleteButton.dataset.id = String(token.id);
    deleteButton.setAttribute("aria-label", `Ta bort ${token.name}`);

    const editButton = row.querySelector(".tokens_edit");
    editButton.dataset.id = String(token.id);
    editButton.setAttribute("aria-label", `Redigera ${token.name}`);

    list.append(row);
  });

  const count = document.querySelector(".tokens_count");
  if (count) {
    count.textContent = query
      ? `${visible.length} av ${loadedTokens.length} tokens`
      : `${loadedTokens.length} tokens`;
  }
}

export function getToken(id) {
  return loadedTokens.find((token) => token.id === id);
}
