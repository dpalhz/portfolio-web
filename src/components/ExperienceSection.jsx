import WorkingExperience from "./WorkingExperience";
import { useInView } from "react-intersection-observer";

const ExperienceSection = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });
  return (
    <section id="experience" className="space-y-10">
      <header
        ref={ref}
        className={`text-center space-y-3 ${inView ? "fadeInOne" : ""}`}
      >
        <p className="uppercase tracking-[0.4em] text-xs text-gray-500">
          Explore
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-github-ink dark:text-white">
          My Experiences
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
          Journey across startups, university research, and community projects with
          a focus on building reliable systems and mentoring multidisciplinary teams.
        </p>
      </header>
      <WorkingExperience />
    </section>
  );
};

export default ExperienceSection;
