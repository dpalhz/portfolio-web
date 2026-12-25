import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import myCV from "../assets/cv/my-cv.pdf";

export default function ProfileSection() {
  const { t } = useTranslation("profile");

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

      <aside className="surface border-t-2 border-t-github-accent p-5 dark:border-t-github-accent sm:p-6" aria-labelledby="engineering-highlights">
        <h2 id="engineering-highlights" className="font-semibold">{t("engineeringHighlights")}</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-300">&gt;80%</dt>
            <dd className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">{t("performanceOutcome")}</dd>
          </div>
          <div>
            <dt className="text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-300">30+</dt>
            <dd className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">{t("mcpOutcome")}</dd>
          </div>
        </dl>
      </aside>
    </section>
  );
}
