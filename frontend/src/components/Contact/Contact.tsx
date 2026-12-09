import './Contact.css';
import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { LINKS } from '../../config/links';
import Reveal from '../Reveal/Reveal';

type ContactChannel = {
  label: string;
  handle: string;
  href: string;
  Icon: IconType;
};

const CHANNELS: ContactChannel[] = [
  {
    label: 'LinkedIn',
    handle: 'Eduardo Moraes',
    href: LINKS.linkedin,
    Icon: FaLinkedin,
  },
  {
    label: 'GitHub',
    handle: '@Edu9158',
    href: LINKS.github,
    Icon: FaGithub,
  },
];

function Contact() {
  return (
    <section id="contact" className="contact bg-fabric">
      <Reveal variant="heading">
        <p className="contact-eyebrow">contact</p>
        <h2 className="contact-title">
          Let&apos;s build something{' '}
          <span className="highlight">together.</span>
        </h2>
        <p className="contact-subtitle">
          Open to junior roles, internships, collaborations and good
          conversations about code — or physics.
        </p>
      </Reveal>

      <div className="contact-channels">
        {CHANNELS.map(({ label, handle, href, Icon }, index) => (
          <Reveal key={label} variant="zoom" index={index}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <Icon size={28} className="contact-channel-icon" />

              <span className="contact-channel-text">
                <span className="contact-channel-label">{label}</span>
                <span className="contact-channel-handle">{handle}</span>
              </span>

              <FiArrowUpRight size={22} className="contact-channel-arrow" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Contact;
