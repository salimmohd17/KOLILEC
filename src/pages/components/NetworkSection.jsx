import { GraduationCap, Handshake, Store, Users } from 'lucide-react';
import { network } from '../../data/content';
import SectionLabel from './SectionLabel';

const networkGroups = [
  'Underserved communities',
  'Youth and women',
  'Grassroots movements and SHGs',
  'Learning institutions',
];

const partnerItems = [
  {
    name: 'ICT Mashinani',
    role: 'Digital Innovation Partner',
    logo: '/ict-mashinani-logo.png',
  },
  {
    name: 'Thing Designs Series',
    role: 'HINT Technical Partner',
    logo: '/bms-techs-logo.jpg',
  },
  {
    name: 'BMS Techs',
    role: 'Technology Partner',
    logo: '/bms-techs-logo.jpg',
  },
  {
    name: 'ICT Mashinani',
    role: 'Digital Innovation Partner',
    logo: '/ict-mashinani-logo.png',
  },
  {
    name: 'Thing Designs Series',
    role: 'HINT Technical Partner',
    logo: '/bms-techs-logo.jpg',
  },
  {
    name: 'BMS Techs',
    role: 'Technology Partner',
    logo: '/bms-techs-logo.jpg',
  },
];

export default function NetworkSection() {
  return (
    <section className="network-section" id="network">
      <div className="page-width">
        <div className="network-heading">
          <SectionLabel>THE NETWORK</SectionLabel>
          <h2>Connected by local knowledge.</h2>
          <p>{network.description}</p>
        </div>
        <div className="network-grid">
          {networkGroups.map((group) => (
            <div className="network-card" key={group}>
              {group}
            </div>
          ))}
        </div>
        <div className="partners-marquee-wrap">
          <span className="partners-label">{network.partnerContext}</span>
          <div className="partners-marquee" aria-label="KOLILEC partners">
            <div className="partners-track">
              {[0, 1].map((copy) => (
                <div className="partners-group" key={copy} aria-hidden={copy === 1}>
                  {partnerItems.map((partner) => (
                    <div className="partner-pill" key={`${copy}-${partner.name}`}>
                      <span className="partner-icon">
                        {partner.logo ? (
                          <img
                            src={partner.logo}
                            alt={`${partner.name} logo`}
                            className="partner-logo-img"
                          />
                        ) : (
                          partner.icon
                        )}
                      </span>
                      <div>
                        <strong>{partner.name}</strong>
                        <small>{partner.role}</small>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
