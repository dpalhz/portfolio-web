import { useTranslation } from "react-i18next";
import WorkingExperience from "./WorkingExperience";

export default function ExperienceSection() {
  const { t } = useTranslation("workingexp");

  return (
    <section id="experience" className="space-y-8" aria-labelledby="experience-heading">
      <header>
        <h1 id="experience-heading" className="page-title">{t("title")}</h1>
      </header>
      <WorkingExperience />
    </section>
  );
}
