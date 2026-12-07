export default function TeamMemberCard({ member, index }) {
  const [name, role, initial] = member;

  return (
    <article className="team-card">
      <div
        className={`team-avatar avatar-${index + 1}`}
        role="img"
        aria-label={name}
        title={name}
      >
        <span>{initial}</span>
        <small>{name}</small>
      </div>
      <h3>{name}</h3>
      <p>{role}</p>
    </article>
  );
}
