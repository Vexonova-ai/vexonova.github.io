import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import { Icon, Wordmark } from "./components/Icons";
import { contact, domains, github, profile, roadmap, team, teamDirectory, workflow } from "./data/content";
import Note from "./content/Note.mdx";

export default function App() {
  return (
    <>
      <span className="section-anchor" id="top" aria-hidden="true" />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <section className="section" id="about" aria-labelledby="about-title">
          <div className="frame about">
            <div className="section-head">
              <p className="eyebrow"><span /> About VEXONOVA</p>
              <h2 id="about-title">From ideas to<br />working systems<span>.</span></h2>
            </div>
            <div className="about-copy">
              <p>VEXONOVA is an open, collaborative engineering team. Students, researchers and engineers work together across the full AI lifecycle, from defining the problem and collecting data to evaluation, deployment and documentation.</p>
              <a className="text-link" href={profile}>Organization profile <Icon name="external" /></a>
            </div>
          </div>
        </section>

        <section className="section domains" id="domains" aria-labelledby="domains-title">
          <div className="frame">
            <div className="section-head">
              <p className="eyebrow"><span /> Current engineering</p>
              <h2 id="domains-title">Engineering domains<span>.</span></h2>
            </div>
            <span id="build" className="section-anchor" aria-hidden="true" />
            <div className="domain-grid" id="stack">
              {domains.map(({ icon, title, text, tools }) => (
                <article key={title} className="domain-card">
                  <div className="domain-icon"><Icon name={icon} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <small>{tools}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Projects />

        <section className="section roadmap" id="roadmap" aria-labelledby="roadmap-title">
          <div className="frame roadmap-inner">
            <div>
              <p className="eyebrow"><span /> Future research direction</p>
              <h2 id="roadmap-title">Toward intelligent<br />machines<span>.</span></h2>
              <p className="roadmap-intro">We’re building on our work in perception and applied AI to explore robotics, autonomous systems and intelligent physical machines over the long term.</p>
            </div>
            <ol className="roadmap-steps">
              {roadmap.map(({ title, text }) => <li key={title}><div><h3>{title}</h3><p>{text}</p></div></li>)}
            </ol>
          </div>
        </section>

        <section className="section" id="workflow" aria-labelledby="workflow-title">
          <div className="frame">
            <div className="section-head">
              <p className="eyebrow"><span /> Engineering philosophy</p>
              <h2 id="workflow-title">How we work<span>.</span></h2>
            </div>
            <ol className="workflow">
              {workflow.map(step => <li key={step}>{step}</li>)}
            </ol>
            <div className="workflow-links">
              <a className="text-link" href={profile + "#contributing"}>Contribution guide <Icon name="external" /></a>
              <details className="note" id="note">
                <summary>Engineering note <Icon name="plus" /></summary>
                <div className="note-body"><Note /></div>
              </details>
            </div>
          </div>
        </section>

        <section className="section team" id="team" aria-labelledby="team-title">
          <div className="frame">
            <div className="section-head split-head">
              <div><p className="eyebrow"><span /> Team</p><h2 id="team-title">Meet VEXONOVA<span>.</span></h2></div>
              <a className="text-link" href={teamDirectory}>Full team directory <Icon name="external" /></a>
            </div>
            <ul className="team-list">
              {team.map(({ name, role, handle }) => (
                <li key={handle}><a href={`https://github.com/${handle}`}><strong>{name}</strong><span>{role}</span><Icon name="external" /></a></li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact">
        <span id="get-involved" className="section-anchor" aria-hidden="true" />
        <span id="community" className="section-anchor" aria-hidden="true" />
        <div className="frame">
          <div className="footer-main">
            <div>
              <p className="eyebrow"><span /> Contact & collaboration</p>
              <h2>Build with us<span>.</span></h2>
              <p>Explore the code, improve the documentation or bring a new engineering problem to the team.</p>
            </div>
            <a href={github} className="button primary">Connect on GitHub <Icon name="external" /></a>
          </div>
          <div className="footer-bottom">
            <Wordmark />
            <nav aria-label="Contact links">
              {contact.map(({ label, href }) => <a key={label} href={href}>{label}<Icon name="external" /></a>)}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
