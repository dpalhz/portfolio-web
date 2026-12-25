import { useTranslation } from "react-i18next";
import ExperienceItem from "./ExperienceItem";

export default function WorkingExperience() {
  const { t } = useTranslation("workingexp");
  const experiences = t("experiences", { returnObjects: true });

  return (
    <div className="space-y-4">
      {Array.isArray(experiences) && experiences.map((experience) => (
        <ExperienceItem key={experience.company} experience={experience} />
      ))}
    </div>
  );
}
