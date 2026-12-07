import { team } from '../../data/content';
import SectionLabel from './SectionLabel';
import TeamMemberCard from './TeamMemberCard';

export default function TeamSection() {
  return <section className="team-section" id="team">
    <div className="page-width">
      <div className="team-heading">
        <div>
          <SectionLabel light>THE PEOPLE BEHIND THE WORK</SectionLabel>
          <h2>Led by people.<br/><em>Grounded in purpose.</em></h2>
        </div>
        <p>Our team brings together programme leadership, gender inclusion, enterprise, technology and operational stewardship.</p>
      </div>
      <div className="team-grid">
        {team.map((member, index) => <TeamMemberCard key={member[0]} member={member} index={index}/>)}
      </div>
    </div>
  </section>;
}
