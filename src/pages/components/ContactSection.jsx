import { Mail, MapPin, Phone } from 'lucide-react';
import { organization, socialChannels } from '../../data/content';
import ContactForm from './ContactForm';
import OfficeHours from './OfficeHours';
import SectionLabel from './SectionLabel';
import SocialIcon from './SocialIcon';

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="page-width contact-layout">
        <div className="contact-copy">
          <SectionLabel light>LET'S MAKE SOMETHING POSSIBLE</SectionLabel>
          <h2>
            Every lasting change
            <br />
            starts with a <em>conversation.</em>
          </h2>
          <p>
            Whether you are a community group, volunteer, entrepreneur or potential partner, we
            would like to hear from you.
          </p>
          <div className="contact-details">
            <a href={`mailto:${organization.contact.email}`}>
              <Mail />
              <span>
                <small>EMAIL US</small>
                {organization.contact.email}
              </span>
            </a>
            <a href="tel:+254741275480">
              <Phone />
              <span>
                <small>PHONE</small>
                {organization.contact.phone}
              </span>
            </a>
            <div>
              <MapPin />
              <span>
                <small>LOCATION</small>
                {organization.contact.location} County, Kenya
              </span>
            </div>
            {socialChannels.map((channel) => (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name={channel.name} size={18} />
                <span>
                  <small>SOCIAL</small>
                  {channel.name}
                </span>
              </a>
            ))}
          </div>
          <OfficeHours />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
