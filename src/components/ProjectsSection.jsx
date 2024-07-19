/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

const ProjectCard = ({ project }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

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
            <p>Build with: {project.buildWith.join(", ")}</p>
            <p>Year: {project.year}</p>
            <p>Development Time: {project.devTime} days</p>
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

const ProjectsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  const projects = [
    {
      name: "Project 1",
      images: ["project-1.png", "project-3.png", "project-1.png"],
      buildWith: ["React", "Node.js", "MongoDB"],
      year: 2023,
      devTime: 30,
      github: "https://github.com/yourrepo/project1",
      liveDemo: "https://yourliveproject1.com",
    },

    {
      name: "Project 2",
      images: ["project-2.png", "project-1.png", "project-3.png"],
      buildWith: ["Vue", "Express", "MySQL"],
      year: 2022,
      devTime: 45,
      github: "https://github.com/yourrepo/project2",
      liveDemo: "https://yourliveproject2.com",
    },
    // Add more projects as needed
  ];

  return (
    <section id="projects" className="relative items-center py-20 mt-10 px-10">
      <header
        className={`flex flex-col items-center mb-10 ${
          inView ? "fadeInOne" : ""
        }`}
        ref={ref}
      >
        <p className="text-gray-600">Browse My Recent</p>
        <h1 className="md:text-5xl text-3xl font-semibold nav-link">
          Projects
        </h1>
      </header>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
