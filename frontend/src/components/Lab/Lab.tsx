import './Lab.css';
import ProjectCard from '../ProjectCard/ProjectCard';
import { PROJECTS } from '../../data/projects';
import Reveal from '../Reveal/Reveal';

function Lab() {
  return (
    <section id="lab" className="lab">
      <Reveal direction="left">
        <h2>welcome to the restricted experimental area</h2>
      </Reveal>

      <Reveal className="lab-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </Reveal>
    </section>
  );
}

export default Lab;
