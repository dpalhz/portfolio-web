import ExperienceCard from "./ExperienceCard";
import { useTranslation } from "react-i18next";

const experiences = [
  { icon: "./svg/HTML5.svg", title: "HTML", level: "experienced" },
  { icon: "./svg/CSS3.svg", title: "CSS", level: "experienced" },
  {
    icon: "./svg/JavaScript.svg",
    title: "JavaScript",
    level: "intermediate",
  },
  {
    icon: "./svg/Tailwind CSS.svg",
    title: "Tailwind",
    level: "experienced",
  },
  {
    icon: "./svg/Bootstrap.svg",
    title: "Bootstrap",
    level: "experienced",
  },
  { icon: "./svg/jQuery.svg", title: "jQuery", level: "intermediate" },
  { icon: "./svg/React.svg", title: "React", level: "experienced" },
  { icon: "./svg/Vite.js.svg", title: "Vite", level: "beginner" },
];

const FrontendExperience = () => {
  const { t } = useTranslation("level");

  const translatedExperiences = experiences.map((exp) => ({
    ...exp,
    level: t(`level.${exp.level}`),
  }));

  return (
    <div className="animate-scroll-in">
      {" "}
      {/* Menambahkan kelas animasi di luar ExperienceCard */}
      <ExperienceCard
        title="Frontend Development"
        experiences={translatedExperiences}
      />
    </div>
  );
};

export default FrontendExperience;
