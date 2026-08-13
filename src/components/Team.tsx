import { org, leadership, advisoryAndOps, coreTeam, teamAvatar, TeamMember } from "../data/content";

function FeaturedCard({ member }: { member: TeamMember }) {
  return (
    <a className="team-featured" href={`https://github.com/${member.github}`} target="_blank" rel="noreferrer">
      <img className="team-avatar-lg" src={teamAvatar(member.github)} alt={member.name} loading="lazy" />
      <div>
        <h3>{member.name}</h3>
        <p className="team-role">{member.role}</p>
        {member.bio && <p className="team-bio">{member.bio}</p>}
        <span className="team-handle">@{member.github}</span>
      </div>
    </a>
  );
}

function CoreCard({ member }: { member: TeamMember }) {
  return (
    <a className="team-core" href={`https://github.com/${member.github}`} target="_blank" rel="noreferrer">
      <img className="team-avatar-sm" src={teamAvatar(member.github)} alt={member.name} loading="lazy" />
      <span className="team-core-name">{member.name}</span>
      <span className="team-core-role">{member.role}</span>
    </a>
  );
}

export default function Team() {
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">The people behind AI Builders</span>
          <h2>Meet the Team</h2>
          <p>The people who build, maintain, and grow our open-source AI community.</p>
        </div>

        <div className="team-tier-label">Leadership</div>
        <div className="team-featured-grid">
          {leadership.map((m) => (
            <FeaturedCard member={m} key={m.github} />
          ))}
        </div>

        <div className="team-tier-label">Advisory &amp; Community Leadership</div>
        <div className="team-featured-grid team-featured-grid-3">
          {advisoryAndOps.map((m) => (
            <FeaturedCard member={m} key={m.github} />
          ))}
        </div>

        <div className="team-tier-label">Core Team</div>
        <div className="team-core-grid">
          {coreTeam.map((m) => (
            <CoreCard member={m} key={m.github} />
          ))}
        </div>

        <p className="team-footnote">
          Full directory maintained on{" "}
          <a href={org.teamUrl} target="_blank" rel="noreferrer">GitHub</a>.
        </p>
      </div>
    </section>
  );
}
