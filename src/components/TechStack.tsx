import { techStack } from "../data/content";

export default function TechStack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Ecosystem</span>
          <h2>Tech Stack</h2>
          <p>Our projects leverage a modern AI engineering ecosystem, covering the entire machine learning lifecycle — from data processing and model training to deployment and MLOps.</p>
        </div>
        <div className="tech-grid">
          {techStack.map((group) => (
            <div className="tech-card" key={group.label}>
              <h3>{group.label}</h3>
              <div className="chip-list">
                {group.items.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
