import { github, projects } from "../data/content";
import ProjectVisualization from "./ProjectVisualization";
import { Icon } from "./Icons";

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="frame">
        <div className="section-head split-head" data-reveal>
          <div>
            <p className="eyebrow"><span /> Open source</p>
            <h2 id="projects-title">Selected work<span>.</span></h2>
          </div>
          <a href={"https://github.com/orgs/Vexonova-ai/repositories"} className="text-link">All repositories <Icon name="external" /></a>
        </div>
        <div className="project-grid">
          {projects.map(({ repo, title, state, category, concept, text, language, topics }) => (
            <article key={repo} className="project-card" data-tilt>
              <ProjectVisualization concept={concept} />
              <div className="project-body">
                <div className="project-meta"><span>{category}</span><span className="status" data-complete={state === "Completed"}>{state}</span></div>
                <h3><a href={github + "/" + repo} aria-label={`${title} on GitHub`}>{title}<Icon name="external" /></a></h3>
                <p>{text}</p>
                <ul className="tags" aria-label="Repository language and topics">
                  <li className="language">{language}</li>
                  {topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
