import AboutSection from './components/AboutSection';
import ImpactStrip from './components/ImpactStrip';
import NetworkSection from './components/NetworkSection';
import PageBanner from './components/PageBanner';
import SectionLabel from './components/SectionLabel';
import TeamSection from './components/TeamSection';

const milestones = [
  {
    year: '2019',
    title: "The Dream Makers' Platform",
    text: 'Started as a grassroots youth initiative in Msambweni bringing young people together around creative learning and dialogue.',
  },
  {
    year: '2024',
    title: 'KOLILEC CBO Established',
    text: 'Evolved into Kwale Open Literacy, Innovation and Livelihood Empowerment CBO with structured community programmes.',
  },
  {
    year: 'Today',
    title: 'County-Wide Empowerment',
    text: 'Partnering with SHGs, schools, and local entrepreneurs across Kwale through House of Voices, Artika, Watu Wote Soko, and HINT.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        label="WHO WE ARE"
        title="Community-led growth rooted in"
        emphasis="Kwale."
        description="Kwale Open Literacy, Innovation and Livelihood Empowerment CBO champions literacy, creative problem solving, and sustainable livelihoods."
        badge={{ eyebrow: 'ESTABLISHED', value: '2019 — 2024+' }}
        image="/call.jpeg"
        imageAlt="KOLILEC team and community dialogue in Msambweni"
      />
      <ImpactStrip />
      <section className="section journey-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>OUR JOURNEY</SectionLabel>
              <h2>
                From grassroots spark to <em>collective impact.</em>
              </h2>
            </div>
            <p>
              How an informal youth movement grew into a structured community organization serving
              Msambweni and beyond.
            </p>
          </div>
          <div className="journey-grid">
            {milestones.map((item) => (
              <article className="journey-card" key={item.year}>
                <span className="journey-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <AboutSection />
      <NetworkSection />
      <TeamSection />
    </>
  );
}
