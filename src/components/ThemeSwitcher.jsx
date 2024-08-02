import { useState, useEffect } from "react";

const ThemeSwitcher = () => {
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="relative flex items-center cursor-pointer">
      <button
        onClick={toggleTheme}
        className="relative flex items-center px-3 py-2 rounded-full bg-gray-300"
      >
        <span
          className={`absolute transition-transform ${
            isDarkMode ? "translate-x-0" : "translate-x-9"
          } bg-gray-950 text-white rounded-full w-6 h-6 flex items-center justify-center p-4 font-semibold`}
        >
          {isDarkMode ? "🌙" : "☀️"}
        </span>
        <span className="flex gap-6">
          <span className="text-lg">🌙</span>
          <span className="text-lg">☀️</span>
        </span>
      </button>
    </div>
  );
};

export default ThemeSwitcher;
