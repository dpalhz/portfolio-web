import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (event) => {
    const selectedLanguage = event.target.value;
    i18n.changeLanguage(selectedLanguage).then(() => {
      window.location.reload(); // Refresh page after language change
    });
  };

  return (
    <div className="flex items-center cursor-pointer">
      <select
        onChange={changeLanguage}
        value={i18n.language}
        className="p-1 rounded bg-gray-100 dark:bg-gray-950 dark:text-white text-sm"
      >
        <option value="en">EN</option>
        <option value="id">ID</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;
