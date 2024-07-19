import ExperienceCard from "./ExperienceCard";

const experiences = [
  { icon: "./svg/Django.svg", title: "Django", level: "Experienced" },
  { icon: "./svg/Spring.svg", title: "Spring", level: "Experienced" },
  { icon: "./svg/PostgresSQL.svg", title: "PostgresSQL", level: "Experienced" },
  {
    icon: "./svg/Google Cloud.svg",
    title: "Google Cloud",
    level: "Intermediate",
  },
];

const BackendExperience = () => {
  return (
    <ExperienceCard title="Backend Development" experiences={experiences} />
  );
};

export default BackendExperience;
