import './ProjectCard.css';
import { STATUS_LABELS, type Project } from '../../data/projects';

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <span
        className={`project-card-status project-card-status--${project.status}`}
      >
        {STATUS_LABELS[project.status]}
      </span>

      <h3 className="project-card-title">{project.title}</h3>

      <p className="project-card-description">{project.description}</p>

      <ul className="project-card-tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}

export default ProjectCard;
