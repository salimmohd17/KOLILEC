import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  MonitorPlay,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { network } from '../data/content';
import HintSection from './components/HintSection';
import MarketplaceSection from './components/MarketplaceSection';
import PageBanner from './components/PageBanner';
import SectionLabel from './components/SectionLabel';

const usageSteps = [
  {
    number: '01',
    icon: <Users size={20} />,
    title: 'Map Local Abilities',
    text: 'Skilled artisans, educators, technicians, and local enterprises across Kwale register their abilities in the Human-power Identification Network Tree.',
  },
  {
    number: '02',
    icon: <ShieldCheck size={20} />,
    title: 'Discover Verified Talent',
    text: 'Households, schools, NGOs, and businesses search HINT Connect to locate trusted, community-verified people right in their neighborhood.',
  },
  {
    number: '03',
    icon: <Sparkles size={20} />,
    title: 'Connect Directly — Zero Fees',
    text: 'Designed with Thing Designs Series, ICT Mashinani, and BMS Techs so people offer tasks and hire local services without paying middleman commissions.',
  },
];

const societalImpacts = [
  {
    icon: <TrendingUp size={20} />,
    title: 'Keeps Value Inside the Community',
    text: 'When residents hire verified neighbors instead of unknown outsiders, earnings circulate locally and strengthen household livelihoods.',
  },
  {
    icon: <Globe size={20} />,
    title: 'Makes Hidden Skills Visible',
    text: 'Talented youth and women who lack formal marketing budgets gain digital visibility and steady work opportunities.',
  },
  {
    icon: <CheckCircle2 size={20} />,
    title: 'Builds Institutional Trust',
    text: 'Schools, SHGs, and local organizations save time finding reliable technicians, trainers, and craftspeople backed by community networks.',
  },
];

const mediaShowcases = [
  {
    type: 'SCREENSHOT · DIRECTORY',
    title: 'Skill Search & Category Lookup',
    caption: 'Browse verified local artisans, ICT trainers, tailors, and community service providers by location.',
    image: '/youth influencer in the enterprenour field .jpeg',
    icon: <Smartphone size={18} />,
  },
  {
    type: 'SCREEN RECORDING · WALKTHROUGH',
    title: 'Connecting With a Verified Provider',
    caption: 'Watch how a community member locates a skilled youth provider and reaches out directly with zero platform fees.',
    image: '/call.jpeg',
    icon: <MonitorPlay size={18} />,
    isVideo: true,
  },
  {
    type: 'SCREEN RECORDING · ONBOARDING',
    title: 'Mapping Youth & SHG Talent',
    caption: 'Step-by-step demonstration of how KOLILEC facilitators register community abilities into the HINT network.',
    image: '/community arts class by the community liason.jpeg',
    icon: <MonitorPlay size={18} />,
    isVideo: true,
  },
];

export default function HintPage() {
  return (
    <>
      <PageBanner
        label="SKILLS & MARKETPLACE"
        title="Connecting local talent with"
        emphasis="HINT & Watu Wote Soko."
        description="Human-power Identification Network Tree (HINT Connect) maps verified abilities in Kwale County so anyone can discover trusted local skills and enterprises without extra fees."
        badge={{ eyebrow: 'ENTERPRISE & TECH', value: 'HINT + Soko' }}
        image="/youth influencer in the enterprenour field .jpeg"
        imageAlt="Entrepreneur showcasing local skills via HINT Connect and Watu Wote Soko"
      />

      <HintSection />

      <section className="section hint-steps-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>HOW HINT CONNECT IS USED</SectionLabel>
              <h2>
                Simple, local, and <em>fee-free.</em>
              </h2>
            </div>
            <p>
              Built with {network.partners.join(', ')} to make community skills visible,
              searchable, and immediately useful.
            </p>
          </div>
          <div className="hint-steps-grid">
            {usageSteps.map((step) => (
              <article className="hint-step-card" key={step.number}>
                <div className="hint-step-head">
                  <span>{step.number}</span>
                  <div className="hint-step-icon">{step.icon}</div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section hint-impact-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>WHY IT MATTERS</SectionLabel>
              <h2>
                Impact on <em>society &amp; local economies.</em>
              </h2>
            </div>
            <p>
              HINT Connect bridges the gap between everyday community needs and skilled neighbors
              looking for dignified work.
            </p>
          </div>
          <div className="pillars-grid">
            {societalImpacts.map((impact) => (
              <article className="pillar-card" key={impact.title}>
                <div className="pillar-top">
                  <div className="pillar-icon">{impact.icon}</div>
                </div>
                <h3>{impact.title}</h3>
                <p>{impact.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section hint-media-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>PRODUCT PREVIEW &amp; RECORDINGS</SectionLabel>
              <h2>
                See HINT Connect <em>in action.</em>
              </h2>
            </div>
            <p>
              Interface previews and screen recording walkthroughs showing how community members
              discover and connect with local talent.
            </p>
          </div>
          <div className="media-showcase-grid">
            {mediaShowcases.map((media) => (
              <article className="media-card" key={media.title}>
                <div className="media-frame">
                  <img src={media.image} alt={media.title} />
                  <div className="media-badge">
                    {media.icon}
                    <span>{media.isVideo ? 'Screen Recording Preview' : 'App Screenshot'}</span>
                  </div>
                </div>
                <div className="media-body">
                  <span className="eyebrow">{media.type}</span>
                  <h3>{media.title}</h3>
                  <p>{media.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MarketplaceSection />

      <section className="section hint-cta-decorated">
        <div className="page-width">
          <div className="decorated-call-box">
            <div className="decorated-call-copy">
              <SectionLabel light>START USING HINT CONNECT TODAY</SectionLabel>
              <h2>
                Need a trusted skill — or ready to share yours with <em>Kwale?</em>
              </h2>
              <p>
                Whether you are an artisan, youth entrepreneur, Self Help Group, school, or
                household seeking reliable services, KOLILEC coordinates access to HINT Connect at
                zero extra fee.
              </p>
              <div className="audience-tags">
                <span>Artisans &amp; Technicians</span>
                <span>Youth Entrepreneurs</span>
                <span>Schools &amp; SHGs</span>
                <span>Local Households</span>
              </div>
            </div>
            <div className="decorated-call-actions">
              <a
                className="btn btn-lime"
                href="mailto:info.kolilec.cbo@gmail.com?subject=Use%20HINT%20Connect"
              >
                <Network size={17} /> Get HINT Connect Access
              </a>
              <a className="btn btn-outline-light" href="/contact">
                Register Your Skill <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
