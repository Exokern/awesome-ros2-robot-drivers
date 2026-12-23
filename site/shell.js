// Color theme, project menu, header and motion. The same file runs on both project sites.
import { startSignet } from "./signet.js?v=4";

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const themeButtons = document.querySelectorAll("[data-theme-option]");
const scheme = matchMedia("(prefers-color-scheme: dark)");

function applyTheme(choice) {
  const dark = choice === "system" ? scheme.matches : choice === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  root.dataset.themePreference = choice;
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
  if (root.dataset.themePreference === "system") applyTheme("system");
});
applyTheme(root.dataset.themePreference || "system");

const menu = document.querySelector(".menu-toggle");
const projects = document.querySelector("#projects");
const menuIsOpen = () => projects.classList.contains("is-open");
function setMenu(open) {
  projects.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => {
  setMenu(!menuIsOpen());
  if (menuIsOpen()) projects.querySelector("a").focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuIsOpen()) {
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

// The header leaves while the visitor scrolls down and comes back when they scroll up or reach the end.
const header = document.querySelector(".topbar");
const footer = document.querySelector("footer");
const pageEnd = () => Math.max(0, root.scrollHeight - innerHeight);
// Rubber band scrolling at the edges is not a change of direction.
const position = () => Math.min(Math.max(0, scrollY), pageEnd());
let turn = position();
let endTimer = 0;
function moveHeader() {
  clearTimeout(endTimer);
  const y = position();
  const hidden = header.classList.contains("is-hidden");
  if (y <= header.offsetHeight) {
    header.classList.remove("is-hidden");
    turn = y;
    return;
  }
  if (pageEnd() - y <= 1) endTimer = setTimeout(showHeaderAtEnd, 320);
  // Measured from the last turning point, so slow scrolling counts too.
  turn = hidden ? Math.max(turn, y) : Math.min(turn, y);
  if (menuIsOpen()) turn = y;
  if (Math.abs(y - turn) <= 4) return;
  header.classList.toggle("is-hidden", !hidden);
  turn = y;
}
function showHeaderAtEnd() {
  if (footer.getBoundingClientRect().top < header.offsetHeight) return;
  header.classList.remove("is-hidden");
  turn = position();
}
addEventListener("scroll", moveHeader, { passive: true });
addEventListener("resize", moveHeader);

// Runs once for each element, as soon as the given share of it can be seen.
function onceVisible(selector, share, action) {
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < share) continue;
      watcher.unobserve(entry.target);
      action(entry.target);
    }
  }, { threshold: share });
  for (const element of document.querySelectorAll(selector)) watcher.observe(element);
}

// Content below the first screen fades in once. It is only hidden here, never in the page itself,
// so it cannot stay hidden when this script does not run.
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  for (const element of document.querySelectorAll("[data-reveal]")) {
    if (element.getBoundingClientRect().top > innerHeight) element.classList.add("is-waiting");
  }
  onceVisible(".is-waiting", 0.1, (element) => element.classList.remove("is-waiting"));
  onceVisible("[data-run]", 0.65, (element) => element.classList.add("is-running"));
}
startSignet(document.querySelector(".signet"));
