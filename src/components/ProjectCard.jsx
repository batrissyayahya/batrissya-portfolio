import { motion } from 'framer-motion'
import './ProjectCard.css'

function ProjectCard({
  title,
  category,
  status,
  description,
  technologies,
  image,
  githubUrl,
  liveUrl,
}) {
  return (
    <motion.article
      className="project-card"
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
        ease: 'easeOut',
      }}
    >
      <div className="project-card-image-wrapper">

        {image ? (
          <img
            className="project-card-image"
            src={image}
            alt={`${title} project preview`}
          />
        ) : (
          <div className="project-card-placeholder">
            <span>{category}</span>
          </div>
        )}

        <span className="project-category">
          {category}
        </span>

      </div>

      <div className="project-card-content">

        {/* Status */}
        {status && (
          <div
            className={`project-status ${
              status === 'Ongoing'
                ? 'project-status-ongoing'
                : 'project-status-completed'
            }`}
          >
            <span className="status-dot"></span>
            {status}
          </div>
        )}

        <h3 className="project-title">
          {title}
        </h3>

        <p className="project-description">
          {description}
        </p>

        <div className="project-technologies">
          {technologies.map((technology) => (
            <span
              className="project-technology"
              key={technology}
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="project-links">

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${title} GitHub repository`}
            >
              GitHub ↗
            </a>
          ) : (
            <span className="project-link-disabled">
              GitHub coming soon
            </span>
          )}

          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${title} live website`}
            >
              Live Website
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className="project-link-disabled">
              Live website coming soon
            </span>
          )}

        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard