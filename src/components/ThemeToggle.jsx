import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { isDarkTheme, onThemeChange, setTheme } from "../theme";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(isDarkTheme);
  const { t } = useTranslation("navbar");
  const label = t(isDark ? "useLightTheme" : "useDarkTheme");

  useEffect(() => onThemeChange(() => setIsDark(isDarkTheme())), []);

  return (
    <button className="quiet-button" type="button" aria-label={label} title={label} onClick={() => setTheme(!isDark)}>
      {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}
