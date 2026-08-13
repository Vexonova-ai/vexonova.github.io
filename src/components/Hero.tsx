import { org, workflow } from "../data/content";

export default function Hero() {
  const previewSteps = [workflow[0], workflow[1], "…", workflow[workflow.length - 1]];

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">{org.kicker}</span>
          <h1>
            From ideas to <span className="accent">intelligent systems.</span>
          </h1>
          <p className="lead">{org.about}</p>
          <p className="quote">“{org.quote}”</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={org.githubUrl} target="_blank" rel="noreferrer">
              Explore our GitHub
            </a>
            <a className="btn btn-ghost" href={org.teamUrl} target="_blank" rel="noreferrer">
              Meet the team
            </a>
          </div>
        </div>

        <div className="pipeline-mini" aria-label="Our engineering workflow, condensed">
          {previewSteps.map((step, i) => (
            <div className="step" key={i}>{step}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
