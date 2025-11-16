import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const LANGUAGES = [
  {
    code: "en",
    flag: "https://flagcdn.com/w20/gb.png",
  },
  {
    code: "id",
    flag: "https://flagcdn.com/w20/id.png",
  },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const currentLang =
    LANGUAGES.find((lang) => lang.code === i18n.language) || LANGUAGES[0];

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang.code).then(() => {
      window.location.reload();
    });
    setOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full border border-github-border/60 bg-white/60 px-3 py-1.5 text-sm font-medium text-ink shadow-sm transition hover:border-github-accent dark:bg-github-surface dark:text-white"
      >
        <img src={currentLang.flag} alt={currentLang.code} className="w-5 h-5 rounded-full" />
        {open ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
      </button>

      {open && (
        <div className="absolute right-0 z-10 mt-2 w-28 rounded-2xl border border-github-border/70 bg-white/95 p-2 shadow-2xl dark:bg-github-surface">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-left text-gray-700 transition hover:bg-github-lighter/70 dark:text-gray-200 dark:hover:bg-github-card"
            >
              <img src={lang.flag} alt={lang.code} className="w-5 h-5 rounded-full" />
              {lang.code.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
