import { ArrowUpRight } from 'lucide-react';
import PageBanner from './components/PageBanner';
import ProgrammesSection from './components/ProgrammesSection';
import SectionLabel from './components/SectionLabel';

const programmeGallery = [
  {
    src: '/call.jpeg',
    alt: 'House of Voices Self Help Group dialogue session',
    tag: '01 · HOUSE OF VOICES',
    caption: 'Community members and Self Help Groups shaping local priorities together.',
  },
  {
    src: '/community arts class by the community liason.jpeg',
    alt: 'Artika creative youth class led by community liaison',
    tag: '02 · ARTIKA',
    caption: 'Creative arts, expression, and mentorship inside local learning institutions.',
  },
  {
    src: '/youth influencer in the enterprenour field .jpeg',
    alt: 'Youth entrepreneur building visibility through Watu Wote Soko',
    tag: '03 · WATU WOTE SOKO',
    caption: 'Young entrepreneurs showcasing products and strengthening local enterprise.',
  },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageBanner
        label="OUR PROGRAMMES"
        title="Three pathways to"
        emphasis="lasting livelihoods."
        description="Practical spaces across Kwale County where community groups lead, young people create, and local enterprises thrive."
        badge={{ eyebrow: 'CORE INITIATIVES', value: '03 Programmes' }}
        image="/community arts class by the community liason.jpeg"
        imageAlt="Community arts workshop led by KOLILEC liaison"
      />
      <ProgrammesSection />
      <section className="section gallery-section programmes-gallery">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>PROGRAMME GALLERY</SectionLabel>
              <h2>
                Seeing the work <em>in action.</em>
              </h2>
            </div>
            <p>
              Highlights from our leadership forums, Artika school sessions, and community
              enterprise mentorship across Kwale.
            </p>
          </div>
          <div className="photo-gallery-grid three-col">
            {programmeGallery.map((item) => (
              <figure className="gallery-card" key={item.tag}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  <span>{item.tag}</span>
                  <strong>{item.caption}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="page-width cta-band-inner">
          <div>
            <h2>Bring KOLILEC programmes to your school or Self Help Group.</h2>
            <p>
              Collaborate with our team to host an Artika workshop, join House of Voices, or
              showcase in Watu Wote Soko.
            </p>
          </div>
          <a className="btn btn-lime" href="/contact">
            Partner with us <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
