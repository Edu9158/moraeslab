import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';
import { LINKS } from '../../config/links';
import { NAV_ITEMS } from '../../config/navigation';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`navbar ${isOpen ? 'navbar--open' : ''}`}>
      <a href="#home" className="navbar-logo">
        MoraesLab
      </a>

      <button
        type="button"
        className="navbar-toggle"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="nav-links"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
      </button>

      <ul id="nav-links" className="nav-links">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <a href={item.href} onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href={LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        className="navbar-action"
        aria-label="GitHub profile"
      >
        <FaGithub size={26} />
      </a>
    </nav>
  );
}

export default Navbar;
