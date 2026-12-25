import { useTranslation } from "react-i18next";
import { navigationLinks } from "../navigation";

function Footer() {
  const { t } = useTranslation("footer");

  return (
    <footer className="relative z-10 mt-24 mb-6 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card flex flex-col items-center gap-6 px-6 py-8 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300">
            {navigationLinks.map(({ id, href }) => (
              <a key={id} href={href} className="nav-link">
                {t(id)}
              </a>
            ))}
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
