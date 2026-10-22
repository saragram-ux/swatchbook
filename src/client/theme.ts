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
}
