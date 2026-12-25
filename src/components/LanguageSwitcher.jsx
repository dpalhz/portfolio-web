import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation("navbar");
  const isIndonesian = i18n.resolvedLanguage === "id";

  useEffect(() => {
    document.documentElement.lang = isIndonesian ? "id" : "en";
  }, [isIndonesian]);

  return (
    <button
      className="quiet-button"
      type="button"
      aria-label={t("languageSwitchLabel")}
      title={t("languageSwitchLabel")}
      onClick={() => i18n.changeLanguage(isIndonesian ? "en" : "id")}
    >
      {isIndonesian ? "EN" : "ID"}
    </button>
  );
}
