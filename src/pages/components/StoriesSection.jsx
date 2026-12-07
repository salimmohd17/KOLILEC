import { useEffect, useState } from 'react';
import { Quote, ArrowUpRight } from 'lucide-react';
import { testimonials } from '../../data/content';
import SectionLabel from './SectionLabel';

const storyPhoto = '/community arts class by the community liason.jpeg';

export default function StoriesSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const story = testimonials[active];

  return <section className="section stories-section" id="stories">
    <div className="page-width">
      <div className="section-heading">
        <div>
          <SectionLabel>VOICES FROM THE COMMUNITY</SectionLabel>
          <h2>Progress has a<br/><em>human face.</em></h2>
        </div>
        <p>Behind every programme are people with ideas, skills and ambitions. Their voices remind us why community-led work matters.</p>
      </div>
      <p className="testimonial-notice">Mohamed's quote is from the supplied site content. Team-named demo quotes are marked; replace them with approved testimonials before publishing.</p>
      <div className="story-grid">
        <article className="quote-card testimonial-card" key={story.name} aria-live="polite">
          <Quote size={31}/>
          <blockquote>“{story.quote}”</blockquote>
          <div className="quote-person">
            <span className="avatar">{story.name.charAt(0)}</span>
            <div><b>{story.name}</b><small>{story.role}</small></div>
          </div>
          <span className="quote-index">{String(active + 1).padStart(2, '0')} / {story.demo === false ? 'COMMUNITY VOICE' : 'SAMPLE TESTIMONIAL'}</span>
        </article>
        <article className="story-image-card">
          <img src={storyPhoto} alt="People sharing ideas at a community gathering"/>
          <div className="story-image-overlay"><span>THE KOLILEC APPROACH</span><b>Listen first.<br/>Build together.</b></div>
        </article>
        <article className="story-side">
          <span className="eyebrow">A COMMUNITY-LED MODEL</span>
          <h3>Not solutions delivered to people. Solutions shaped with people.</h3>
          <p>From grassroots dialogue to creative expression and enterprise, our work begins by listening to what communities know, need and want to build.</p>
          <a href="/contact" className="text-link">Share your story <ArrowUpRight size={16}/></a>
        </article>
      </div>
    </div>
  </section>;
}
