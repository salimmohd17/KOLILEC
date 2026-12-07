import { programs } from '../../data/content';
import SectionLabel from './SectionLabel';
import ProgramCard from './ProgramCard';

export default function ProgrammesSection() {
  return <section className="section programmes-section" id="programmes">
    <div className="page-width">
      <div className="section-heading">
        <div>
          <SectionLabel>OUR PROGRAMMES</SectionLabel>
          <h2>Three pathways.<br/><em>One shared future.</em></h2>
        </div>
        <p>We create practical spaces for people to be heard, express their potential and build livelihoods that last.</p>
      </div>
      <div className="program-grid">
        {programs.map((program) => <ProgramCard key={program.name} program={program}/>)}
      </div>
    </div>
  </section>;
}
