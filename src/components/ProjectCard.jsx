/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const ProjectCard = ({ project, onShowDetail, compact = false }) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const { t, i18n } = useTranslation(["project", "projectCardLabel"]);

  const [hovered, setHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const intervalRef = useRef(null);

  const imageCount = project.images?.length || 0;
  const hasImages = imageCount > 0;

  useEffect(() => {
    if (hovered && imageCount > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % imageCount);
      }, 2200);
    } else {
      clearInterval(intervalRef.current);
      setCurrentImageIndex(0);
    }
    return () => clearInterval(intervalRef.current);
  }, [hovered, imageCount]);

  const { src, description } = hasImages
    ? project.images[currentImageIndex]
    : { src: "", description: project.title };
  const lastUpdated = project.lastUpdated && new Date(project.lastUpdated).toLocaleDateString(i18n.resolvedLanguage, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <article
      ref={ref}
      className={`group relative overflow-hidden rounded-4xl border border-github-border/60 bg-white/90 shadow-github-soft transition duration-300 hover:-translate-y-2 hover:shadow-github-card dark:bg-github-surface ${
        inView ? "fadeInOne" : ""
      }`}
      onMouseEnter={compact ? undefined : () => setHovered(true)}
      onMouseLeave={compact ? undefined : () => setHovered(false)}
    >
      {!compact && (
        <div className="relative h-64 overflow-hidden">
          {hasImages ? (
            <img
              src={src}
              alt={description}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-github-accent/30 via-github-magenta/25 to-github-success/30" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-github-ink/90 via-github-ink/0 to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
            <div className="absolute bottom-4 left-4 right-4 text-sm text-white">
              <p className="font-semibold">{description}</p>
              <p className="text-xs text-white/80">
                {t("buildWith", { ns: "projectCardLabel" })}: {project.technologies.join(", ")}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`${compact ? "text-xl" : "text-2xl"} font-semibold text-github-ink dark:text-white`}>
            {project.title}
          </h3>
          <span className="shrink-0 rounded-full bg-github-lighter/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-600 dark:bg-github-card dark:text-gray-200">
            {lastUpdated ? (
              <time dateTime={project.lastUpdated} title={t("lastUpdated", { ns: "projectCardLabel" })}>
                {lastUpdated}
              </time>
            ) : (project.year ?? project.devTime)}
          </span>
        </div>
        {project.summary && (
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{project.summary}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-github-border/60 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="flex-1 rounded-2xl bg-github-ink px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-ink"
            onClick={() => onShowDetail(project)}
          >
            {t("detail", { ns: "projectCardLabel" })}
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-github-border/70 px-4 py-3 text-sm font-semibold text-ink transition hover:border-github-accent hover:text-github-accent dark:text-white"
            >
              GitHub
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-github-border/70 px-4 py-3 text-sm font-semibold text-ink transition hover:border-github-accent hover:text-github-accent dark:text-white"
            >
              Live Demo
            </a>
          )}
          {project.productWebsite && (
            <a
              href={project.productWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-github-border/70 px-4 py-3 text-sm font-semibold text-ink transition hover:border-github-accent hover:text-github-accent dark:text-white"
            >
              {t("productWebsite", { ns: "projectCardLabel" })}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
