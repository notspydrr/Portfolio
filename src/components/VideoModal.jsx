import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

export default function VideoModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="video-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="video-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="video-modal__head">
              <div>
                <span className="eyebrow mono">{item.categoryLabel || "SHOWREEL"}</span>
                <h2 id="video-modal-title">{item.title}</h2>
              </div>
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close video">
                <X size={20} />
              </button>
            </div>
            <div className="video-modal__screen">
              {item.videoUrl ? (
                <video src={item.videoUrl} poster={item.thumbnail || item.poster} controls playsInline preload="metadata">
                  Your browser does not support HTML video.
                </video>
              ) : (
                <div className="video-modal__placeholder" style={{ backgroundImage: "linear-gradient(180deg, rgba(8,8,8,.10), rgba(8,8,8,.58)), url(" + (item.thumbnail || item.poster) + ")" }}>
                  <span className="video-modal__placeholder-mark">F/F</span>
                  <span className="eyebrow mono">SAMPLE REEL / VIDEO NOT CONNECTED</span>
                  <p>Add an MP4 URL to <code>{item.id ? "src/data/projects.js" : "src/data/siteConfig.js"}</code> to enable playback.</p>
                </div>
              )}
            </div>
            {item.description && <p className="video-modal__description">{item.description}</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
