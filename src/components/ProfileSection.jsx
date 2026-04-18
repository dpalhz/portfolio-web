/* eslint-disable react/no-unescaped-entities */
import profilePicture from "../assets/profile/profile-mono.png";
import github from "../assets/github.png";
import linkedin from "../assets/linkedin.png";
import TypingAnimation from "./TypingAnimation";
import myCV from "../assets/cv/my-cv.pdf";
import { useTranslation } from "react-i18next";

const highlightStats = [
  {
    label: "Years of Experience",
    value: "1+",
    accent: "text-github-success",
  },
  {
    label: "Completed Projects",
    value: "5+",
    accent: "text-github-accent",
  },
  {
    label: "Happy Teams",
    value: "5+",
    accent: "text-github-magenta",
  },
];

const ProfileSection = () => {
  const { t } = useTranslation("profile");

  const handleDownloadCV = () => {
    window.open(myCV);
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center"
      id="home"
    >
      <div className="space-y-8 relative z-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-github-border/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600 dark:bg-github-surface dark:text-gray-200">
          {t("title")}
        </span>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl z-10 font-semibold leading-tight text-github-ink dark:text-white">
            <TypingAnimation text={t("intro")} />
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            {t("description1")}
          </p>
          {t("description2") && (
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
              {t("description2")}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            className="rounded-full bg-github-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-github-ink/40 transition hover:-translate-y-1 dark:bg-white dark:text-ink"
            onClick={handleDownloadCV}
          >
            {t("downloadCV")}
          </button>
          <button
            className="rounded-full border border-github-border/70 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink transition hover:border-github-accent hover:text-github-accent dark:text-white"
            onClick={scrollToContact}
          >
            Book a Call
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 pt-2">
          {highlightStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-github-border/60 bg-white/80 p-4 text-left shadow-github-soft dark:bg-github-surface"
            >
              <p className={`text-3xl font-semibold ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/dpaalh/"
            className="inline-flex items-center gap-2 rounded-full border border-github-border/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-github-accent hover:text-github-accent dark:text-white"
          >
            <img
              src={linkedin}
              alt="LinkedIn"
              className="w-6 h-6 transition dark:invert dark:brightness-200"
            />
            LinkedIn
          </a>
          <a
            href="https://github.com/dpalhz"
            className="inline-flex items-center gap-2 rounded-full border border-github-border/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-github-accent hover:text-github-accent dark:text-white"
          >
            <img
              src={github}
              alt="GitHub"
              className="w-6 h-6 transition dark:invert dark:brightness-200"
            />
            GitHub
          </a>
        </div>
      </div>

      <div className="relative">
        <div className="glass-card card-outline relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-github-accent/20 via-transparent to-github-success/30" />
          <img
            className="relative z-10 w-full object-cover rounded-3xl"
            src={profilePicture}
            alt="Profile"
          />
        </div>
        <div className="absolute lg:-right-4 right-0 top-6 floating-badge">
          <div className="glass-card px-4 py-3 text-sm font-semibold text-github-ink dark:text-white">
            <p>Software Engineering & Cloud</p>
            <p className="text-xs text-gray-500 dark:text-gray-300">
              Golang · React · Other techs
            </p>
          </div>
        </div>
        <div
          className="absolute lg:-left-8 left-0 bottom-6 floating-badge"
          style={{ animationDelay: "1s" }}
        >
          <div className="glass-card px-4 py-3 text-sm font-semibold text-github-ink dark:text-white">
            <p>Open for Collaboration</p>
            <p className="text-xs text-gray-500 dark:text-gray-300">
              Remote • Hybrid
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
