import ExperienceCard from "./ExperienceCard";

const experiences = [
  { icon: "./svg/HTML5.svg", title: "HTML", level: "Experienced" },
  { icon: "./svg/CSS3.svg", title: "CSS", level: "Experienced" },
  {
    icon: "./svg/JavaScript.svg",
    title: "JavaScript",
    level: "Intermediate",
  },
  {
    icon: "./svg/Tailwind CSS.svg",
    title: "Tailwind",
    level: "Experienced",
  },
  {
    icon: "./svg/Bootstrap.svg",
    title: "Bootstrap",
    level: "Experienced",
  },
  { icon: "./svg/jQuery.svg", title: "jQuery", level: "Intermediate" },
  { icon: "./svg/React.svg", title: "React", level: "Experienced" },
  { icon: "./svg/Vite.js.svg", title: "Vite", level: "Basic" },
];

const FrontendExperience = () => {
  return (
    <div className="animate-scroll-in">
      {" "}
      {/* Menambahkan kelas animasi di luar ExperienceCard */}
      <ExperienceCard title="Frontend Development" experiences={experiences} />
    </div>
  );
};

export default FrontendExperience;
