/* eslint-disable react/prop-types */
import { useInView } from "react-intersection-observer";

const ExperienceCard = ({ title, experiences }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`md:m-0 border p-10 rounded-xl shadow-md hover:-translate-y-1 hover:border-gray-200 hover:shadow-xl dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow dark:bg-gray-800 dark:text-gray-300 ${
        inView ? "animate-scroll-in" : ""
      }`}
    >
      <h2 className="md:text-3xl text-xl font-semibold text-gray-600 dark:text-gray-200 mb-10">
        {title}
      </h2>
      <section className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5">
        {experiences.map((exp, index) => (
          <div key={index} className="flex gap-2">
            <img
              className="md:w-14 w-10 dark:bg-white dark:rounded-full"
              src={exp.icon}
              alt={`${exp.title} Icon`}
            />
            <div>
              <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                {exp.title}
              </h3>
              <h5 className="text-gray-600 dark:text-gray-400">{exp.level}</h5>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default ExperienceCard;
