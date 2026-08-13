import { org, mission } from "../data/content";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Who we are</span>
          <h2>About Us</h2>
        </div>
        <div className="about-grid">
          <div>
            <h3>About</h3>
            <p>{org.about}</p>
          </div>
          <div>
            <h3>Vision</h3>
            <p>{org.vision}</p>
          </div>
        </div>

        <div style={{ marginTop: 48 }}>
          <h3 style={{ fontFamily: "var(--font-mono)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.03em", color: "var(--accent-cyan)", marginBottom: 18 }}>
            Mission
          </h3>
          <ul className="mission-list">
            {mission.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
