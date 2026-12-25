/* eslint-disable react/prop-types */
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function ExperienceItem({ experience }) {
  const { t } = useTranslation("workingexp");
  const highlights = experience.highlights ?? [];

  const highlightList = (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 marker:text-github-accent dark:text-slate-300">
      {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
  );

  return (
    <article className="surface p-5 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{experience.company}</h2>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{experience.role}</p>
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-400 sm:text-right">
          <p>{experience.duration}</p>
          {experience.location && <p>{experience.location}</p>}
        </div>
      </header>

      {experience.summary && <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">{experience.summary}</p>}
      {highlights.length > 0 && (experience.website ? highlightList : (
        <details className="mt-3">
          <summary className="text-link cursor-pointer list-none">
            {t("details")} <FiChevronDown aria-hidden="true" />
          </summary>
          {highlightList}
        </details>
      ))}
      {experience.website && (
        <a href={experience.website} target="_blank" rel="noreferrer" className="text-link mt-4">
          {experience.websiteLabel} <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
