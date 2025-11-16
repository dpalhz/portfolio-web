import { useState, useEffect } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

const navLinks = ["about", "experience", "projects", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation("navbar");

  const closeNavbar = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      closeNavbar();
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      closeNavbar();
    }
  };

  return (
    <nav className="fixed top-4 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-3xl border transition-all duration-300 ${
            isScrolled
              ? "bg-white/80 dark:bg-github-surface/70 border-github-border/70 shadow-github-soft backdrop-blur"
              : "bg-white/60 dark:bg-github-surface/60 border-transparent"
          } px-5 py-3 md:px-8`}
        >
          <a
            href="/"
            className="text-xl font-semibold tracking-tight dark:text-white"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="text-github-accent">Dipa</span> Alhaza
          </a>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-github-border/50 p-2 focus:outline-none"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            <div className={`hamburger ${isOpen ? "open" : ""}`}>
              <span className="block w-6 h-0.5 bg-ink dark:bg-white mb-1 transition-transform" />
              <span className="block w-6 h-0.5 bg-ink dark:bg-white mb-1 transition-opacity" />
              <span className="block w-6 h-0.5 bg-ink dark:bg-white transition-transform" />
            </div>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                className="nav-link text-sm uppercase tracking-wide text-gray-700 hover:text-ink dark:text-gray-300"
                onClick={() => scrollToSection(link)}
              >
                {t(link)}
              </button>
            ))}
            <LanguageSwitcher />
            <button
              className="rounded-full border border-github-border/60 px-4 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:bg-github-ink hover:text-white dark:text-white"
              onClick={() => scrollToSection("contact")}
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-3 px-4">
          <div className="glass-card p-5 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link}
                className="nav-link text-base text-left text-gray-700 dark:text-gray-200"
                onClick={() => scrollToSection(link)}
              >
                {t(link)}
              </button>
            ))}
            <div className="flex items-center justify-between pt-2">
              <LanguageSwitcher />
              <button
                className="rounded-full border border-github-border/60 px-4 py-2 text-sm font-semibold text-ink hover:bg-github-accent hover:text-white dark:text-white"
                onClick={() => scrollToSection("contact")}
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
