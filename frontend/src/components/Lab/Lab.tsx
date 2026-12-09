import './Lab.css';
import ProjectCard from '../ProjectCard/ProjectCard';
import { PROJECTS } from '../../data/projects';
import Reveal from '../Reveal/Reveal';

function Lab() {
  return (
    <section id="lab" className="lab bg-fabric">
      <Reveal variant="heading">
        <p className="lab-eyebrow">the lab</p>
        <h2 className="lab-title">
          Welcome to the restricted{' '}
          <span className="highlight">experimental</span> area.
        </h2>
      </Reveal>

      <div className="lab-grid">
        {PROJECTS.map((project, index) => (
          <Reveal
            key={project.slug}
            variant="tilt"
            index={index}
            className="lab-grid-item"
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Lab;
