// Color theme and project menu, shared by the front page and the driver pages.
const themeButtons = document.querySelectorAll("[data-theme-option]");
const scheme = matchMedia("(prefers-color-scheme: dark)");

function applyTheme(choice) {
  const dark = choice === "system" ? scheme.matches : choice === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.dataset.themePreference = choice;
  document.querySelector('meta[name="theme-color"]').content = dark ? "#171717" : "#ffffff";
  for (const button of themeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.themeOption === choice));
  }
}

for (const button of themeButtons) {
  button.addEventListener("click", () => {
    const choice = button.dataset.themeOption;
    applyTheme(choice);
    try {
      localStorage.setItem("exokern-theme", choice);
    } catch {
      // The selection still works for this page.
    }
  });
}
scheme.addEventListener("change", () => {
  if (document.documentElement.dataset.themePreference === "system") applyTheme("system");
});
applyTheme(document.documentElement.dataset.themePreference || "system");

const menu = document.querySelector(".menu-toggle");
const projects = document.querySelector("#projects");
function setMenu(open) {
  projects.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => {
  setMenu(!projects.classList.contains("is-open"));
  if (projects.classList.contains("is-open")) projects.querySelector("a").focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projects.classList.contains("is-open")) {
    setMenu(false);
    menu.focus();
  }
});
for (const type of ["click", "focusin"]) {
  document.addEventListener(type, (event) => {
    if (!menu.contains(event.target) && !projects.contains(event.target)) setMenu(false);
  });
}
matchMedia("(min-width: 48rem)").addEventListener("change", () => setMenu(false));
