/* eslint-disable react/prop-types */
import { useInView } from "react-intersection-observer";

const ExperienceCard = ({ title, experiences }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`md:m-0 border p-10 rounded-xl shadow-md hover:-translate-y-1 hover:border-gray-200 hover:shadow-xl ${
        inView ? "animate-scroll-in" : ""
      }`}
    >
      <h2 className="md:text-3xl text-xl font-semibold text-gray-600 mb-10">
        {title}
      </h2>
      <section className="grid md:grid-cols-3 grid-cols-2 gap-5">
        {experiences.map((exp, index) => (
          <div key={index} className="flex gap-2">
            <img
              className="md:w-14 w-10"
              src={exp.icon}
              alt={`${exp.title} Icon`}
            />
            <div>
              <h3 className="font-semibold text-lg">{exp.title}</h3>
              <h5 className="text-gray-600">{exp.level}</h5>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default ExperienceCard;
