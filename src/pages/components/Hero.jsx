import { ArrowDown, ArrowUpRight } from 'lucide-react';
import SectionLabel from './SectionLabel';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="page-width hero-grid">
        <div className="hero-copy">
          <SectionLabel>COMMUNITY-LED · MSAMBWENI, KWALE</SectionLabel>
          <h1>
            Ideas grow when <em>people</em> are empowered.
          </h1>
          <p>
            KOLILEC brings youth, women, and grassroots groups together through literacy,
            creative expression, and local enterprise to build a more resilient Kwale County.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/programmes">
              Explore our work <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href="/about">
              Discover KOLILEC <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span>Est. 2019</span>
            <span>·</span>
            <span>An Informed Society for Sustainable Growth</span>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-frame">
            <img
              src="/youth influencer in the enterprenour field .jpeg"
              alt="Young entrepreneur in Kwale County"
            />
          </div>
          <div className="hero-badge">
            <strong>Kwale County</strong>
            <span>Youth &amp; Enterprise</span>
          </div>
        </div>
      </div>
    </section>
  );
}
