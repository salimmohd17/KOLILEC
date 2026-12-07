import { ArrowUpRight, BookOpen, Compass, HeartHandshake, Lightbulb, Sparkles, Users } from 'lucide-react';
import { organization, socialChannels } from '../data/content';
import Hero from './components/Hero';
import SectionLabel from './components/SectionLabel';
import SocialIcon from './components/SocialIcon';

const pillars = [
  {
    number: '01',
    icon: <BookOpen size={20} />,
    title: 'Open Literacy & Knowledge',
    text: 'Equipping youth, women, and community groups across Msambweni with practical literacy, civic awareness, and digital fluency.',
  },
  {
    number: '02',
    icon: <Users size={20} />,
    title: 'Grassroots Leadership',
    text: 'Strengthening Self Help Groups and local youth voices so community members co-design solutions to local challenges.',
  },
  {
    number: '03',
    icon: <Lightbulb size={20} />,
    title: 'Creative & Sustainable Enterprise',
    text: 'Turning talent in arts, crafts, and local services into resilient livelihoods connected directly to buyers.',
  },
];

const homeGallery = [
  {
    src: '/youth influencer in the enterprenour field .jpeg',
    alt: 'Youth entrepreneur showcasing local enterprise in Kwale',
    tag: 'ENTERPRISE · KWALE',
    title: 'Youth Innovation & Self-Reliance',
    wide: true,
  },
  {
    src: '/call.jpeg',
    alt: 'Community dialogue session led by KOLILEC',
    tag: 'DIALOGUE · MSAMBWENI',
    title: 'Collaborative Community Planning',
    wide: false,
  },
  {
    src: '/community arts class by the community liason.jpeg',
    alt: 'Community arts class facilitated by community liaison',
    tag: 'ARTIKA · SCHOOLS',
    title: 'Creative Expression & Healing',
    wide: false,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section home-feature">
        <div className="page-width home-feature-grid">
          <div className="home-collage">
            <figure className="collage-card">
              <img src="/call.jpeg" alt="Community dialogue and collaboration in Kwale" />
              <figcaption>Community Dialogue · Msambweni</figcaption>
            </figure>
            <figure className="collage-card offset">
              <img
                src="/community arts class by the community liason.jpeg"
                alt="Community arts class led by community liaison"
              />
              <figcaption>Creative Youth Expression · Artika</figcaption>
            </figure>
          </div>
          <div className="home-feature-copy">
            <SectionLabel>WHY WE EXIST</SectionLabel>
            <h2>
              Rooted in <em>local knowledge.</em> Built for lasting change.
            </h2>
            <p className="lead">{organization.vision}</p>
            <p>
              {organization.mission} Working across Msambweni and Kwale County, KOLILEC equips youth,
              women, and self-help groups with practical tools in literacy, arts, technology, and
              entrepreneurship.
            </p>
            <div className="home-social-row">
              <a className="btn btn-primary" href="/about">
                Read our full story <ArrowUpRight size={17} />
              </a>
              <div className="home-socials">
                {socialChannels.map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <SocialIcon name={channel.name} size={15} />
                    <span>{channel.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-pillars">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>HOW CHANGE HAPPENS</SectionLabel>
              <h2>
                Three pillars guiding <em>every initiative.</em>
              </h2>
            </div>
            <p>
              From grassroots dialogues to creative workshops and digital directories, every effort
              centers on people thriving where they live.
            </p>
          </div>
          <div className="pillars-grid">
            {pillars.map((pillar) => (
              <article className="pillar-card" key={pillar.number}>
                <div className="pillar-top">
                  <span className="pillar-num">{pillar.number}</span>
                  <div className="pillar-icon">{pillar.icon}</div>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>IN THE FIELD</SectionLabel>
              <h2>
                Moments from <em>Msambweni &amp; Kwale.</em>
              </h2>
            </div>
            <p>
              Real snapshots from workshops, creative classrooms, and youth enterprise spaces
              across our community.
            </p>
          </div>
          <div className="photo-gallery-grid">
            {homeGallery.map((photo) => (
              <figure
                className={photo.wide ? 'gallery-card wide' : 'gallery-card'}
                key={photo.title}
              >
                <img src={photo.src} alt={photo.alt} />
                <figcaption>
                  <span>{photo.tag}</span>
                  <strong>{photo.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band home-join-band">
        <div className="page-width cta-band-inner">
          <div>
            <SectionLabel light>JOIN THE MOVEMENT</SectionLabel>
            <h2>Work alongside communities shaping Kwale’s future.</h2>
            <p>
              Partner with KOLILEC, volunteer your skills in our workshops, or explore HINT Connect
              and our community programmes.
            </p>
          </div>
          <div className="cta-social-actions">
            <a className="btn btn-lime" href="/programmes">
              <Sparkles size={16} /> Explore Programmes
            </a>
            <a className="btn btn-outline-light" href="/contact">
              <HeartHandshake size={16} /> Partner with us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
