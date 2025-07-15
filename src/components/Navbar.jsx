import { useState, useEffect } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation("navbar");

  const closeNavbar = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      closeNavbar(); // Close the navbar after scrolling
    }
  };

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="dark:bg-gray-900 dark:shadow-[0_0_10px_rgba(255,255,255,0.8)] fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-screen-xl mx-auto flex justify-between xl:justify-around items-center py-4 px-5 md:px-10">
        <div className="logo text-2xl font-semibold dark:text-white">
          <a href="/" onClick={() => window.location.reload()}>
            Dipa Alhaza
          </a>
        </div>
        <div className="md:hidden">
          <button onClick={toggleNavbar} className="focus:outline-none">
            <div className={`hamburger ${isOpen ? "open" : ""}`}>
              <span className="block w-6 h-1 bg-black dark:bg-white mb-1 transition-transform"></span>
              <span className="block w-6 h-1 bg-black dark:bg-white  mb-1 transition-transform"></span>
              <span className="block w-6 h-1 bg-black dark:bg-white transition-transform"></span>
            </div>
          </button>
        </div>
        <div
          className={`nav-links md:flex gap-8 text-lg ${
            isOpen ? "flex" : "hidden"
          } flex-col md:flex-row md:items-center absolute md:relative top-14 md:top-0 left-0 right-0 bg-white dark:bg-gray-900 dark:bg-opacity-70 md:bg-transparent p-5 md:p-0 shadow-md md:shadow-none bg-opacity-70`}
        >
          <button
            className="nav-link hover:text-gray-700"
            onClick={() => scrollToSection("about")}
          >
            {t("about")}
          </button>
          <button
            className="nav-link hover:text-gray-700"
            onClick={() => scrollToSection("experience")}
          >
            {t("experience")}
          </button>
          <button
            className="nav-link hover:text-gray-700"
            onClick={() => scrollToSection("projects")}
          >
            {t("projects")}
          </button>
          <button
            className="nav-link hover:text-gray-700"
            onClick={() => scrollToSection("contact")}
          >
            {t("contact")}
          </button>

          <LanguageSwitcher />
        </div>{" "}
      </div>
    </nav>
  );
};

export default Navbar;
