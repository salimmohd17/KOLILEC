import { ArrowUpRight, Quote } from 'lucide-react';
import { socialChannels, testimonials } from '../data/content';
import NetworkSection from './components/NetworkSection';
import PageBanner from './components/PageBanner';
import SectionLabel from './components/SectionLabel';
import SocialIcon from './components/SocialIcon';
import StoriesSection from './components/StoriesSection';

export default function StoriesPage() {
  return (
    <>
      <PageBanner
        label="COMMUNITY VOICES & UPDATES"
        title="Stories from across"
        emphasis="Kwale County."
        description="Reflections from self-help groups, youth creators, and community leaders shaping progress on the ground."
        badge={{ eyebrow: 'SUCCESS STORIES', value: '12+ Highlights' }}
        image="/community arts class by the community liason.jpeg"
        imageAlt="Community youth arts session in Kwale"
      />
      <StoriesSection />
      <section className="section voices-archive">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <SectionLabel>ALL VOICES</SectionLabel>
              <h2>
                Perspectives that <em>guide us.</em>
              </h2>
            </div>
            <p>Read every community testimonial and leadership reflection in one place.</p>
          </div>
          <div className="voices-grid">
            {testimonials.map((item) => (
              <article className="voice-card" key={item.name}>
                <Quote size={22} />
                <blockquote>“{item.quote}”</blockquote>
                <div className="quote-person">
                  <span className="avatar">{item.name.charAt(0)}</span>
                  <div>
                    <b>{item.name}</b>
                    <small>{item.role}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <NetworkSection />
      <section className="cta-band">
        <div className="page-width cta-band-inner">
          <div>
            <h2>Follow daily community updates on social media.</h2>
            <p>
              See workshop photos, youth entrepreneur spotlights, and upcoming events on KOLILEC’s
              official channels.
            </p>
          </div>
          <div className="cta-social-actions">
            {socialChannels.map((channel) => (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime"
              >
                <SocialIcon name={channel.name} size={16} />
                <span>{channel.name}</span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
