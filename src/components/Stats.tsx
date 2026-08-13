import { stats } from "../data/content";

export default function Stats() {
  return (
    <section className="section" id="community">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Snapshot</span>
          <h2>Community at a Glance</h2>
        </div>
        <div className="stats-grid">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="value">{s.value}</div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
