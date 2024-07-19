import ExperienceCard from "./ExperienceCard";

const experiences = [
  {
    icon: "./svg/Visual Studio Code (VS Code).svg",
    title: "VS Code",
    level: "Experienced",
  },
  { icon: "./svg/GitHub.svg", title: "GitHub", level: "Experienced" },
  { icon: "./svg/Git.svg", title: "Git", level: "Experienced" },
  { icon: "./svg/DBeaver.svg", title: "DBver", level: "Experienced" },
];

const DevelopmentToolsExperience = () => {
  return <ExperienceCard title="Development Tools" experiences={experiences} />;
};

export default DevelopmentToolsExperience;
