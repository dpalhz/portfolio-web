import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronUp, FaTimes } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";

const ProjectDetailModal = ({ isOpen, onClose, project }) => {
  const { t } = useTranslation("projectCardLabel");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDetail, setIsDetail] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // modal width & resizing state
  const [modalWidth, setModalWidth] = useState(600);
  const resizing = useRef({
    active: false,
    startX: 0,
    startWidth: 600,
    side: null,
  });
  const justResized = useRef(false);

  const modalRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isOpen && !isPaused && !isDetail && project) {
      timerRef.current = setTimeout(() => {
        setCurrentIndex((prev) =>
          prev === project.images.length - 1 ? 0 : prev + 1
        );
      }, 3000);
    }
    return () => clearTimeout(timerRef.current);
  }, [currentIndex, isOpen, isPaused, isDetail, project]);

  useEffect(() => {
    if (!isOpen) {
      setCurrentIndex(0);
      setIsDetail(false);
      setIsPaused(false);
    }
  }, [isOpen]);

  // global mouse handlers for resizing
  useEffect(() => {
    const onMouseMove = (e) => {
      if (!resizing.current.active) return;
      const delta = e.clientX - resizing.current.startX;
      const newWidth =
        resizing.current.startWidth +
        (resizing.current.side === "left" ? -delta : delta);
      setModalWidth(Math.max(300, Math.min(newWidth, window.innerWidth - 40)));
    };
    const onMouseUp = () => {
      if (resizing.current.active) {
        resizing.current.active = false;
        // mark that resize just happened to prevent immediate outside-close
        justResized.current = true;
        setTimeout(() => {
          justResized.current = false;
        }, 0);
      }
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const handleResizeMouseDown = (e, side) => {
    e.preventDefault();
    resizing.current = {
      active: true,
      startX: e.clientX,
      startWidth: modalWidth,
      side,
    };
  };

  const handleOutsideClick = (e) => {
    // prevent closing if currently resizing or just resized
    if (resizing.current.active || justResized.current) return;

    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  if (!isOpen || !project) return null;

  const images = project.images;
  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 bg-opacity-70 z-50 flex justify-center items-center p-4 bg-gray-600"
        onClick={handleOutsideClick}
      >
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          style={{ width: modalWidth }}
          className="relative dark:bg-gray-600 bg-white dark:text-white rounded-xl shadow-lg overflow-hidden flex flex-col"
        >
          {/* resize handles */}
          <div
            onMouseDown={(e) => handleResizeMouseDown(e, "left")}
            className="absolute left-0 top-0 h-full w-1 cursor-ew-resize z-20"
          />
          <div
            onMouseDown={(e) => handleResizeMouseDown(e, "right")}
            className="absolute right-0 top-0 h-full w-1 cursor-ew-resize z-20"
          />

          {/* image / detail area */}
          <div
            className="relative w-full h-[400px] dark:bg-gray-900 flex items-center justify-center"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              {!isDetail ? (
                <motion.div
                  key="carousel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center relative"
                >
                  <motion.img
                    src={currentImage.src}
                    alt={currentImage.description}
                    className="max-h-full max-w-full object-contain"
                  />

                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-sm md:text-base mb-3 text-white/80">
                      {currentImage.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        {images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`h-2.5 w-2.5 rounded-full transition-colors ${
                              currentIndex === idx
                                ? "bg-white"
                                : "bg-white/40 hover:bg-white/70"
                            }`}
                            aria-label={`Go to slide ${idx + 1}`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => setIsDetail(true)}
                        className="flex flex-col items-center text-white/80 hover:text-white transition-transform"
                      >
                        <FaChevronUp size={20} />
                        <span className="text-xs">{t("detail")}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full overflow-y-auto w-full"
                >
                  <div className="p-6 space-y-4 w-full">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-gray-900 dark:bg-white/10 text-white/90 text-xs font-medium px-2.5 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="prose prose-invert max-w-none">
                      <ReactMarkdown>{project.fullDescription}</ReactMarkdown>
                    </div>
                  </div>
                  <div className="mt-auto p-6 pt-0">
                    <button
                      onClick={() => setIsDetail(false)}
                      className="text-center px-4 py-2 rounded-lg transition"
                    >
                      <FaChevronUp className="inline-block rotate-180 mr-1" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-gray-600 rounded-full p-1.5 hover:bg-gray-700 transition-colors z-10"
          >
            <FaTimes className="text-white dark:text-white/90" size={18} />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

ProjectDetailModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  project: PropTypes.shape({
    images: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
      })
    ).isRequired,
    title: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    fullDescription: PropTypes.string.isRequired,
  }),
};

export default ProjectDetailModal;
