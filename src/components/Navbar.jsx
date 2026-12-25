import { useState } from "react";
import { FiMenu, FiTerminal, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { navigationLinks } from "../navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation("navbar");
  const page = document.body.dataset.page;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-github-light/95 backdrop-blur dark:border-github-border dark:bg-github-dark/95">
      <div className="site-shell flex min-h-16 flex-wrap items-center justify-between gap-x-4">
        <a href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="h-2 w-2 rounded-full bg-github-accent" aria-hidden="true" />
          Dipa Alhaza
        </a>

        <div className="flex items-center gap-2 md:order-last">
          <a
            href="/terminal/"
            className="quiet-button aria-[current=page]:bg-white dark:aria-[current=page]:bg-github-surface"
            aria-label={t("terminal")}
            title={t("terminal")}
            aria-current={page === "terminal" ? "page" : undefined}
          >
            <FiTerminal aria-hidden="true" />
          </a>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            className="quiet-button md:hidden"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={t("toggleMenu")}
            aria-expanded={isOpen}
            aria-controls="site-navigation"
          >
            {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="site-navigation"
          aria-label={t("navigation")}
          className={`${isOpen ? "flex" : "hidden"} order-last w-full flex-col gap-1 pb-3 md:order-none md:ml-auto md:w-auto md:flex md:flex-row md:items-center md:gap-2 md:pb-0`}
        >
          {navigationLinks.map(({ id, href }) => (
            <a
              key={id}
              href={href}
              className="site-nav-link"
              aria-current={id === page ? "page" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {t(id)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
