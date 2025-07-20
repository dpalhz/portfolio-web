/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const ProjectCard = ({ project, onShowDetail }) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const { t } = useTranslation(["project", "projectCardLabel"]);

  const [hovered, setHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (hovered) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
      }, 2000);
    } else {
      clearInterval(intervalRef.current);
      setCurrentImageIndex(0);
    }
    return () => clearInterval(intervalRef.current);
  }, [hovered, project.images.length]);

  const { src, description } = project.images[currentImageIndex];

  return (
    <div
      ref={ref}
      className={`relative border p-5 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-800 border-gray-300 dark:border ${
        inView ? "fadeInOne" : ""
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onShowDetail(project)}
    >
      <div className="relative">
        <img
          src={src}
          alt={description}
          className="rounded-xl mb-5 w-full object-cover h-80"
        />
        {hovered && (
          <div className="text-white absolute inset-0 bg-gray-600 bg-opacity-70 dark:bg-gray-900 dark:bg-opacity-80 p-5 flex flex-col justify-end transition-opacity duration-300 rounded-xl">
            <p>
              {t("buildWith", { ns: "projectCardLabel" })}:{" "}
              {project.technologies.join(", ")}
            </p>
            <p>
              {t("developmentTime", { ns: "projectCardLabel" })}:{" "}
              {project.devTime}{" "}
            </p>
          </div>
        )}
      </div>
      <h2 className="text-3xl font-bold mb-2 text-center text-gray-900 dark:text-gray-100">
        {project.title}
      </h2>
      <div className="flex justify-center gap-5 mt-5">
        {project.github && (
          <a
            href={project.github}
            className="dark:text-gray-10 border py-2 px-4 rounded-xl hover:bg-gray-950 dark:hover:bg-gray-700 hover:text-white transition duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}

        {project.liveDemo && (
          <a
            href={project.liveDemo}
            className="dark:text-gray-10 border py-2 px-4 rounded-xl hover:bg-gray-950 dark:hover:bg-gray-700 hover:text-white transition duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
