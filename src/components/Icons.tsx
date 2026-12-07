const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  external: "M6 18 18 6M8 6h10v10",
  scan: "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5m9-7v6m-3-3h6",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  nodes: "M5 6h14M5 18h14M5 6l14 12M5 18 19 6M3 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm14 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM3 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm14 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z",
  box: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5m8 4.5v9",
  menu: "M3 8h18M3 16h18",
  close: "m5 5 14 14m0-14L5 19",
  plus: "M12 5v14M5 12h14",
} as const;

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <a className="wordmark" href="#top">
      <svg aria-hidden="true" focusable="false" width="34" height="31" viewBox="0 0 34 31" fill="currentColor">
        <path d="M1 3h7l9 15 9-15h7L17 30zM12 3h10l-5 9z" />
      </svg>
      <span>VEXONOVA</span>
    </a>
  );
}
