export function showError(message) {
  const error = document.querySelector(".tokens_error");
  if (!error) return;

  error.textContent = message;
  error.classList.remove("hidden");
}

export function hideError() {
  document.querySelector(".tokens_error")?.classList.add("hidden");
}

export function getInvalidMessage(form) {
  const field = form.querySelector(
    "input:invalid, select:invalid, textarea:invalid",
  );

  if (!field) return "";

  if (field.tagName === "SELECT") {
    return "Välj en samling.";
  }

  if (field.validity.patternMismatch) {
    return "Värdet måste vara en hex-färg, till exempel #B88EFE.";
  }

  const label = form.querySelector(`label[for="${field.id}"]`);
  const name = label ? label.textContent.toLowerCase() : "alla fält";

  return `Fyll i ${name}.`;
}
