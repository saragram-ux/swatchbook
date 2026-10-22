export function initThemeToggle(): void {
  const toggle = document.querySelector<HTMLFieldSetElement>(
    ".navbar_theme-toggle",
  );

  if (!toggle) return;

  const root = document.documentElement;

  const active = toggle.querySelector<HTMLInputElement>(
    `input[value="${root.dataset.theme}"]`,
  );

  if (active) active.checked = true;

  toggle.addEventListener("change", (event) => {
    const input = event.target as HTMLInputElement;
    root.dataset.theme = input.value;
    try {
      localStorage.setItem("swatchbook-theme", input.value);
    } catch {
      // privat läge: temat byts ändå, men sparas inte
    }
  });
}
