import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SectionLabel from './SectionLabel';

const marketplaceImage = '/youth influencer in the enterprenour field .jpeg';

export default function MarketplaceSection() {
  return <section className="market-section" id="watu-wote-soko">
    <div className="page-width market-layout">
      <div className="market-image">
        <img src={marketplaceImage} alt="A community market with locally made products"/>
        <div className="market-stamp"><span>WATU WOTE</span><b>SOKO</b><small>LOCAL TALENT. SHARED VALUE.</small></div>
      </div>
      <div className="market-copy">
        <SectionLabel>COMMUNITY ENTERPRISE</SectionLabel>
        <h2>Good ideas deserve<br/>a <em>bigger market.</em></h2>
        <p>Watu Wote Soko is KOLILEC’s community marketplace designed to strengthen local livelihoods. It gives individuals and groups tools, skills, visibility, market access, and digital support to start, grow, or sustain their businesses.</p>
        <p>KOLILEC targets 30 individuals and groups to showcase their economic activities. By showcasing products, enhancing branding, and linking sellers to buyers, Watu Wote Soko helps transform small community ventures into reliable sources of income and long-term economic resilience.</p>
        <div className="market-points">
          <div><CheckCircle2/><span>Showcase local products and services</span></div>
          <div><CheckCircle2/><span>Strengthen branding and presentation</span></div>
          <div><CheckCircle2/><span>Connect community sellers with buyers</span></div>
        </div>
        <a className="text-link" href="mailto:info.kolilec.cbo@gmail.com?subject=Watu%20Wote%20Soko%20enquiry">Enquire about the marketplace <ArrowUpRight size={17}/></a>
      </div>
    </div>
  </section>;
}
