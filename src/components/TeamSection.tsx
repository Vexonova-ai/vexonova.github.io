import { teamDirectory } from "../data/content";
import { core, featured, type Member } from "../data/team";
import { Icon } from "./Icons";

function TeamCard({ name, handle, role, bio, lead = false }: Member & { lead?: boolean }) {
  const size = lead ? 320 : 192;
  const initials = name.match(/[\p{L}\p{N}]+/gu)?.slice(0, 2).map(word => word[0]).join("").toUpperCase();
  return (
    <li className={`person${bio ? " person-featured" : ""}`} data-tilt>
      <a className="person-link" href={`https://github.com/${handle}`}>
        <div className="person-avatar">
          <span aria-hidden="true">{initials}</span>
          <img
            src={`${import.meta.env.BASE_URL}team/${handle.toLowerCase()}.webp`}
            alt="" width={size} height={size} loading="lazy" decoding="async" data-avatar
          />
        </div>
        <div className="person-text">
          <strong>{name}</strong>
          <span>{role}</span>
          <span className="visually-hidden">on GitHub</span>
        </div>
        <Icon name="external" />
      </a>
      {bio && <details className="person-bio">
        <summary>About <span className="visually-hidden">{name}</span><Icon name="plus" /></summary>
        <p>{bio}</p>
      </details>}
    </li>
  );
}

export default function TeamSection() {
  return (
    <section className="section team" id="team" aria-labelledby="team-title">
      <div className="frame">
        <div className="section-head split-head" data-reveal>
          <div><p className="eyebrow"><span /> Team</p><h2 id="team-title">Meet VEXONOVA<span>.</span></h2></div>
          <a className="text-link" href={teamDirectory}>Full team directory <Icon name="external" /></a>
        </div>
        <div className="team-groups">
          {featured.map(({ group, members }, index) => (
            <section className={index === 0 ? "team-leaders" : "team-group"} key={group} aria-labelledby={`team-group-${index}`}>
              <h3 id={`team-group-${index}`}>{group}</h3>
              <ul className="person-grid">
                {members.map(member => <TeamCard key={member.handle} {...member} lead={index === 0} />)}
              </ul>
            </section>
          ))}
        </div>
        <section className="team-core" aria-labelledby="team-core-title">
          <h3 id="team-core-title">Core Team</h3>
          <ul className="person-grid">
            {core.map(member => <TeamCard key={member.handle} {...member} />)}
          </ul>
        </section>
      </div>
    </section>
  );
}
