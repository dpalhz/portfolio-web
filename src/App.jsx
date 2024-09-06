import { useState, useEffect } from "react";
import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import iconArrow from "./assets/arrow.png"; // Ikon arrow ke bawah
import sunIcon from "./assets/sun.svg"; // Sun SVG icon
import moonIcon from "./assets/moon.svg"; // Moon SVG icon

const ProfileSection = lazy(() => import("./components/ProfileSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check local storage for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark");
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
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

function App() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Scroll Up Button */}
        <div
          className="fixed bottom-16 right-10 cursor-pointer transition-transform duration-300 hover:scale-110 transform rotate-180 z-50"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src={iconArrow} alt="up" className="w-6 h-6" />
        </div>
        {/* Scroll Down Button */}
        <div
          className="fixed bottom-10 right-10 cursor-pointer transition-transform duration-300 hover:scale-110"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            })
          }
        >
          <img src={iconArrow} alt="down" className="w-6 h-6" />
        </div>

        {/* Theme Toggle Button */}
        <ThemeToggle />

        <Suspense fallback={<div>Loading...</div>}>
          <ProfileSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
