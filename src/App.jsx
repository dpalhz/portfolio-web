import { Suspense, lazy, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import iconArrow from "./assets/arrow.png";
import GridMotionDots from "./components/GridMotionDots";
import "./App.css";

const ProfileSection = lazy(() => import("./components/ProfileSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));
const ThemeToggle = lazy(() => import("./components/ThemeToggle"));
const CursorTrail = lazy(() => import("./components/CursorTrail"));

const AmbientDecor = () => (
  <>
    <div className="ambient-grid" aria-hidden="true" />
    <GridMotionDots />
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="orb orb-left" />
      <div className="orb orb-right" />
    </div>
  </>
);

function HomeSections() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    document.getElementById(anchor)?.scrollIntoView();
  }, []);

  return (
    <>
      <ProfileSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}

function App() {
  const page = document.body.dataset.page;
  const Page = { experience: ExperienceSection, product: ProjectsSection }[page] ?? HomeSections;

  return (
    <div className="relative min-h-screen bg-github-light text-ink transition-colors duration-500 dark:bg-github-dark dark:text-github-lighter">
      <AmbientDecor />
      <header className="relative">
        <Navbar />
      </header>
      <main className="relative z-10 pt-24 pb-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-28">
          <Suspense fallback={<div className="text-center">Loading...</div>}>
            <Page />
          </Suspense>
        </div>
      </main>
      <Footer />

      <Suspense>
        <ThemeToggle />
        <CursorTrail />
      </Suspense>

      <div className="fixed bottom-24 right-8 flex flex-col gap-4 z-40">
        <button
          aria-label="Scroll to top"
          className="p-3 rounded-2xl bg-white/80 shadow-github-soft backdrop-blur border border-github-border/60 transition hover:-translate-y-1 dark:bg-github-surface"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src={iconArrow} alt="up" className="w-5 h-5 rotate-180" />
        </button>
        <button
          aria-label="Scroll to bottom"
          className="p-3 rounded-2xl bg-white/80 shadow-github-soft backdrop-blur border border-github-border/60 transition hover:translate-y-1 dark:bg-github-surface"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            })
          }
        >
          <img src={iconArrow} alt="down" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default App;
