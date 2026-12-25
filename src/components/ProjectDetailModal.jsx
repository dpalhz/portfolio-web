import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaChevronUp, FaTimes } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";

const ProjectDetailModal = ({ isOpen, onClose, project }) => {
  const { t } = useTranslation("projectCardLabel");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDetail, setIsDetail] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const images = project?.images || [];
  const imageCount = images.length;
  const hasImages = imageCount > 0;
  const showDetails = isDetail || !hasImages;

  useEffect(() => {
    if (!isOpen || !hasImages || isPaused || isDetail) return undefined;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
    }, 3200);

    return () => clearTimeout(timer);
  }, [currentIndex, isOpen, isPaused, isDetail, hasImages, imageCount]);

  useEffect(() => {
    if (!isOpen) {
      setCurrentIndex(0);
      setIsDetail(false);
      setIsPaused(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (!hasImages || isDetail) return;

      if (event.key === "ArrowRight") {
        setCurrentIndex((prev) =>
          prev === imageCount - 1 ? 0 : prev + 1
        );
      }

      if (event.key === "ArrowLeft") {
        setCurrentIndex((prev) =>
          prev === 0 ? imageCount - 1 : prev - 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, hasImages, isDetail, imageCount]);

  if (!isOpen || !project) return null;

  const currentImage = hasImages ? images[currentIndex] : null;

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 !m-0 bg-github-ink/70 backdrop-blur-sm p-4 md:p-6 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 12 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl h-[min(88vh,860px)] rounded-3xl border border-github-border/70 bg-white dark:bg-github-surface text-github-ink dark:text-white shadow-github-card overflow-hidden flex flex-col"
        >
          <header className="flex items-center justify-between gap-4 border-b border-github-border/60 px-5 md:px-6 py-4 bg-white/90 dark:bg-github-surface/90 backdrop-blur">
            <div className="min-w-0">
              <h3 className="text-lg md:text-xl font-semibold truncate">{project.title}</h3>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-300 mt-0.5">
                {project.year ?? project.devTime}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {hasImages && (
                <button
                  onClick={() => setIsDetail(false)}
                  className={`rounded-xl px-3 py-2 text-xs md:text-sm font-medium transition ${
                    !showDetails
                      ? "bg-github-ink text-white dark:bg-white dark:text-github-ink"
                      : "border border-github-border/70 text-gray-600 dark:text-gray-300"
                  }`}
                >
                  Preview
                </button>
              )}
              <button
                onClick={() => setIsDetail(true)}
                className={`rounded-xl px-3 py-2 text-xs md:text-sm font-medium transition ${
                  showDetails
                    ? "bg-github-ink text-white dark:bg-white dark:text-github-ink"
                    : "border border-github-border/70 text-gray-600 dark:text-gray-300"
                }`}
              >
                {t("detail")}
              </button>
              <button
                onClick={onClose}
                className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-github-border/70 text-gray-600 hover:text-github-ink hover:border-github-accent dark:text-gray-300 dark:hover:text-white"
              >
                <FaTimes size={16} />
              </button>
            </div>
          </header>

          <div
            className="relative flex-1 min-h-0 bg-gradient-to-b from-gray-50 to-white dark:from-github-dark dark:to-github-surface"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              {!showDetails ? (
                <motion.div
                  key="carousel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center relative"
                >
                  {hasImages && currentImage ? (
                    <>
                      <motion.img
                        src={currentImage.src}
                        alt={currentImage.description}
                        className="max-h-full max-w-full object-contain px-4 md:px-8 py-6"
                      />

                      {imageCount > 1 && (
                        <>
                          <button
                            onClick={goToPrevious}
                            className="absolute left-4 md:left-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-github-ink/70 text-white backdrop-blur border border-white/30 hover:bg-github-ink"
                            aria-label="Previous screenshot"
                          >
                            <FaChevronLeft size={14} />
                          </button>
                          <button
                            onClick={goToNext}
                            className="absolute right-4 md:right-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-github-ink/70 text-white backdrop-blur border border-white/30 hover:bg-github-ink"
                            aria-label="Next screenshot"
                          >
                            <FaChevronRight size={14} />
                          </button>
                        </>
                      )}

                      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 bg-gradient-to-t from-black/80 via-black/45 to-transparent">
                        <p className="text-sm md:text-base text-white/90 mb-3 line-clamp-2">
                          {currentImage.description}
                        </p>
                        <div className="flex justify-between items-center gap-3">
                          <div className="flex gap-2">
                            {images.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                                  currentIndex === idx
                                    ? "bg-white"
                                    : "bg-white/45 hover:bg-white/80"
                                }`}
                                aria-label={`Go to slide ${idx + 1}`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-white/80">
                            {currentIndex + 1} / {imageCount}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center px-6">
                      <p className="text-gray-600 dark:text-gray-300">No screenshot available.</p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full overflow-y-auto"
                >
                  <div className="p-5 md:p-7 space-y-5 w-full">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-github-border/70 bg-white/80 dark:bg-github-card px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="prose dark:prose-invert max-w-none prose-headings:mb-3 prose-p:leading-relaxed">
                      <ReactMarkdown>{project.fullDescription}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <footer className="border-t border-github-border/60 px-5 md:px-6 py-3 flex items-center justify-between bg-white/90 dark:bg-github-surface/90">
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-300">
              Press <kbd className="rounded border border-github-border/70 px-1.5 py-0.5 text-xs">Esc</kbd> to close
            </p>
            {!isDetail && hasImages && (
              <button
                onClick={() => setIsDetail(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-github-border/70 px-3 py-2 text-xs md:text-sm font-medium text-gray-700 transition hover:border-github-accent dark:text-gray-200"
              >
                <FaChevronUp size={12} />
                {t("detail")}
              </button>
            )}
          </footer>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

ProjectDetailModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  project: PropTypes.shape({
    devTime: PropTypes.string,
    year: PropTypes.string,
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
