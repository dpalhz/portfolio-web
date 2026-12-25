import { useTranslation } from "react-i18next";

export default function AboutSection() {
  const { t } = useTranslation("about");

  return (
    <section id="about" className="section-divider" aria-labelledby="about-heading">
      <h2 id="about-heading" className="section-title">{t("about.sectionTitle")}</h2>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="surface p-5">
          <dt className="eyebrow">{t("about.education.title")}</dt>
          <dd className="mt-2 font-semibold">{t("about.education.degree")}</dd>
          <dd className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t("about.education.year")}</dd>
        </div>
        <div className="surface p-5">
          <dt className="eyebrow">{t("about.certification.title")}</dt>
          <dd className="mt-2 font-semibold">Associate Cloud Engineer</dd>
          <dd className="mt-1 text-sm text-slate-600 dark:text-slate-400">Google Cloud</dd>
        </div>
      </dl>
    </section>
  );
}
