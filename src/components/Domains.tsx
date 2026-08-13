import { domains, domainsNote } from "../data/content";

export default function Domains() {
  return (
    <section className="section" id="build">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Domains</span>
          <h2>What We Build</h2>
          <p>Our projects span multiple areas of Artificial Intelligence.</p>
        </div>
        <div className="chip-list">
          {domains.map((d) => (
            <span className="chip" key={d}>{d}</span>
          ))}
        </div>
        <p style={{ color: "var(--text-dim)", fontSize: 15, lineHeight: 1.8, marginTop: 24, maxWidth: "68ch" }}>
          {domainsNote}
        </p>
      </div>
    </section>
  );
}
