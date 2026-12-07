import { roadmap } from "../data/content";
import { Icon } from "./Icons";

export default function Roadmap() {
  return (
    <section className="section roadmap" id="roadmap" aria-labelledby="roadmap-title">
      <div className="frame roadmap-inner">
        <div data-reveal>
          <p className="eyebrow"><span /> Future research direction</p>
          <h2 id="roadmap-title">Toward intelligent<br />machines<span>.</span></h2>
          <p className="roadmap-intro">We’re building on our work in perception and applied AI to explore robotics, autonomous systems and intelligent physical machines over the long term.</p>
          <figure className="roadmap-figure">
            <svg viewBox="0 0 360 177" fill="none" stroke="currentColor" aria-hidden="true">
              <g className="roadmap-ground">
                <path d="M37 134 165 82l158 38-126 52zM63 139l129-52m-102 59 129-52m-103 59 130-52m-105 59 132-53m-105 60 131-52M59 125l161 39M82 116l160 40m-138-49 160 40m-137-48 160 38m-137-46 159 38" />
              </g>
              <path className="roadmap-arm" d="M88 128v-17h39v17m-30-17V83h22v28m-11-25 43-38m-39 49 50-38m-7-8 43 23m-38-31 45 21m-8 9 18 2v10m-9-17 18 3v14" />
              <circle cx="153" cy="50" r="8" /><circle cx="109" cy="86" r="6" />
              <g className="roadmap-sensor"><path d="M220 84l11 44h44l-52-43z" /><path d="M230 111h24m-21 7h30" /></g>
              <path className="roadmap-route" pathLength="100" d="m147 136 52-23 42 17 42-19 18 5" />
              <path className="roadmap-feedback" d="M220 89c48 17 32 78-18 60-29-10-24-36-14-51m-13 9 13-9 5 15" />
              <circle cx="300" cy="116" r="4" />
            </svg>
            <figcaption>Robotics concept</figcaption>
          </figure>
        </div>
        <ol className="roadmap-steps">
          {roadmap.map(({ title, text }, index) => (
            <li key={title}>
              <details name="research-roadmap" open={index === 0} data-stage={index}>
                <summary>{title}<Icon name="plus" /></summary>
                <p>{text}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
