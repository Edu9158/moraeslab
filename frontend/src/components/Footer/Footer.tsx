import './Footer.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { LINKS } from '../../config/links';
import { NAV_ITEMS } from '../../config/navigation';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer bg-trails">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            MoraesLab
          </a>
          <p className="footer-tagline">From physics to code.</p>
        </div>

        <ul className="footer-nav">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="footer-social">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub size={22} />
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin size={22} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Eduardo de Moraes Marinho</p>

        <a href="#home" className="footer-top-link">
          Back to top <FiArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
