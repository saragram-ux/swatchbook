import { renderTokens } from "./tokens.js";

export function initTokenSearch() {
  const search = document.querySelector("#token-search");

  if (!search) return;

  search.addEventListener("input", renderTokens);
}
