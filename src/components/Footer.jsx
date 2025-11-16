import { useTranslation } from "react-i18next";

const links = [
  { id: "about", labelKey: "about" },
  { id: "experience", labelKey: "experience" },
  { id: "projects", labelKey: "projects" },
  { id: "contact", labelKey: "contact" },
];

function Footer() {
  const { t } = useTranslation("footer");

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 mt-24 mb-6 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card flex flex-col items-center gap-6 px-6 py-8 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="nav-link"
              >
                {t(link.labelKey)}
              </button>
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
