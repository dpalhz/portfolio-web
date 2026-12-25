import { useState } from "react";
import { useTranslation } from "react-i18next";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";

export default function ProjectsSection() {
  const { t } = useTranslation(["project", "projectList"]);
  const productWork = t("productWork", { ns: "projectList", returnObjects: true });
  const projects = t("projectsList", { ns: "projectList", returnObjects: true });
  const sortedProjects = Array.isArray(projects)
    ? [...projects].sort((a, b) => (b.lastUpdated ?? "").localeCompare(a.lastUpdated ?? ""))
    : [];
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="space-y-10 sm:space-y-12">
      <h1 className="page-title">{t("pageTitle")}</h1>

      <section id="product" className="space-y-4" aria-labelledby="product-heading">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 id="product-heading" className="section-title">{t("productEngineering")}</h2>
          <span className="text-sm text-slate-600 dark:text-slate-400">Waresix</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {Array.isArray(productWork) && productWork.map((product) => (
            <ProjectCard key={product.id} project={product} onShowDetail={setSelectedProject} />
          ))}
        </div>
      </section>

      <section id="github-projects" className="section-divider space-y-4" aria-labelledby="github-projects-heading">
        <h2 id="github-projects-heading" className="section-title">{t("selectedProjects")}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sortedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onShowDetail={setSelectedProject} />
          ))}
        </div>
      </section>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
