import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";

const ProjectsSection = () => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const { t } = useTranslation(["project", "projectList"]);

  // ambil array project dari JSON
  const projects =
    t("projectsList", { ns: "projectList", returnObjects: true }) || [];

  // state modal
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
    <section id="projects" className="relative items-center py-20 mt-10 px-10">
      <header
        ref={ref}
        className={`flex flex-col items-center mb-10 ${
          inView ? "fadeInOne" : ""
        }`}
      >
        <p className="text-gray-600 dark:text-gray-400">
          {t("browseMyRecent", { ns: "project" })}
        </p>
        <h1 className="md:text-5xl text-3xl font-semibold nav-link">
          {t("projects", { ns: "project" })}
        </h1>
      </header>

      <div className="grid md:grid-cols-2 gap-10">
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
