import "./styles/global.css";
import "./styles/immersive.css";
import { enhanceMotion } from "./visuals/motion";

if (import.meta.env.DEV) {
  void import("./dev").then(({ mount }) => {
    mount();
    enhancePage();
  });
} else {
  enhancePage();
}

function enhancePage() {
  const menu = document.querySelector<HTMLDetailsElement>(".mobile-menu");
  const summary = menu?.querySelector("summary");
  menu?.addEventListener("click", event => {
    if (event.target instanceof Element && event.target.closest("a")) {
      const link = event.target.closest<HTMLAnchorElement>("a");
      const section = link?.hash && document.getElementById(link.hash.slice(1));
      menu.open = false;
      if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    }
  });
  menu?.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      summary?.focus();
    }
  });

  for (const avatar of document.querySelectorAll<HTMLImageElement>("[data-avatar]")) {
    const showInitials = () => { avatar.hidden = true; };
    avatar.addEventListener("error", showInitials, { once: true });
    if (avatar.complete && !avatar.naturalWidth) showInitials();
  }

  enhanceMotion();
}
