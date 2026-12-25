import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { contactLinks } from "../contactLinks";

export default function ContactSection() {
  const { t } = useTranslation("contact");
  const email = t("contact.email");

  return (
    <section id="contact" className="section-divider" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-title">{t("contact.contactMe")}</h2>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`mailto:${email}`} className="secondary-button">
          <FiMail aria-hidden="true" /> {email}
        </a>
        <a href={contactLinks.linkedin} className="secondary-button">
          <FiLinkedin aria-hidden="true" /> LinkedIn
        </a>
        <a href={contactLinks.github} className="secondary-button">
          <FiGithub aria-hidden="true" /> GitHub
        </a>
      </div>
    </section>
  );
}
