import { useState } from "react";
import { useTranslation } from "react-i18next";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";

const ProjectsSection = () => {
  const { t } = useTranslation(["project", "projectList"]);
  const productWork = t("productWork", { ns: "projectList", returnObjects: true });
  const projects = t("projectsList", { ns: "projectList", returnObjects: true });
  const sortedProjects = Array.isArray(projects)
    ? [...projects].sort((a, b) => (b.lastUpdated ?? "").localeCompare(a.lastUpdated ?? ""))
    : [];
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="space-y-24">
      <section id="product" className="scroll-mt-24 space-y-12" aria-labelledby="product-heading">
        <header className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-500">Waresix</p>
          <h1 id="product-heading" className="text-3xl font-semibold text-github-ink dark:text-white md:text-4xl">
            {t("productEngineering")}
          </h1>
          <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-300">
            {t("productDescription")}
          </p>
        </header>
        <div className="grid gap-8 lg:grid-cols-2">
          {Array.isArray(productWork) && productWork.map((product) => (
            <ProjectCard key={product.id} project={product} onShowDetail={setSelectedProject} />
          ))}
        </div>
      </section>

      <section id="github-projects" className="scroll-mt-24 space-y-10" aria-labelledby="github-projects-heading">
        <header className="space-y-4 text-center">
          <h2 id="github-projects-heading" className="text-3xl font-semibold text-github-ink dark:text-white md:text-4xl">
            {t("selectedProjects")}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-300">
            {t("selectedDescription")}
          </p>
        </header>
        <div className="grid gap-8 lg:grid-cols-2">
          {sortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              compact={!project.images?.length}
              onShowDetail={setSelectedProject}
            />
          ))}
        </div>
      </section>

      {selectedProject && (
        <ProjectDetailModal isOpen onClose={() => setSelectedProject(null)} project={selectedProject} />
      )}
    </div>
  );
};

export default ProjectsSection;
