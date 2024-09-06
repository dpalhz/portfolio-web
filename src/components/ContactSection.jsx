import emailIcon from "../assets/email.png";
import linkedinIcon from "../assets/linkedin.png";
import githubIcon from "../assets/github.png";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const ContactSection = () => {
  const { t } = useTranslation("contact");
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const { ref: ref2, inView: inView2 } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  return (
    <section id="contact" className="flex flex-col items-center justify-center">
      <div
        className={`items-center text-center my-10 ${
          inView1 ? "fadeInOne" : ""
        } `}
        ref={ref1}
      >
        <p className="text-gray-600">{t("contact.getInTouch")}</p>
        <h1 className="md:text-5xl text-3xl font-semibold nav-link">
          {t("contact.contactMe")}
        </h1>
      </div>
      <div
        className={`contact-info-upper-container rounded-lg md:border border-gray-400 bg-white p-2 mb-8 ${
          inView2 ? "fadeInOne" : ""
        }`}
        ref={ref2}
      >
        <div className="contact-info-container md:flex grid  md:items-center justify-center gap-4">
          <div className="flex justify-center items-center gap-2">
            <div className="contact-icon md:w-12 w-10">
              <img src={emailIcon} alt="icon-email" />
            </div>
            <p className="md:text-lg">
              <a
                className="hover:text-gray-600 hover:underline dark:text-gray-400"
                href="mailto:dipa46alhaza@gmail.com"
              >
                {t("contact.email")}
              </a>
            </p>
          </div>

          <div className="flex justify-center items-center gap-2">
            <div className="contact-icon md:w-10 w-8">
              <img src={linkedinIcon} alt="icon-linkedin" />
            </div>
            <p className="md:text-lg">
              <a
                className="hover:text-gray-600 hover:underline dark:text-gray-400"
                href="https://www.linkedin.com/in/dpaalh/"
              >
                {t("contact.linkedIn")}
              </a>
            </p>
          </div>

          <div className="flex justify-center items-center gap-2">
            <div className="contact-icon md:w-10 w-8">
              <img src={githubIcon} alt="icon-github" />
            </div>
            <p className="md:text-lg">
              <a
                className="hover:text-gray-600 hover:underline dark:text-gray-400"
                href="https://github.com/dpalhz"
              >
                {t("contact.github")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
