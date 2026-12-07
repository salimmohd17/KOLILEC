import { ArrowUpRight, Handshake, Lightbulb, Users } from 'lucide-react';
import { organization, values } from '../../data/content';
import SectionLabel from './SectionLabel';
import ValueCard from './ValueCard';

const valueIcons = {
  Accountability: <Handshake/>,
  Diversity: <Users/>,
  Innovation: <Lightbulb/>,
};

const communityPhoto = '/call.jpeg';

export default function AboutSection() {
  return <section className="section about-section" id="about">
    <div className="page-width about-layout">
      <div className="about-visual">
        <img src={communityPhoto} alt="Community members collaborating in a group"/>
        <div className="image-caption">
          <span>COMMUNITY IS THE STARTING POINT</span>
          <b>Local knowledge.<br/>Collective progress.</b>
        </div>
        <div className="since-card"><strong>2019</strong><span>Our journey began<br/>as The Dream Makers' Platform</span></div>
      </div>
      <div className="about-copy">
        <SectionLabel>WHO WE ARE</SectionLabel>
        <h2>Change begins with<br/><em>what communities</em><br/>already know.</h2>
        <p className="lead">{organization.about}</p>
        <p>{organization.history}</p>
        <h3 className="schematics-title">Our Schematics</h3>
        <div className="vision-mission">
          <div><span>OUR VISION</span><p>{organization.vision}</p></div>
          <div><span>OUR MISSION</span><p>{organization.mission}</p></div>
          <div><span>OUR MOTTO</span><p>{organization.motto}</p></div>
        </div>
        <a className="text-link" href="/programmes">Discover our approach <ArrowUpRight size={17}/></a>
      </div>
    </div>
    <div className="page-width values-row">
      {values.map((value, index) => <ValueCard key={value.name} value={value} index={index} icon={valueIcons[value.name]}/>)}
    </div>
  </section>;
}
