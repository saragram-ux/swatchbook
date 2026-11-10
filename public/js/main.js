import { initThemeToggle } from "./theme.js";
import { loadTokens } from "./tokens.js";
import { initTokenForm } from "./form.js";
import { initTokenDelete } from "./delete.js";
import { initTokenEdit } from "./edit.js";
import { showError } from "./errors.js";

initThemeToggle();
loadTokens().catch(() =>
  showError(
    "Kunde inte hämta tokens. Kontrollera att servern är igång och ladda om sidan.",
  ),
);
initTokenForm();
initTokenDelete();
initTokenEdit();
