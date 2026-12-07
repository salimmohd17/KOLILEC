import SectionLabel from './SectionLabel';

export default function PageBanner({
  label,
  title,
  emphasis,
  description,
  badge,
  image = '/call.jpeg',
  imageAlt = 'KOLILEC community members in Kwale County',
}) {
  return (
    <section className="page-banner">
      <div className="page-width page-banner-grid">
        <div className="page-banner-copy">
          <SectionLabel>{label}</SectionLabel>
          <h1>
            {title} {emphasis && <em>{emphasis}</em>}
          </h1>
          {description && <p>{description}</p>}
          {badge && (
            <div className="page-banner-badge">
              <span>{badge.eyebrow}</span>
              <strong>{badge.value}</strong>
            </div>
          )}
        </div>
        <div className="page-banner-media">
          <div className="page-banner-frame">
            <img src={image} alt={imageAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
