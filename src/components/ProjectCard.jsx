/* eslint-disable react/prop-types */
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function ProjectCard({ project, onShowDetail }) {
  const { t, i18n } = useTranslation("projectCardLabel");
  const cover = project.images?.[0];
  const lastUpdated = project.lastUpdated && new Date(project.lastUpdated).toLocaleDateString(i18n.resolvedLanguage, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <article className="surface flex min-w-0 flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {lastUpdated ? (
              <time dateTime={project.lastUpdated} title={t("lastUpdated")}>{lastUpdated}</time>
            ) : (project.year ?? project.devTime)}
          </p>
          <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight">{project.title}</h3>
        </div>
        {cover && (
          <img
            src={cover.src}
            alt=""
            className="aspect-[4/3] w-20 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-github-border sm:w-24"
            loading="lazy"
          />
        )}
      </div>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.summary}</p>
      <p className="text-xs text-slate-600 dark:text-slate-400">{project.technologies.slice(0, 4).join(" · ")}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-3 dark:border-github-border">
        <button type="button" className="text-link" onClick={() => onShowDetail(project)}>
          {t("detail")} <span className="sr-only">{project.title}</span>
        </button>
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="text-link">
            <FiGithub aria-hidden="true" /> GitHub <span className="sr-only">{project.title}</span>
          </a>
        )}
        {project.liveDemo && (
          <a href={project.liveDemo} target="_blank" rel="noreferrer" className="text-link">
            {t("liveDemo")} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
        {project.productWebsite && (
          <a href={project.productWebsite} target="_blank" rel="noreferrer" className="text-link">
            {t("productWebsite")} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
