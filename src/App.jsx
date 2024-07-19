import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import iconArrow from "./assets/arrow.png"; // Ikon arrow ke bawah

const ProfileSection = lazy(() => import("./components/ProfileSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));

function App() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <div
          className="fixed bottom-16 right-10 cursor-pointer transition-transform duration-300 hover:scale-110 transform rotate-180 z-50"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src={iconArrow} alt="up" className="w-6 h-6" />
        </div>
        <div
          className="fixed bottom-10 right-10 cursor-pointer transition-transform duration-300 hover:scale-110"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            })
          }
        >
          <img src={iconArrow} alt="down" className="w-6 h-6" />
        </div>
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
