import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./App";

export function mount() {
  const element = document.getElementById("root");
  if (!element) return;
  const root = createRoot(element);
  flushSync(() => root.render(<App />));
}
