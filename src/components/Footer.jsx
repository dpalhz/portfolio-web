import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation("footer");

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="footer-container flex flex-col justify-center items-center my-5 gap-4">
      <div className="footer-content">
        <div className="footer-links md:flex hidden gap-20 text-xl">
          <button
            onClick={() => scrollToSection("about")}
            className="nav-link cursor-pointer"
          >
            {t("about")}
          </button>
          <button
            onClick={() => scrollToSection("experience")}
            className="nav-link hover:text-gray-600 cursor-pointer"
          >
            {t("experience")}
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="nav-link hover:text-gray-600 cursor-pointer"
          >
            {t("projects")}
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="nav-link hover:text-gray-600 cursor-pointer"
          >
            {t("contact")}
          </button>
        </div>
      </div>
      <div className="footer-copyright text-gray-700 text-lg text-center">
        {t("copyright")}
      </div>
    </div>
  );
}

export default Footer;
