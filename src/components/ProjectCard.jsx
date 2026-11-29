import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";

export default function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article
      className={"project-card project-card--" + project.shape}
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18, scale: 0.98 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.055, 0.22), ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        className="project-card__button"
        onClick={() => onOpen(project)}
        aria-label={"Open " + project.title + " project"}
      >
        <div className="project-card__media">
          <img src={project.thumbnail} alt={project.title + " concept artwork placeholder"} loading="lazy" width="1280" height="800" />
          <div className="project-card__shade" />
          <div className="project-card__topline">
            <span className="project-card__tag">{project.categoryLabel}</span>
            <span className="project-card__index mono">0{index + 1}</span>
          </div>
          <motion.span className="project-card__play" whileHover={{ scale: 1.08 }} aria-hidden="true">
            <Play size={16} fill="currentColor" />
          </motion.span>
          <div className="project-card__copy">
            <p className="project-card__description">{project.description}</p>
            <div className="project-card__title-row">
              <h3>{project.title}</h3>
              <span className="project-card__arrow"><ArrowUpRight size={19} /></span>
            </div>
          </div>
        </div>
        <div className="project-card__meta">
          <span>{project.categoryLabel}</span>
          <span className="mono">{project.year}</span>
        </div>
      </button>
    </motion.article>
  );
}
