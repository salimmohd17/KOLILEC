import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function ProgramCard({ program }) {
  return <article className="program-card">
    <div className="program-image">
      <img src={program.image} alt=""/>
      <span className="program-number">{program.number}</span>
      <span className="program-arrow"><ArrowUpRight/></span>
    </div>
    <div className="program-content">
      <span className="eyebrow">{program.type}</span>
      <h3>{program.name}</h3>
      <p className="program-summary">{program.summary}</p>
      <details>
        <summary>Explore programme <ArrowDown size={15}/></summary>
        <p>{program.detail}</p>
      </details>
    </div>
  </article>;
}
