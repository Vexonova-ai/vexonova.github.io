import { workflow } from "../data/content";

export default function Workflow() {
  return (
    <section className="section" id="workflow">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">How a project moves</span>
          <h2>Engineering Workflow</h2>
          <p>Every project follows a collaborative engineering workflow similar to professional AI teams. Every member can contribute to one or more stages depending on their interests and expertise.</p>
        </div>
        <div className="workflow-list">
          {workflow.map((step, i) => (
            <div className="workflow-item" key={step}>
              <span className="node" />
              <span className="index">{String(i + 1).padStart(2, "0")}</span>
              <span className="name">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
