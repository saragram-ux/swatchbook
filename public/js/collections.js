export async function loadCollections() {
  const select = document.querySelector("#token-collection");

  if (!select) return;

  const response = await fetch("/api/collections");

  if (!response.ok) {
    throw new Error(`Kunde inte hämta samlingar: ${response.status}`);
  }

  const collections = await response.json();

  collections.forEach((collection) => {
    const option = document.createElement("option");
    option.value = String(collection.id);
    option.textContent = collection.name;
    select.append(option);
  });
}
