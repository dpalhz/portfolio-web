import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import id from "../assets/id.svg";
import gb from "../assets/gb.svg";

const LANGUAGES = [
  {
    code: "en",
    flag: gb,
  },
  {
    code: "id",
    flag: id,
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
      {/* Trigger Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 p-2  rounded bg-gray-100 dark:bg-gray-900 dark:text-white"
      >
        <img
          src={currentLang.flag}
          alt={currentLang.code}
          className="w-5 h-5"
        />
        {open ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-10 mt-1 w-10 rounded border bg-white dark:bg-gray-800 shadow-lg">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang)}
              className="flex items-center gap-2 w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
            >
              <img src={lang.flag} alt={lang.code} className="w-5 h-5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
