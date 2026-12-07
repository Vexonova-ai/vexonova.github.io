type HeroScene = NonNullable<ReturnType<typeof import("./heroScene").mountHeroScene>>;

export function enhanceMotion() {
  const desktop = matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector<HTMLElement>(".hero");
  const host = hero?.querySelector<HTMLElement>(".hero-scene");
  const toggle = document.querySelector<HTMLButtonElement>(".motion-toggle");
  const progress = document.querySelector<HTMLElement>(".reading-progress");
  const roadmap = document.getElementById("roadmap");
  const motionOff = () => reduced.matches || Boolean(toggle?.getAttribute("aria-pressed") === "true");
  let scene: HeroScene | undefined;
  let scheduled = false;
  let heroVisible = false;
  let pageFrame = 0;

  async function loadScene() {
    if (!hero || !host || !heroVisible || scene || scheduled || motionOff() || !desktop.matches || document.hidden) return;
    if (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4) return;
    scheduled = true;
    try {
      // Keep graphics compilation after the static artwork and first paint.
      await new Promise<void>(resolve => setTimeout(resolve, 560));
      if (!heroVisible || motionOff() || !desktop.matches || document.hidden) return;
      if (!("WebGL2RenderingContext" in window)) return;
      const { mountHeroScene } = await import("./heroScene");
      if (!heroVisible || motionOff() || !desktop.matches || document.hidden) return;
      scene = mountHeroScene(host, hero);
    } catch (error) {
      if (import.meta.env.DEV) console.warn("WebGL artwork unavailable", error);
    } finally {
      scheduled = false;
    }
  }

  function scroll() {
    cancelAnimationFrame(pageFrame);
    pageFrame = requestAnimationFrame(() => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress?.style.setProperty("--reading", String(height > 0 ? Math.min(1, window.scrollY / height) : 0));
      if (motionOff() || !roadmap || document.hidden) return;
      const rect = roadmap.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const amount = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      roadmap.style.setProperty("--diagram-progress", String(amount));
    });
  }

  const activated = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (!motionOff()) target.setAttribute("data-entered", "");
      observer.unobserve(target);
    }
  };
  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(activated, { threshold: 0.15 });
    document.querySelectorAll("[data-reveal], .workflow, .roadmap-steps").forEach(element => reveal.observe(element));
    if (hero) {
      const visibility = new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
        void loadScene();
      }, { threshold: 0.1 });
      visibility.observe(hero);
    }
  }

  function resetVisualMode() {
    if (toggle) toggle.hidden = reduced.matches;
    if (!desktop.matches || reduced.matches) {
      scene?.dispose();
      scene = undefined;
    } else {
      void loadScene();
    }
  }

  toggle?.addEventListener("click", () => {
    const paused = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(paused));
    document.documentElement.toggleAttribute("data-motion-paused", paused);
    scene?.setPaused(paused);
    if (!paused) void loadScene();
  });
  document.addEventListener("visibilitychange", () => {
    document.documentElement.toggleAttribute("data-page-hidden", document.hidden);
    if (!document.hidden) void loadScene();
  });
  desktop.addEventListener("change", resetVisualMode);
  reduced.addEventListener("change", resetVisualMode);
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", scroll, { passive: true });

  for (const card of document.querySelectorAll<HTMLElement>("[data-tilt]")) {
    let frame = 0;
    card.addEventListener("pointermove", event => {
      if (motionOff() || !desktop.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
        card.style.setProperty("--light-x", `${x * 100}%`);
        card.style.setProperty("--light-y", `${y * 100}%`);
      });
    }, { passive: true });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      for (const property of ["--tilt-x", "--tilt-y", "--light-x", "--light-y"]) card.style.removeProperty(property);
    });
  }
  resetVisualMode();
  scroll();
}
