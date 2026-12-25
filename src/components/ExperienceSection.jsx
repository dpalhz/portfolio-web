import WorkingExperience from "./WorkingExperience";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const ExperienceSection = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const { t } = useTranslation("workingexp");
  return (
    <section id="experience" className="space-y-10" aria-labelledby="experience-heading">
      <header
        ref={ref}
        className={`text-center space-y-3 ${inView ? "fadeInOne" : ""}`}
      >
        <h1 id="experience-heading" className="text-3xl md:text-4xl font-semibold text-github-ink dark:text-white">
          {t("title")}
        </h1>
      </header>
      <WorkingExperience />
    </section>
  );
};

export default ExperienceSection;
