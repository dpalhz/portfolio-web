import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import iconArrow from "./assets/arrow.png"; // Ikon arrow ke bawah

const ProfileSection = lazy(() => import("./components/ProfileSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));
const ThemeToggle = lazy(() => import("./components/ThemeToggle"));

function App() {
  return (
    <>
      {" "}
      <header>
        <Navbar className="relative" />
      </header>
      <main className="relative">
        {/* Scroll Up Button */}
        <div
          className="fixed p-2 bottom-20 right-10 cursor-pointer transition duration-300 hover:scale-110 transform rotate-180 dark:bg-white rounded-full dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] z-50"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src={iconArrow} alt="up" className="w-6 h-6" />
        </div>
        <div
          className="fixed p-2 bottom-8 right-10 cursor-pointer transition duration-300 hover:scale-110 dark:bg-white dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)]  rounded-full z-50"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            })
          }
        >
          <img src={iconArrow} alt="down" className="w-6 h-6" />
        </div>

        <ThemeToggle />

        <Suspense fallback={<div>Loading...</div>}>
          <ProfileSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
