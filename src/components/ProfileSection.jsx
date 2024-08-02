/* eslint-disable react/no-unescaped-entities */
import profilePicture from "../assets/ceo.png";
import github from "../assets/github.png";
import linkedin from "../assets/linkedin.png";
import TypingAnimation from "./TypingAnimation";
import myCV from "../assets/mycv.pdf";
import { useTranslation } from "react-i18next";

const ProfileSection = () => {
  const { t } = useTranslation("profileSection");

  const handleDownloadCV = () => {
    window.open(myCV); // Update the path to the PDF file
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-center md:justify-around px-10 py-20 gap-10">
      <div
        className="rounded-full hover:shadow-lg hover:scale-105 hover:translate-y-1
      "
      >
        <img
          className="rounded-full md:h-[30rem] h-80 object-cover animate-image"
          src={profilePicture}
          alt="Profile"
        />
      </div>

      <div className="text-center md:text-left md:mt-0">
        <div className="md:text-5xl text-3xl h-12 font-bold mb-4">
          <TypingAnimation text={t("title")} />
        </div>
        <div className="title md:text-3xl text-xl font-medium mb-4 fadeIn">
          {t("intro")}
        </div>
        <div className="fadeIn">
          <p className="text-gray-600 md:text-2xl text-lg font-thin">
            {t("description1")}
          </p>
          <p className="text-gray-600 md:text-2xl text-lg font-thin">
            {t("description2")}
          </p>
        </div>

        <div className="flex justify-center md:justify-start mt-4 gap-4 fadeIn">
          <a
            href="https://www.linkedin.com/in/dpaalh/"
            className="icon md:w-8 w-6 hover:shadow-xl rounded-full"
          >
            <img src={linkedin} alt="LinkedIn" />
          </a>

          <a
            href="https://github.com/dpalhz"
            className="icon  md:w-8 w-6 hover:shadow-xl rounded-full"
          >
            <img src={github} alt="GitHub" />
          </a>
        </div>
        <div className="mt-4 text-white flex justify-center md:justify-start fadeIn">
          <button
            className="color md:w-32 w-28 text-sm md:text-base bg-black rounded-lg hover:shadow-slate-300 hover:shadow-xl hover:-translate-y-[0.5px] hover:text-gray-300 p-3"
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
