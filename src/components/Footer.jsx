import { FiArrowUp } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import ContactIcons from "./ContactIcons";

export default function Footer() {
  const { t } = useTranslation("footer");

  return (
    <footer className="site-shell relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 py-5 text-sm text-slate-600 dark:border-github-border dark:text-slate-400">
      <span>{t("copyright", { year: new Date().getFullYear() })}</span>
      <div className="flex items-center gap-4">
        <ContactIcons />
        <a href="#top" className="text-link">
          {t("backToTop")} <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
