/* eslint-disable react/prop-types */
import { useInView } from "react-intersection-observer";

const ExperienceItem = ({ experience, index }) => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });
  const isEven = index % 2 === 0;

  const highlights = experience.highlights || [];
  const hasHighlights = highlights.length > 0;

  return (
    <article
      ref={ref}
      className={`relative pl-10 md:pl-16 ${inView ? "fadeInOne" : ""}`}
    >
      <span className="absolute left-[0.65rem] top-7 hidden h-3 w-3 rounded-full bg-github-accent ring-4 ring-white dark:ring-github-surface md:block" />
      <div
        className={`rounded-3xl border border-github-border/60 bg-white/90 p-6 shadow-github-soft transition hover:-translate-y-1 hover:shadow-github-card dark:bg-github-card ${
          isEven ? "md:ml-0" : "md:ml-6"
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-github-ink dark:text-white">
              {experience.role}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{experience.company}</p>
            {experience.location && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {experience.location}
              </p>
            )}
          </div>
          <span className="rounded-full bg-github-lighter/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gray-600 dark:bg-github-surface dark:text-gray-200">
            {experience.duration}
          </span>
        </div>
        {experience.summary && (
          <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
            {experience.summary}
          </p>
        )}
        {hasHighlights && (
          <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-300">
            {highlights.map((highlight, highlightIndex) => (
              <li key={`${experience.role}-${highlightIndex}`} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-github-accent" />
                <span className="leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        )}
        {experience.website && (
          <a
            href={experience.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-2xl border border-github-border/70 px-4 py-2 text-sm font-semibold text-github-ink transition hover:border-github-accent dark:text-white"
          >
            {experience.websiteLabel}
          </a>
        )}
      </div>
    </article>
  );
};

export default ExperienceItem;
