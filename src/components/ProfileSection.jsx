/* eslint-disable react/no-unescaped-entities */
import profilePicture from "../assets/profile.png";
import github from "../assets/github.png";
import linkedin from "../assets/linkedin.png";
import TypingAnimation from "./TypingAnimation";
import myCV from "../assets/cv/my-cv.pdf";
import { useTranslation } from "react-i18next";

const ProfileSection = () => {
  const { t } = useTranslation("profile");

  const handleDownloadCV = () => {
    window.open(myCV); // Update the path to the PDF file
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-24 py-32 gap-10 mt-32">
      <div className="w-full text-center md:text-left">
        <div className="md:text-5xl text-3xl h-12 font-bold mb-4 dark:text-white">
          <TypingAnimation text={t("title")} />
        </div>
        <div className="title md:text-3xl text-xl font-medium mb-4 fadeIn dark:text-gray-300">
          {t("intro")}
        </div>
        <div className="fadeIn">
          <p className="text-gray-600 md:text-2xl text-lg font-thin dark:text-gray-400">
            {t("description1")}
          </p>
          <p className="text-gray-600 md:text-2xl text-lg font-thin dark:text-gray-400">
            {t("description2")}
          </p>
        </div>

        <div className="flex justify-center md:justify-start mt-4 gap-4 fadeIn">
          <a
            href="https://www.linkedin.com/in/dpaalh/"
            className="icon md:w-8 w-6 hover:shadow-xl rounded-full dark:bg-white dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow"
          >
            <img src={linkedin} alt="LinkedIn" />
          </a>

          <a
            href="https://github.com/dpalhz"
            className="icon md:w-8 w-6 hover:shadow-xl rounded-full dark:bg-white  dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow"
          >
            <img src={github} alt="GitHub" />
          </a>
        </div>
        <div className="mt-4 text-white flex justify-center md:justify-start fadeIn">
          <button
            className="md:w-32 w-28 text-sm md:text-base bg-black rounded-lg hover:shadow-slate-300 hover:shadow-xl hover:-translate-y-[0.5px] hover:text-gray-300 p-3 transition-transform dark:bg-white dark:text-black dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.9)] dark:hover:text-gray-800 dark:hover:-translate-y-1"
            onClick={handleDownloadCV}
          >
            {t("downloadCV")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
