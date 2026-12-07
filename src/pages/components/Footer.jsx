import { ArrowUpRight } from 'lucide-react';
import { organization, socialChannels } from '../../data/content';
import SocialIcon from './SocialIcon';

const navLinks = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Programs', '/programmes'],
  ['HINT Connect', '/hint'],
  ['Stories', '/stories'],
  ['Contact', '/contact'],
];

export default function Footer() {
  const privacyRequest = `mailto:${organization.contact.email}?subject=Privacy%20policy%20request`;
  const legalRequest = `mailto:${organization.contact.email}?subject=Legal%20notice%20request`;

  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="brand brand-footer" aria-label="KOLILEC home">
              <img
                className="brand-logo"
                src="/logo.png"
                alt="KOLILEC — An Informed Society for Sustainable Growth"
              />
            </a>
            <p>KOLILEC - Empowering Youth and Women through Literacy, Innovation, and Livelihood.</p>
          </div>
          <div>
            <span className="footer-title">NAVIGATION</span>
            {navLinks.map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <span className="footer-title">CONTACT</span>
            <a href={`mailto:${organization.contact.email}`}>{organization.contact.email}</a>
            <a href="tel:+254741275480">{organization.contact.phone}</a>
            <span>{organization.contact.location} County, Kenya</span>
          </div>
          <div>
            <span className="footer-title">SOCIAL MEDIA</span>
            {socialChannels.map((channel) => (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <SocialIcon name={channel.name} size={14} />
                <span>{channel.name}</span>
              </a>
            ))}
            <span className="footer-title footer-legal-title">LEGAL</span>
            <a href={legalRequest}>Legal Notice</a>
            <a href={privacyRequest}>Privacy Policy</a>
          </div>
          <div className="footer-cta">
            <span className="footer-title">BE PART OF THE STORY</span>
            <h3>
              Good things grow
              <br />
              when we grow together.
            </h3>
            <a href="/contact" className="footer-link">
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} KOLILEC. All rights reserved.</span>
          <span>{organization.motto.toUpperCase()}</span>
          <a href={privacyRequest}>Privacy enquiries</a>
          <a
            className="footer-credit"
            href="https://bms-techs.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Developed by BMS TECHS <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
