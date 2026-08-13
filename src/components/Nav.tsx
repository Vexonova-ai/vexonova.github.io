import { org } from "../data/content";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-brand">
          <span className="brand-mark" />
          {org.name}
        </div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#build">What We Build</a>
          <a href="#stack">Tech Stack</a>
          <a href="#workflow">Workflow</a>
          <a href="#get-involved">Get Involved</a>
          <a href="#team">Team</a>
        </nav>
        <a className="nav-cta" href={org.githubUrl} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
    </header>
  );
}
