import ExperienceItem from "./ExperienceItem";
import { useTranslation } from "react-i18next";

const WorkingExperience = () => {
  const { t } = useTranslation("workingexp");

  return (
    <div className="p-10 rounded-xl mb-10">
      {/* <h2 className="text-3xl font-semibold text-gray-600 dark:text-white mb-10">
        Working Experiences
      </h2> */}
      <section className="relative">
        <div className="border-r-2 border-gray-300 absolute h-full top-0 left-10"></div>
        {t("experiences", { returnObjects: true }).map((experience, index) => (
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
