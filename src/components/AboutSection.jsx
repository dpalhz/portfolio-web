import experience from "../assets/experience.png";
import education from "../assets/education.png";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const AboutSection = () => {
  const { t } = useTranslation("about");
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const { ref: ref2, inView: inView2 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const { ref: ref3, inView: inView3 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <section id="about" className="relative mx-10 flex-col items-center">
      <>
        <section
          ref={ref1}
          className={`${
            inView1 ? "fadeInTwo" : ""
          } p-6 flex-1 rounded-lg flex justify-center text-center md:text-left`}
        >
          <div className="flex flex-col items-center">
            <h6 className="text-gray-600 dark:text-gray-400">
              {t("about.getToKnow")}
            </h6>
            <h1 className="md:text-5xl text-3xl font-semibold mb-4 nav-link text-black dark:text-white">
              {t("about.sectionTitle")}
            </h1>
          </div>
        </section>

        <section
          ref={ref2}
          className={`${inView2 ? "fadeInTwo" : ""} grid md:grid-cols-2 gap-5`}
        >
          <div className="border p-10 h-60 rounded-xl flex flex-col items-center text-gray-600 hover:shadow-lg dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow dark:bg-gray-800 dark:text-gray-300">
            <img
              className="md:w-16 w-12 bg-white rounded-full"
              src={education}
              alt="education"
            />
            <h3 className="mb-4 font-semibold md:text-xl text-lg text-black dark:text-white">
              {t("about.education.title")}
            </h3>
            <p>{t("about.education.year")}</p>
            <p>{t("about.education.degree")}</p>
          </div>

          <div className="border p-10 h-60 rounded-xl flex flex-col items-center text-gray-600 hover:shadow-lg dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow dark:bg-gray-800 dark:text-gray-300">
            <img
              className="md:w-16 w-12 bg-white rounded-full"
              src={experience}
              alt="experience"
            />
            <h3 className="mb-4 font-semibold md:text-xl text-lg text-black dark:text-white">
              {t("about.experience.title")}
            </h3>
            <p>{t("about.experience.years")}</p>
            <p>{t("about.experience.role")}</p>
          </div>
        </section>

        <section
          ref={ref3}
          className={`${
            inView3 ? "fadeInTwo" : ""
          } mt-5 text-center text-gray-600 dark:text-gray-300`}
        >
          {t("about.description")}
        </section>
      </>
    </section>
  );
};

export default AboutSection;
