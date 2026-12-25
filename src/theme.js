const THEME_EVENT = "themechange";

export function isDarkTheme() {
  return document.documentElement.classList.contains("dark");
}

export function setTheme(useDark) {
  document.documentElement.classList.toggle("dark", useDark);
  localStorage.setItem("theme", useDark ? "dark" : "light");
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function onThemeChange(listener) {
  window.addEventListener(THEME_EVENT, listener);
  return () => window.removeEventListener(THEME_EVENT, listener);
}
