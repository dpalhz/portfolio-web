import sunIcon from "../assets/sun.svg"; // Sun SVG icon
import moonIcon from "../assets/moon.svg"; // Moon SVG icon
import { useState, useEffect } from "react";

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check local storage for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    const shouldUseDark = !savedTheme || savedTheme === "dark";

    setIsDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);

    if (!savedTheme) {
      localStorage.setItem("theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? "light" : "dark";
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark", !isDarkMode);
    localStorage.setItem("theme", newTheme); // Persist the theme in localStorage
  };

  return (
    <div
      className="fixed bottom-10 left-10 cursor-pointer z-50 flex items-center justify-center"
      onClick={toggleTheme}
    >
      <div
        className={`relative w-12 h-6 rounded-full transition-all duration-500 bg-gray-300 dark:bg-gray-700 p-1`}
      >
        <div
          className={`absolute w-4 h-4 rounded-full bg-white dark:bg-black transition-transform duration-500 transform ${
            isDarkMode ? "translate-x-6" : "translate-x-0"
          }`}
        />
        <img
          src={isDarkMode ? moonIcon : sunIcon}
          alt="theme-icon"
          className={`absolute w-5 h-5 top-0 bottom-0 m-auto transition-opacity duration-500 ${
            isDarkMode ? "opacity-100 left-1" : "opacity-100 right-1"
          }`}
        />
      </div>
    </div>
  );
};

export default ThemeToggle;
