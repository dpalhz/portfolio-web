import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const { t } = useTranslation("navbar");
  const label = t(isDark ? "useLightTheme" : "useDarkTheme");

  function toggleTheme() {
    const useDark = !isDark;
    document.documentElement.classList.toggle("dark", useDark);
    localStorage.setItem("theme", useDark ? "dark" : "light");
    setIsDark(useDark);
  }

  return (
    <button className="quiet-button" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}
