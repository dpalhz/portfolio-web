import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";

const ProjectsSection = () => {
  const { ref, inView } = useInView({ threshold: 0.15 });
  const { t } = useTranslation(["project", "projectList"]);
  const projects =
    t("projectsList", { ns: "projectList", returnObjects: true }) || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleShowDetail = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="space-y-12">
      <header
        ref={ref}
        className={`text-center space-y-4 ${inView ? "fadeInOne" : ""}`}
      >
        <p className="uppercase tracking-[0.4em] text-xs text-gray-500">
          {t("browseMyRecent", { ns: "project" })}
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-github-ink dark:text-white">
          {t("projects", { ns: "project" })}
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
          A showcase of impact-driven systems with live deployments, accessible
          documentation, and transparent delivery timelines.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onShowDetail={handleShowDetail}
          />
        ))}
      </div>

      {isModalOpen && selectedProject && (
        <ProjectDetailModal
          isOpen={isModalOpen}
          onClose={handleClose}
          project={selectedProject}
        />
      )}
    </section>
  );
};

export default ProjectsSection;
