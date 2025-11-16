import emailIcon from "../assets/email.png";
import linkedinIcon from "../assets/linkedin.png";
import githubIcon from "../assets/github.png";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const ContactSection = () => {
  const { t } = useTranslation("contact");
  const { ref, inView } = useInView({ threshold: 0.2 });

  const contacts = [
    {
      icon: emailIcon,
      label: t("contact.email"),
      href: "mailto:dpa.alh@gmail.com",
    },
    {
      icon: linkedinIcon,
      label: t("contact.linkedIn"),
      href: "https://www.linkedin.com/in/dpaalh/",
    },
    {
      icon: githubIcon,
      label: t("contact.github"),
      href: "https://github.com/dpalhz",
    },
  ];

  return (
    <section id="contact" className="pb-10">
      <div
        ref={ref}
        className={`glass-card text-center p-8 md:p-12 space-y-6 ${
          inView ? "fadeInOne" : ""
        }`}
      >
        <p className="uppercase tracking-[0.4em] text-xs text-gray-500">
          {t("contact.getInTouch")}
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-github-ink dark:text-white">
          {t("contact.contactMe")}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Prefer WhatsApp, Telegram, or email? Ping me anytime and I will reply
          within 24 hours. Let’s align goals and co-create tangible outcomes.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="rounded-3xl border border-github-border/60 bg-white/90 px-5 py-4 flex flex-col items-center gap-2 text-gray-700 transition hover:-translate-y-1 hover:border-github-accent dark:bg-github-surface dark:text-gray-200"
            >
              <img
                src={contact.icon}
                alt={contact.label}
                className="w-8 h-8 transition dark:invert dark:brightness-200"
              />
              <span className="font-semibold">{contact.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
