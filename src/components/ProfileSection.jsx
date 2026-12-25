import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import myCV from "../assets/cv/my-cv.pdf";

// Blog posts that back up each focus area, in the same order as profile.json "focus".
const FOCUS_POSTS = ["fixing-repeated-queries-in-batch-writes", "business-data-with-mcp", "scaling-live-notifications"];

export default function ProfileSection() {
  const { t } = useTranslation("profile");
  const focus = t("focus", { returnObjects: true });
  const focusAreas = Array.isArray(focus) ? focus : [];

  return (
    <section id="home" className="grid gap-8 py-4 sm:py-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center" aria-labelledby="profile-heading">
      <div className="space-y-5">
        <p className="eyebrow">{t("role")}</p>
        <h1 id="profile-heading" className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">Dipa Alhaza</h1>
        <p className="max-w-xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">{t("description")}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="/projects/" className="primary-button">
            {t("viewWork")} <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href={myCV} className="secondary-button" download>
            {t("downloadCV")} <FiDownload aria-hidden="true" />
          </a>
        </div>
      </div>

      <aside className="surface border-t-2 border-t-github-accent p-5 dark:border-t-github-accent sm:p-6" aria-labelledby="focus-heading">
        <h2 id="focus-heading" className="font-semibold">{t("focusTitle")}</h2>
        <ul className="mt-4 space-y-4">
          {focusAreas.map((area, index) => (
            <li key={area.title} className="flex gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-github-success" aria-hidden="true" />
              <div>
                <p className="font-semibold leading-snug">{area.title}</p>
                <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">{area.description}</p>
                {FOCUS_POSTS[index] && (
                  <a href={`/blog/?post=${FOCUS_POSTS[index]}`} className="text-link mt-1.5">
                    {t("readCaseStudy")} <span className="sr-only">: {area.title}</span>
                    <FiArrowRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
