import { ArrowUpRight, Eye } from "lucide-react";

export default function ProjectCard({ project, onViewDetails }) {
  return (
    <article className="project-card">

      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.name} interface preview`}
          loading="lazy"
        />

        <span className="project-number">{project.number}</span>
      </div>

      <div className="project-meta">
        <div>
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
        </div>
      </div>

      <p>{project.description}</p>

      <div className="tag-row">
        {(project.tags || []).map((tag, index) => (
          <span key={index}>{tag}</span>
        ))}
      </div>

      {/* Project actions */}
      <div className="project-actions">

        <button
          className="project-details-btn"
          onClick={() => onViewDetails(project)}
        >
          <Eye size={16} />
          View Details
        </button>

        <a
          className="project-behance-btn"
          href={project.behanceLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Behance
          <ArrowUpRight size={16} />
        </a>

      </div>

    </article>
  );
}