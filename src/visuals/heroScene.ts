import {
  ACESFilmicToneMapping, BufferGeometry, DirectionalLight, GridHelper,
  HemisphereLight, InstancedMesh, Material, Mesh, PerspectiveCamera, PMREMGenerator, PointLight,
  Scene, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createNeuralNetwork } from "./neuralNetwork";
import { createRobotArm } from "./robotArm";

export function mountHeroScene(host: HTMLElement, hero: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.19;

  const scene = new Scene();
  const room = new RoomEnvironment();
  const reflections = new PMREMGenerator(renderer);
  const environment = reflections.fromScene(room, 0.06);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.82;
  room.dispose();
  reflections.dispose();

  const camera = new PerspectiveCamera(38, 1, 0.1, 50);
  scene.add(new HemisphereLight(0xbde2ff, 0x171d36, 1.36));
  const key = new DirectionalLight(0xe4f8ff, 3.8);
  key.position.set(-4, 5, 3);
  scene.add(key);
  const rim = new PointLight(0x74ffe5, 48, 16, 2);
  rim.position.set(3.2, 0.7, -2);
  scene.add(rim);
  const fill = new PointLight(0x8e7bf8, 39, 12, 2);
  fill.position.set(-3.1, 2.4, -1);
  scene.add(fill);

  const grid = new GridHelper(18, 29, 0x548383, 0x25424b);
  grid.position.y = -1.65;
  grid.material.transparent = true;
  grid.material.opacity = 0.47;
  scene.add(grid);

  const robot = createRobotArm();
  const network = createNeuralNetwork();
  network.group.position.set(0.2, 0.45, -1);
  scene.add(robot.root, network.group);

  let onscreen = false;
  let paused = false;
  let disposed = false;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let samples = 0;
  let slowFrames = 0;
  let maxRatio = 1.5;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let scroll = 0;
  const listeners = new AbortController();
  const { signal } = listeners;

  function resize() {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height || disposed) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function draw(delta: number) {
    elapsed += delta;
    const smoothing = 1 - Math.exp(-delta * 5);
    x += (targetX - x) * smoothing;
    y += (targetY - y) * smoothing;
    const rect = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / rect.height));
    scroll += (progress - scroll) * smoothing;
    camera.position.set(1.82 + x * 0.39 + scroll * 0.65, 1.65 - y * 0.36 - scroll * 0.17, 7.8 - scroll * 1.48);
    camera.lookAt(0.1 + scroll * 0.3, 0.18 - scroll * 0.36, 0);
    robot.pose(elapsed, x, y);
    network.animate(elapsed, x, y);
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    const delta = previous ? (now - previous) / 1000 : 0;
    previous = now;
    if (delta > 0) {
      samples++;
      if (delta > 0.029) slowFrames++;
      if (samples === 60) {
        if (slowFrames > 25 && maxRatio > 0.9) {
          maxRatio -= 0.3;
          resize();
        }
        samples = 0;
        slowFrames = 0;
      }
    }
    draw(Math.min(delta, 0.05));
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const shouldRender = onscreen && !paused && !document.hidden && !disposed;
    if (shouldRender && !frame) frame = requestAnimationFrame(tick);
    if (!shouldRender && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    sync();
    listeners.abort();
    observer.disconnect();
    sizeObserver.disconnect();
    const geometries = new Set<BufferGeometry>();
    const materials = new Set<Material>();
    scene.traverse(object => {
      if (object instanceof InstancedMesh) object.dispose();
      if (object instanceof Mesh || "geometry" in object) {
        const item = object as Mesh<BufferGeometry, Material | Material[]>;
        geometries.add(item.geometry);
        for (const material of Array.isArray(item.material) ? item.material : [item.material]) materials.add(material);
      }
    });
    geometries.forEach(geometry => geometry.dispose());
    materials.forEach(material => material.dispose());
    environment.dispose();
    renderer.dispose();
    if (!context?.isContextLost()) renderer.forceContextLoss();
    canvas.remove();
    delete host.dataset.ready;
  }

  const observer = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    sync();
  });
  const sizeObserver = new ResizeObserver(() => {
    resize();
    if (!frame && onscreen) draw(0);
  });
  hero.addEventListener("pointermove", event => {
    const rect = hero.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
    targetY = (event.clientY - rect.top) / rect.height * 2 - 1;
  }, { signal, passive: true });
  hero.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; }, { signal });
  document.addEventListener("visibilitychange", sync, { signal });
  canvas.addEventListener("webglcontextlost", dispose, { signal, once: true });
  host.append(canvas);
  try {
    resize();
    draw(0);
    if (context.isContextLost()) {
      dispose();
      return;
    }
    host.dataset.ready = "";
    sizeObserver.observe(host);
    observer.observe(hero);
    return {
      dispose,
      setPaused(value: boolean) { paused = value; sync(); },
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
