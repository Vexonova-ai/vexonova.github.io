import { org } from "../data/content";

export default function TeamCta() {
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="cta-box">
          <span className="eyebrow">The people behind AI Builders</span>
          <h2>Meet the Team</h2>
          <p>Want to know the people behind AI Builders?</p>
          <div className="cta-row">
            <a className="btn btn-primary" href={org.teamUrl} target="_blank" rel="noreferrer">
              Meet Our Team ↗
            </a>
            <a className="btn btn-ghost" href={org.githubUrl} target="_blank" rel="noreferrer">
              Browse repositories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
