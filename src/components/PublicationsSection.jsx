import { Fragment } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";

const OWN_NAME = "Dipa Alhaza";

export default function PublicationsSection() {
  const { t } = useTranslation("about");
  const items = t("publications.items", { returnObjects: true });
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section id="publications" className="section-divider" aria-labelledby="publications-heading">
      <h2 id="publications-heading" className="section-title">{t("publications.sectionTitle")}</h2>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item.url} className="surface p-5">
            <p className="eyebrow">{item.type} · {item.year}</p>
            <h3 className="mt-2 font-semibold leading-snug">
              <a href={item.url} className="hover:underline" target="_blank" rel="noreferrer">{item.title}</a>
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.venue}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="sr-only">{t("publications.authorsLabel")}: </span>
              {item.authors.map((author, index) => (
                <Fragment key={author}>
                  {index > 0 && ", "}
                  {author === OWN_NAME
                    ? <span className="font-semibold text-slate-900 dark:text-github-lighter">{author}</span>
                    : author}
                </Fragment>
              ))}
            </p>
            <a href={item.url} className="text-link mt-3" target="_blank" rel="noreferrer">
              {t("publications.view")} <span className="sr-only">{item.title}</span> <FiArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
