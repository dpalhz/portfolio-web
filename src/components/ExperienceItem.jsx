/* eslint-disable react/prop-types */
import { useInView } from "react-intersection-observer";

const ExperienceItem = ({ experience, isRightAligned }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`mb-8 flex justify-between items-center w-full hover:bg-gray-100 dark:hover:bg-gray-800 dark:border dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow rounded-lg ${
        isRightAligned ? "flex-row-reverse" : "flex-row"
      } ${inView ? "fadeInOne" : ""}`}
    >
      <div className="order-1 hidden md:block"></div>
      <div className="order-1 md:w-4/5 px-1 py-4 w-full">
        <h4 className="mb-1 font-bold text-lg md:text-2xl text-gray-800 dark:text-gray-200">
          {experience.role}
        </h4>
        <p className="text-sm mb-1 leading-none text-gray-700 dark:text-gray-300">
          {experience.company}
        </p>
        <p className="text-sm leading-none text-gray-700 dark:text-gray-300">
          {experience.duration}
        </p>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          {experience.description}
        </p>
      </div>
      <div className="z-20 flex items-center order-1">
        <div className="w-8 h-8 rounded-full bg-gray-500 border-4 border-gray-500 shadow-lg m-6 dark:bg-white dark:border-black dark:hover:shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-shadow"></div>
      </div>
    </div>
  );
};

export default ExperienceItem;
