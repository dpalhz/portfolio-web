import FrontendExperience from "./FrontendExperience";
import BackendExperience from "./BackendExperience";
import DevelopmentToolsExperience from "./DevelopmentTools";
import WorkingExperience from "./WorkingExperience";
import { useInView } from "react-intersection-observer";

const ExperienceSection = () => {
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  return (
    <section id="experience" className="flex justify- flex-col pt-20 mx-5">
      <div
        ref={ref1}
        className={`px-10vw py-4vh flex flex-col items-center mb-10 ${
          inView1 ? "fadeInTwo" : ""
        }`}
      >
        <h5 className="text-gray-600 dark:text-gray-400">Explore</h5>
        <h2 className="experience-sub-title md:text-5xl text-3xl font-semibold mb-8 nav-link">
          My Experiences
        </h2>
        <div className="article-container flex flex-wrap justify-center md:justify-between gap-8"></div>
      </div>
      <section className="md:flex justify-center gap-2">
        <section className="flex flex-col gap-10">
          <FrontendExperience />
          <BackendExperience />
          <DevelopmentToolsExperience />
        </section>
        <section className="md:w-2/5">
          <WorkingExperience />
        </section>
      </section>
    </section>
  );
};

export default ExperienceSection;
