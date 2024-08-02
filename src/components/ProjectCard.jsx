/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";

const ProjectCard = ({ project }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  const { t } = useTranslation("project");

  const [hovered, setHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const intervalRef = useRef(null);

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  useEffect(() => {
    const startInterval = () => {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex(
          (prevIndex) => (prevIndex + 1) % project.images.length
        );
      }, 2000); // Ganti gambar setiap 2 detik

      setCurrentImageIndex(0);
    };
    startInterval();

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [project.images]);

  return (
    <div
      ref={ref}
      className={`relative border p-5 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 ${
        inView ? "fadeInOne" : ""
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative">
        <img
          src={project.images[currentImageIndex]}
          alt={`${project.name} ${currentImageIndex + 1}`}
          className="rounded-xl mb-5 w-full object-cover h-80"
        />
        {hovered && (
          <div className="text-white absolute inset-0 bg-gray-600 bg-opacity-70 p-5 flex flex-col justify-end items-left transition-opacity duration-300 animate-slide-in rounded-xl">
            <p>
              {t("buildWith")}: {project.buildWith.join(", ")}
            </p>
            <p>
              {t("year")}: {project.year}
            </p>
            <p>
              {t("developmentTime")}: {project.devTime} {t("days")}
            </p>
          </div>
        )}
      </div>
      <h2 className="text-3xl font-bold mb-2 text-center">{project.name}</h2>
      <div className="flex justify-center gap-5 mt-5">
        <a
          href={project.github}
          className="text-gray-900 border-gray-950 border py-2 px-4 rounded-xl hover:bg-gray-950 hover:text-white transition duration-300"
        >
          GitHub
        </a>
        <a
          href={project.liveDemo}
          className="text-gray-900 border-gray-950 border py-2 px-4 rounded-xl hover:bg-gray-950 hover:text-white transition duration-300"
        >
          Live Demo
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
