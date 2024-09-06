import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";
import ProjectCard from "./ProjectCard";

const ProjectsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  const { t } = useTranslation("project");

  const projects = [
    {
      name: "Project 1",
      images: ["project-1.png", "project-3.png", "project-1.png"],
      buildWith: ["React", "Node.js", "MongoDB"],
      year: 2023,
      devTime: 30,
      github: "https://github.com/yourrepo/project1",
      liveDemo: "https://yourliveproject1.com",
    },

    {
      name: "Project 2",
      images: ["project-2.png", "project-1.png", "project-3.png"],
      buildWith: ["Vue", "Express", "MySQL"],
      year: 2022,
      devTime: 45,
      github: "https://github.com/yourrepo/project2",
      liveDemo: "https://yourliveproject2.com",
    },
    // Add more projects as needed
  ];

  return (
    <section id="projects" className="relative items-center py-20 mt-10 px-10">
      <header
        className={`flex flex-col items-center mb-10 ${
          inView ? "fadeInOne" : ""
        }`}
        ref={ref}
      >
        <p className="text-gray-600 dark:text-gray-400">
          {t("browseMyRecent")}
        </p>
        <h1 className="md:text-5xl text-3xl font-semibold nav-link">
          {t("projects")}
        </h1>
      </header>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
