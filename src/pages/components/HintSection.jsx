import { Handshake, Network, Search, Store, Users } from 'lucide-react';
import { hintDescription } from '../../data/content';
import SectionLabel from './SectionLabel';

const hintNodes = [
  { className: 'node-a', icon: <Users/>, label: 'People' },
  { className: 'node-b', icon: <Store/>, label: 'Businesses' },
  { className: 'node-c', icon: <Handshake/>, label: 'Institutions' },
  { className: 'node-d', icon: <Search/>, label: 'Find a skill' },
];

export default function HintSection() {
  return <section className="hint-section" id="hint">
    <div className="hint-pattern"/>
    <div className="page-width hint-layout">
      <div>
        <SectionLabel light>PEOPLE. SKILLS. CONNECTIONS.</SectionLabel>
        <h2>The right skill<br/>can change a <em>day.</em><br/>The right link can<br/>change a future.</h2>
        <p>{hintDescription}</p>
        <a className="btn btn-lime" href="mailto:info.kolilec.cbo@gmail.com?subject=HINT%20Connect%20enquiry">HINT CONNECT <Network size={17}/></a>
        <small className="hint-disclaimer">HINT Connect access and directory availability are coordinated by KOLILEC. Contact the team for current access details.</small>
      </div>
      <div className="hint-graphic" aria-label="HINT Connect links people with businesses and institutions">
        <div className="hint-orbit orbit-one"/>
        <div className="hint-orbit orbit-two"/>
        <div className="hint-center"><Network size={38}/><b>HINT</b><span>CONNECT</span></div>
        {hintNodes.map((node) => <div className={`hint-node ${node.className}`} key={node.label}>{node.icon}<span>{node.label}</span></div>)}
      </div>
    </div>
  </section>;
}
