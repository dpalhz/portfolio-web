import { Suspense, lazy, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const ProfileSection = lazy(() => import("./components/ProfileSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const PublicationsSection = lazy(() => import("./components/PublicationsSection"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const BlogPage = lazy(() => import("./components/BlogPage"));
const ContactSection = lazy(() => import("./components/ContactSection"));
const TerminalPage = lazy(() => import("./components/TerminalPage"));

function HomeSections() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    document.getElementById(anchor)?.scrollIntoView();
  }, []);

  return (
    <>
      <ProfileSection />
      <AboutSection />
      <PublicationsSection />
      <ContactSection />
    </>
  );
}

export default function App() {
  const page = document.body.dataset.page;
  const Page = { experience: ExperienceSection, product: ProjectsSection, blog: BlogPage, terminal: TerminalPage }[page] ?? HomeSections;

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-github-light text-ink dark:bg-github-dark dark:text-github-lighter">
      <div className="ambient-grid" aria-hidden="true" />
      <Navbar />
      <main className="site-shell relative z-10 flex-1 space-y-12 pb-14 pt-12 sm:space-y-16 sm:pb-20 sm:pt-16">
        <Suspense fallback={<div className="min-h-32" aria-busy="true" />}>
          <Page />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
