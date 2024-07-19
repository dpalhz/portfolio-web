import ExperienceItem from "./ExperienceItem";

const WorkingExperience = () => {
  const experiences = [
    {
      role: "Software Engineer",
      company: "Tech Company",
      duration: "Jan 2023 - Present",
      description:
        "Developing and maintaining web applications using Java and React.",
    },
    {
      role: "Intern",
      company: "Another Company",
      duration: "Jun 2022 - Dec 2022",
      description:
        "Assisted in the development of backend services using Python and Django.",
    },
    {
      role: "Intern",
      company: "Another Company",
      duration: "Jun 2022 - Dec 2022",
      description:
        "Assisted in the development of backend services using Python and Django.",
    },
    {
      role: "Intern",
      company: "Another Company",
      duration: "Jun 2022 - Dec 2022",
      description:
        "Assisted in the development of backend services using Python and Django.",
    },
  ];

  return (
    <div className="p-10 rounded-xl mb-10">
      <h2 className="text-3xl font-semibold text-gray-600 mb-10">
        Working Experiences
      </h2>
      <section className="relative">
        <div className="border-r-2 border-gray-300 absolute h-full top-0 left-10"></div>
        {experiences.map((experience, index) => (
          <ExperienceItem
            key={index}
            experience={experience}
            // isRightAligned={index % 2 === 0}
            isRightAligned={true}
          />
        ))}
      </section>
    </div>
  );
};

export default WorkingExperience;
