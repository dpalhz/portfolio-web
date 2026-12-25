import experience from "../assets/experience.png";
import education from "../assets/education.png";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const AboutSection = () => {
  const { t } = useTranslation("about");
  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.1 });
  const { ref: cardsRef, inView: cardsInView } = useInView({ threshold: 0.2 });

  const highlightCards = [
    {
      icon: education,
      title: t("about.education.title"),
      subtitle: t("about.education.degree"),
      extra: t("about.education.year"),
    },
    {
      icon: experience,
      title: t("about.experience.title"),
      subtitle: t("about.experience.role"),
      extra: t("about.experience.years"),
    },
  ];

  return (
    <section id="about" className="scroll-mt-24 space-y-10">
      <div
        ref={heroRef}
        className={`glass-card px-6 py-10 text-center md:text-left ${
          heroInView ? "fadeInOne" : ""
        }`}
      >
        <p className="uppercase tracking-[0.3em] text-xs text-gray-500 dark:text-gray-300">
          {t("about.getToKnow")}
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-github-ink dark:text-white mt-3">
          {t("about.sectionTitle")}
        </h2>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
          {t("about.description")}
        </p>
      </div>

      <div
        ref={cardsRef}
        className={`grid gap-6 md:grid-cols-2 ${cardsInView ? "fadeInTwo" : ""}`}
      >
        {highlightCards.map((item) => (
          <article
            key={item.title}
            className="card-outline rounded-4xl bg-white/80 p-8 shadow-github-card dark:bg-github-surface"
          >
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-github-lighter flex items-center justify-center">
                <img src={item.icon} alt={item.title} className="w-10" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
                  {item.extra}
                </p>
                <h3 className="text-2xl font-semibold text-github-ink dark:text-white">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{item.subtitle}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
