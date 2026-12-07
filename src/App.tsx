import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Roadmap from "./components/Roadmap";
import TeamSection from "./components/TeamSection";
import { Icon, Wordmark } from "./components/Icons";
import { contact, domains, github, profile, workflow } from "./data/content";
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
            <div className="section-head" data-reveal>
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
            <div className="section-head" data-reveal>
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

        <Roadmap />

        <section className="section" id="workflow" aria-labelledby="workflow-title">
          <div className="frame">
            <div className="section-head" data-reveal>
              <p className="eyebrow"><span /> Engineering philosophy</p>
              <h2 id="workflow-title">How we work<span>.</span></h2>
            </div>
            <ol className="workflow">
              {workflow.map(({ title, text }) => (
                <li key={title}>
                  <details name="engineering-workflow">
                    <summary>{title}<Icon name="plus" /></summary>
                    <p>{text}</p>
                  </details>
                </li>
              ))}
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

        <TeamSection />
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
