import { initThemeToggle } from "./theme.js";

async function checkHealth() {
  const response = await fetch("/api/health");

  if (!response.ok) {
    throw new Error(`Servern svarade ${response.status}`);
  }

  const data = await response.json();
  console.log("Serverns hälsotillstånd:", data);
}

checkHealth();
initThemeToggle();
