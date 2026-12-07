import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { faqs } from '../../data/content';
import SectionLabel from './SectionLabel';

export default function FAQSection() {
  const [active, setActive] = useState(0);

  return <section className="section faq-section" id="faq">
    <div className="page-width faq-layout">
      <div>
        <SectionLabel>GOOD TO KNOW</SectionLabel>
        <h2>Questions are<br/><em>where it starts.</em></h2>
        <p>Want to learn more about our work, get involved or explore a partnership? Start here, then reach out to our team.</p>
        <a href="/contact" className="text-link">Talk to KOLILEC <ArrowUpRight size={16}/></a>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => <div className={`faq-item ${active === index ? 'active' : ''}`} key={question}>
          <button type="button" onClick={() => setActive(active === index ? -1 : index)} aria-expanded={active === index}>
            <span>{String(index + 1).padStart(2, '0')}</span><b>{question}</b><ChevronDown size={19}/>
          </button>
          {active === index && <p>{answer}</p>}
        </div>)}
      </div>
    </div>
  </section>;
}
