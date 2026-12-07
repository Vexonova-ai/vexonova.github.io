import "./styles/global.css";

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

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const steps = document.querySelector(".roadmap-steps");
  if (steps && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!reduced.matches) steps.setAttribute("data-traced", "");
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(steps);
  }

  const hero = document.querySelector<HTMLElement>(".hero");
  const media = hero?.querySelector<HTMLElement>(".hero-media");
  if (!hero || !media || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let frame = 0;
  hero.addEventListener("pointermove", event => {
    if (reduced.matches) return;
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      media.style.setProperty("--pan-x", `${(event.clientX - bounds.left - bounds.width / 2) / 73}px`);
      media.style.setProperty("--pan-y", `${(event.clientY - bounds.top - bounds.height / 2) / 52}px`);
    });
  });
  hero.addEventListener("pointerleave", () => {
    window.cancelAnimationFrame(frame);
    media.style.removeProperty("--pan-x");
    media.style.removeProperty("--pan-y");
  });
}
