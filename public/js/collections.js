export async function loadCollections() {
  const selects = document.querySelectorAll('select[name="collection_id"]');

  if (selects.length === 0) return;

  const response = await fetch("/api/collections");

  if (!response.ok) {
    throw new Error(`Kunde inte hämta samlingar: ${response.status}`);
  }

  const collections = await response.json();

  selects.forEach((select) => {
    collections.forEach((collection) => {
      const option = document.createElement("option");
      option.value = String(collection.id);
      option.textContent = collection.name;
      select.append(option);
    });
  });
}
