import './Certifications.css';
import { FiArrowUpRight } from 'react-icons/fi';
import { CERTIFICATIONS } from '../../data/certifications';
import Reveal from '../Reveal/Reveal';

function Certifications() {
  return (
    <section id="certifications" className="certifications bg-trails">
      <Reveal variant="heading">
        <p className="certifications-eyebrow">certifications</p>
        <h2 className="certifications-title">
          Proof of <span className="highlight">practice.</span>
        </h2>
      </Reveal>

      <div className="certifications-list">
        {CERTIFICATIONS.map((certification) => (
          <Reveal key={certification.id} variant="right">
            <article className="certification">
              <span className="certification-period">
                {certification.period}
              </span>

              <div className="certification-body">
                <h3 className="certification-title">{certification.title}</h3>
                <p className="certification-issuer">{certification.issuer}</p>

                <ul className="certification-skills">
                  {certification.skills.map((skill, index) => (
                    <li key={`${skill}-${index}`}>{skill}</li>
                  ))}
                </ul>
              </div>

              {certification.url && (
                <a
                  href={certification.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-link"
                  aria-label={`View ${certification.title} credential`}
                >
                  <FiArrowUpRight size={22} />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
