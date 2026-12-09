import './Lab.css';
import ProjectCard from '../ProjectCard/ProjectCard';
import { PROJECTS } from '../../data/projects';
import Reveal from '../Reveal/Reveal';

function Lab() {
  return (
    <section id="lab" className="lab bg-fabric">
      <Reveal direction="left">
        <h2>welcome to the restricted experimental area</h2>
      </Reveal>

      <div className="lab-grid">
        {PROJECTS.map((project) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Lab;
