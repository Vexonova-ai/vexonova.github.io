export type ProjectConcept = "safety" | "pcb" | "chemical" | "docs" | "fraud" | "pipeline";

const graph = [[58, 60], [108, 24], [119, 88], [177, 52], [226, 27], [245, 82]];

function Trace({ path }: { path: string }) {
  return <path className="viz-trace" d={path} pathLength="100" />;
}

export default function ProjectVisualization({ concept }: { concept: ProjectConcept }) {
  return (
    <div className={`project-visual visual-${concept}`}>
      <svg viewBox="0 0 300 116" aria-hidden="true" focusable="false" fill="none" stroke="currentColor">
        {concept === "safety" && <>
          <path opacity=".36" d="M25 92h250M34 91V38h232v52M36 40l42-22 146 0 42 21M77 19v70m147-70v70" />
          <path opacity=".65" d="M80 91 120 67h68l32 24M89 96h130" />
          <path d="M121 84V65l7-10 8 10v19m-11-40a4 4 0 1 0 8 0 4 4 0 0 0-8 0m55 41V68l6-12 8 12v17m-11-41a4 4 0 1 0 8 0 4 4 0 0 0-8 0" />
          <g className="viz-track"><rect x="114" y="34" width="30" height="55" /><rect x="173" y="35" width="30" height="56" /><Trace path="M116 33h27v55h-27z" /></g>
        </>}
        {concept === "pcb" && <g className="viz-pcb">
          <path opacity=".38" d="M27 86 86 27h181l-49 61H27z" />
          <path d="M27 80 86 21h181l-49 59H27z" />
          <path opacity=".63" d="m60 70 27-27h43m-47 30 18-21h34m43 2h36l20-23m-55 40h29l29-30m-110-7h34l-16 20h-36m61-20h35l-15 17h-36z" />
          <g className="viz-track"><path d="M145 42h27l-14 17h-26z" /><Trace path="M52 72h124l52-48" /></g>
          <circle cx="185" cy="68" r="3" /><circle cx="86" cy="29" r="3" />
        </g>}
        {concept === "chemical" && <>
          <path opacity=".48" d="M38 31h58l12 12v48H38zM48 53h44m-44 12h38m-38 12h31m17-46v12h12" />
          <path d="m171 58 16-28 33 0 16 28-16 28h-33zm65 0h26m-75 28-12 19m12-75-13-19" />
          <circle cx="263" cy="58" r="4" /><circle cx="174" cy="11" r="3" /><circle cx="175" cy="105" r="3" />
          <Trace path="M109 60h26l16-15h20" /><path opacity=".45" d="M109 60h26l16-15h20" />
        </>}
        {concept === "docs" && <>
          <path opacity=".55" d="m58 60 50-36 11 64 58-36 49-25 19 55-68-30-69-28m11 64-61-28" />
          {graph.map(([x, y]) => <rect key={x} x={x - 8} y={y - 10} width="16" height="20" rx="2" fill="#132529" />)}
          <Trace path="m58 60 50-36 69 28 68 30" />
          <path d="M173 49h8m-8 5h8" />
        </>}
        {concept === "fraud" && <>
          <path opacity=".48" d="m58 60 50-36 11 64 58-36 49-25 19 55-68-30-69-28 137 58m-126 6-61-28" />
          {graph.map(([x, y]) => <circle key={x} cx={x} cy={y} r={x === 245 ? 8 : 4} fill="#122225" />)}
          <circle className="viz-anomaly" cx="245" cy="82" r="15" />
          <Trace path="m58 60 61 28 58-36 68 30" />
        </>}
        {concept === "pipeline" && <>
          {[35, 122, 209].map(x => <rect key={x} x={x} y="35" width="56" height="46" rx="3" opacity=".7" />)}
          <path d="M51 48h-6v8m36 10v5h-7M56 59h14m-7-7v14m77-14 20 14m-20 0 20-14m65 3 12-6 12 6-12 7zm0 9 12 6 12-6" />
          <path opacity=".5" d="M91 58h31m56 0h31" />
          <Trace path="M93 58h27m60 0h27" />
        </>}
      </svg>
      <span>Concept preview</span>
    </div>
  );
}
