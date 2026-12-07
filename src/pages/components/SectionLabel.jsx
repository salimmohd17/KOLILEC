export default function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? 'light' : ''}`}><span />{children}</div>;
}
