import ExperienceItem from "./ExperienceItem";
import { useTranslation } from "react-i18next";

const WorkingExperience = () => {
  const { t } = useTranslation("workingexp");
  const experiences = t("experiences", { returnObjects: true }) || [];

  return (
    <div className="glass-card p-6 md:p-10">
      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-github-accent/60 via-github-border/40 to-github-success/50 md:block" />
        <div className="flex flex-col gap-8">
          {experiences.map((experience, index) => (
            <ExperienceItem key={experience.role} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkingExperience;
