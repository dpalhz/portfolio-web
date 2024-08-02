import { useTranslation } from "react-i18next";
import ExperienceCard from "./ExperienceCard";

const experiences = [
  { icon: "./svg/Django.svg", title: "Django", level: "experienced" },
  { icon: "./svg/Spring.svg", title: "Spring", level: "experienced" },
  { icon: "./svg/PostgresSQL.svg", title: "PostgresSQL", level: "experienced" },
  {
    icon: "./svg/Google Cloud.svg",
    title: "Google Cloud",
    level: "intermediate",
  },
];

const BackendExperience = () => {
  const { t } = useTranslation("level");

  const translatedExperiences = experiences.map((exp) => ({
    ...exp,
    level: t(`level.${exp.level}`),
  }));

  return (
    <ExperienceCard
      title="Backend Development"
      experiences={translatedExperiences}
    />
  );
};

export default BackendExperience;
