import ExperienceCard from "./ExperienceCard";
import { useTranslation } from "react-i18next";

const experiences = [
  {
    icon: "./svg/Visual Studio Code (VS Code).svg",
    title: "VS Code",
    levelKey: "experienced",
  },
  { icon: "./svg/GitHub.svg", title: "GitHub", level: "experienced" },
  { icon: "./svg/Git.svg", title: "Git", level: "experienced" },
  { icon: "./svg/DBeaver.svg", title: "DBver", level: "experienced" },
];

const DevelopmentToolsExperience = () => {
  const { t } = useTranslation("level");

  const translatedExperiences = experiences.map((exp) => ({
    ...exp,
    level: t(`level.${exp.level}`),
  }));

  return (
    <ExperienceCard
      title="Development Tools"
      experiences={translatedExperiences}
    />
  );
};

export default DevelopmentToolsExperience;
