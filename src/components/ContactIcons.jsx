import PropTypes from "prop-types";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { contactLinks } from "../contactLinks";

// Email, LinkedIn and GitHub as icon links; used in the hero and the footer.
export default function ContactIcons({ className = "" }) {
  const { t } = useTranslation("contact");
  const links = [
    { label: t("contact.emailLabel"), href: `mailto:${t("contact.email")}`, Icon: FiMail },
    { label: "LinkedIn", href: contactLinks.linkedin, Icon: FiLinkedin },
    { label: "GitHub", href: contactLinks.github, Icon: FiGithub },
  ];

  return (
    <ul className={`flex items-center gap-2 ${className}`} aria-label={t("contact.contactMe")}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} className="quiet-button" aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

ContactIcons.propTypes = { className: PropTypes.string };
