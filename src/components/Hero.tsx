import { github } from "../data/content";
import { Icon } from "./Icons";

export default function Hero() {
  const assets = import.meta.env.BASE_URL;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <picture>
          <source media="(max-width: 700px)" srcSet={assets + "robotics-concept-small.webp"} />
          <img src={assets + "robotics-concept.webp"} alt="" width="1440" height="960" {...{ fetchpriority: "high" }} />
        </picture>
        <div className="hero-scene" />
        <span className="hero-scan" />
        <span className="reticle" />
        <span className="image-label">Robotics concept</span>
      </div>
      <div className="frame hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Open-source AI engineering</p>
          <h1 id="hero-title"><span className="hero-line">Engineering</span><br /><span className="hero-line">intelligence<span className="hero-period">.</span></span></h1>
          <p className="hero-description">VEXONOVA builds practical AI systems, from industrial computer vision to document intelligence. Our long-term direction is robotics and autonomous systems.</p>
          <div className="actions">
            <a className="button primary" href="#projects">Explore our work <Icon name="arrow" /></a>
            <a className="button secondary" href={github}>GitHub <Icon name="external" /></a>
          </div>
        </div>
      </div>
      <div className="hero-rail">
        <div className="frame">
          <span>BUILD. INTELLIGENCE. IMPACT.</span>
          <button className="motion-toggle" type="button" aria-pressed="false" hidden>Pause motion</button>
          <a href="#about">Discover VEXONOVA <Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  );
}
