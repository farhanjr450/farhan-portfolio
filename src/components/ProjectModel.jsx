import { X, ArrowUpRight } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={22} />
        </button>

        <div className="modal-image">
          <img src={project.image} alt={project.name} />
        </div>

        <div className="modal-content">

          <span className="project-category">
            {project.category}
          </span>

          <h2 id="project-modal-title">{project.name}</h2>

          <p className="modal-overview">
            {project.overview}
          </p>

          <div className="modal-info-grid">
            <div>
              <span>MY ROLE</span>
              <h4>{project.role}</h4>
            </div>

            <div>
              <span>TIMELINE</span>
              <h4>{project.timeline}</h4>
            </div>

            <div>
              <span>TOOLS</span>
              <h4>{project.tools.join(", ")}</h4>
            </div>
          </div>

          <div className="modal-section">
            <h3>The Challenge</h3>
            <p>{project.challenge}</p>
          </div>

          <div className="modal-section">
            <h3>The Solution</h3>
            <p>{project.solution}</p>
          </div>

          <div className="modal-section">
            <h3>Key Highlights</h3>

            <ul>
              {project.highlights.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <a
            href={project.behanceLink}
            target="_blank"
            rel="noopener noreferrer"
            className="behance-button"
          >
            View Full Case Study on Behance
            <ArrowUpRight size={18} />
          </a>

        </div>
      </div>
    </div>
  );
}