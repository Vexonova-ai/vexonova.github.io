import { culture, contribute, whoCanJoin, gain, principles } from "../data/content";

function SubList({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h3 style={{ fontFamily: "var(--font-mono)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.03em", color: "var(--accent-cyan)", marginBottom: 16 }}>
        {title}
      </h3>
      <ul className="simple-list">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function GetInvolved() {
  return (
    <section className="section" id="get-involved">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Join the build</span>
          <h2>Get Involved</h2>
          <p>We welcome anyone passionate about Artificial Intelligence. Curiosity and willingness to learn matter more than experience.</p>
        </div>

        <SubList title="Who can join" items={whoCanJoin} />
        <SubList title="How you can contribute" items={contribute} />
        <SubList title="What you'll gain" items={gain} />

        <div style={{ marginBottom: 40 }}>
          <h3 style={{ fontFamily: "var(--font-mono)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.03em", color: "var(--accent-cyan)", marginBottom: 16 }}>
            Collaboration culture
          </h3>
          <div className="chip-list">
            {culture.map((c) => (
              <span className="chip muted" key={c}>{c}</span>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: "var(--font-mono)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.03em", color: "var(--accent-cyan)", marginBottom: 16 }}>
            Core principles
          </h3>
          <div className="chip-list">
            {principles.map((p) => (
              <span className="chip" key={p}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
