import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import myCV from "../assets/cv/my-cv.pdf";
import ContactIcons from "./ContactIcons";

// Blog posts that back up each focus area, in the same order as profile.json "focus".
const FOCUS_POSTS = ["fixing-repeated-queries-in-batch-writes", "business-data-with-mcp", "scaling-live-notifications"];

export default function ProfileSection() {
  const { t } = useTranslation("profile");
  const focus = t("focus", { returnObjects: true });
  const focusAreas = Array.isArray(focus) ? focus : [];

  return (
    <section id="home" className="max-w-3xl space-y-6 py-6 sm:py-12" aria-labelledby="profile-heading">
      <p className="eyebrow">{t("role")}</p>
      <h1 id="profile-heading" className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">Dipa Alhaza</h1>
      <p className="text-lg text-slate-600 dark:text-slate-300 sm:text-xl">{t("description")}</p>

      <ul className="flex flex-wrap gap-2" aria-label={t("focusTitle")}>
        {focusAreas.map((area, index) => (
          <li key={area.title}>
            <a
              href={`/blog/?post=${FOCUS_POSTS[index]}`}
              title={`${t("readCaseStudy")}: ${area.title}`}
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-github-accent hover:text-slate-950 dark:border-github-border dark:bg-github-surface/70 dark:text-slate-200 dark:hover:border-github-accent dark:hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-github-success" aria-hidden="true" />
              {area.title}
              <span className="sr-only">: {t("readCaseStudy")}</span>
              <FiArrowRight className="-ml-0.5 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a href="/projects/" className="primary-button">
          {t("viewWork")} <FiArrowUpRight aria-hidden="true" />
        </a>
        <a href={myCV} className="secondary-button" download>
          {t("downloadCV")} <FiDownload aria-hidden="true" />
        </a>
        <ContactIcons className="sm:ml-2" />
      </div>
    </section>
  );
}
