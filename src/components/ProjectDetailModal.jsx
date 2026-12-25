/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";

export default function ProjectDetailModal({ project, onClose }) {
  const { t } = useTranslation("projectCardLabel");
  const dialog = useRef(null);
  const [showGallery, setShowGallery] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const images = project.images ?? [];
  const image = images[imageIndex];

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  function moveImage(step) {
    setImageIndex((current) => (current + step + images.length) % images.length);
  }

  function onGalleryKeyDown(event) {
    if (!showGallery || images.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    moveImage(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog surface text-ink dark:text-github-lighter"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onKeyDown={onGalleryKeyDown}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <div>
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 dark:border-github-border sm:px-6">
          <h2 id="project-dialog-title" className="text-xl font-semibold tracking-tight">{project.title}</h2>
          <button type="button" className="quiet-button" aria-label={t("close")} onClick={() => dialog.current.close()}>
            <FiX aria-hidden="true" />
          </button>
        </header>
        <div className="space-y-5 p-5 sm:px-6 sm:pb-6">
          {images.length > 0 && (
            <div className="flex gap-2">
              <button
                type="button"
                className={showGallery ? "secondary-button" : "primary-button"}
                aria-pressed={!showGallery}
                onClick={() => setShowGallery(false)}
              >
                {t("detail")}
              </button>
              <button
                type="button"
                className={showGallery ? "primary-button" : "secondary-button"}
                aria-pressed={showGallery}
                onClick={() => setShowGallery(true)}
              >
                {t("gallery")}
              </button>
            </div>
          )}
          {showGallery && image ? (
            <figure className="space-y-3">
              <img src={image.src} alt={image.description} className="mx-auto max-h-[55vh] rounded-lg object-contain" />
              <figcaption className="text-sm text-slate-600 dark:text-slate-300">{image.description}</figcaption>
              {images.length > 1 && (
                <div className="flex items-center gap-3">
                  <button type="button" className="quiet-button" aria-label={t("previousImage")} onClick={() => moveImage(-1)}>
                    <FiChevronLeft aria-hidden="true" />
                  </button>
                  <span className="text-sm text-slate-600 dark:text-slate-300">{imageIndex + 1} / {images.length}</span>
                  <button type="button" className="quiet-button" aria-label={t("nextImage")} onClick={() => moveImage(1)}>
                    <FiChevronRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </figure>
          ) : (
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <ReactMarkdown>{project.fullDescription}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
