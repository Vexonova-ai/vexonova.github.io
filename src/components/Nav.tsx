import { github } from "../data/content";
import { Icon, Wordmark } from "./Icons";

const links = [
  ["About", "#about"], ["Domains", "#domains"], ["Projects", "#projects"],
  ["Roadmap", "#roadmap"], ["Team", "#team"], ["Contact", "#contact"],
];

function NavLinks() {
  return <>{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</>;
}

export default function Nav() {
  return (
    <header className="site-header">
      <a className="skip" href="#main">Skip to content</a>
      <div className="frame nav-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main"><NavLinks /></nav>
        <a className="button secondary nav-github" href={github}>GitHub <Icon name="external" /></a>
        <details className="mobile-menu">
          <summary><span>Menu</span><Icon name="menu" /><Icon name="close" /></summary>
          <nav aria-label="Main"><NavLinks /><a href={github}>GitHub <Icon name="external" /></a></nav>
        </details>
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  );
}
