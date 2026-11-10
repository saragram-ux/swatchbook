export function initThemeToggle() {
  const toggle = document.querySelector(".navbar_theme-toggle");

  if (!toggle) return;

  const root = document.documentElement;

  const active = toggle.querySelector(`input[value="${root.dataset.theme}"]`);

  if (active) active.checked = true;

  toggle.addEventListener("change", (event) => {
    const input = event.target;
    root.dataset.theme = input.value;
    try {
      localStorage.setItem("swatchbook-theme", input.value);
    } catch {
      // privat läge: temat byts ändå, men sparas inte
    }
  });
}
