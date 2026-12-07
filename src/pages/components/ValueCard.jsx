export default function ValueCard({ value, icon, index }) {
  return <article className="value-card">
    <div className="value-icon">{icon}</div>
    <div>
      <span>0{index + 1} / OUR VALUES</span>
      <h3>{value.name}</h3>
      <p>{value.text}</p>
    </div>
  </article>;
}
