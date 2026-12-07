import {
  BoxGeometry, CatmullRomCurve3, CylinderGeometry, ExtrudeGeometry, Group, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, Shape, TorusGeometry, TubeGeometry, Vector3, type Material,
} from "three";

const rightAngle = Math.PI / 2;

export function createRobotArm() {
  const titanium = new MeshStandardMaterial({ color: 0x7d919e, metalness: 0.72, roughness: 0.27 });
  const graphite = new MeshStandardMaterial({ color: 0x243542, metalness: 0.68, roughness: 0.37 });
  const insert = new MeshStandardMaterial({ color: 0x435969, metalness: 0.45, roughness: 0.31 });
  const light = new MeshBasicMaterial({ color: 0x72e9d8, toneMapped: false });

  const root = new Group();
  root.position.set(1.05, -1.65, 0);
  root.rotation.y = -0.16;

  function round(parent: Group, radius: number, height: number, material = titanium, segments = 36) {
    const mesh = new Mesh(new CylinderGeometry(radius, radius, height, segments), material);
    parent.add(mesh);
    return mesh;
  }

  function box(parent: Group, width: number, height: number, depth: number, x: number, y: number, z: number, material: Material = graphite) {
    const mesh = new Mesh(new BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function ring(parent: Group, radius: number, thickness: number, z = 0) {
    const mesh = new Mesh(new TorusGeometry(radius, thickness, 8, 48), light);
    mesh.position.z = z;
    parent.add(mesh);
    return mesh;
  }

  function joint(parent: Group, y: number, radius: number, width: number) {
    const group = new Group();
    group.position.y = y;
    parent.add(group);
    round(group, radius, width, graphite).rotation.x = rightAngle;
    for (const sign of [-1, 1]) {
      const cap = round(group, radius * 0.91, 0.1);
      cap.rotation.x = rightAngle;
      cap.position.z = sign * width * 0.51;
      const hub = round(group, radius * 0.46, 0.16, insert, 24);
      hub.rotation.x = rightAngle;
      hub.position.z = sign * (width * 0.5 + 0.09);
    }
    const front = width * 0.5 + 0.06;
    ring(group, radius * 0.66, 0.013, front);
    for (let index = 0; index < 6; index++) {
      const angle = index * Math.PI / 3;
      const bolt = round(group, 0.024, 0.045, graphite, 6);
      bolt.rotation.x = rightAngle;
      bolt.position.set(Math.cos(angle) * radius * 0.78, Math.sin(angle) * radius * 0.78, front);
    }
    return group;
  }

  function link(parent: Group, length: number, width: number, depth: number) {
    const outline = new Shape();
    const points = [
      [-0.28, 0.1], [0.26, 0.1], [0.46, 0.22], [0.46, 0.7],
      [0.23, 0.9], [-0.3, 0.9], [-0.46, 0.73], [-0.46, 0.25],
    ];
    points.forEach(([x, y], index) => {
      if (index === 0) outline.moveTo(x * width, y * length);
      else outline.lineTo(x * width, y * length);
    });
    outline.closePath();

    const carriage = new Mesh(new ExtrudeGeometry(outline, {
      depth: depth,
      bevelEnabled: true,
      bevelThickness: 0.034,
      bevelSize: 0.036,
      bevelSegments: 2,
      steps: 1,
    }), graphite);
    carriage.position.z = -depth / 2;
    parent.add(carriage);

    const coverGeometry = new ExtrudeGeometry(outline, {
      depth: 0.053,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
      steps: 1,
    });
    for (const sign of [-1, 1]) {
      const cover = new Mesh(coverGeometry, titanium);
      cover.scale.set(0.82, 0.94, sign);
      cover.position.set(0, length * 0.03, sign * (depth / 2 + 0.03));
      parent.add(cover);
      box(parent, width * 0.38, length * 0.52, 0.035, 0, length * 0.5, sign * (depth / 2 + 0.105), insert);
    }

    const conduit = new CatmullRomCurve3([
      new Vector3(width * 0.49, length * 0.11, 0),
      new Vector3(width * 0.67, length * 0.25, 0.02),
      new Vector3(width * 0.63, length * 0.72, 0.02),
      new Vector3(width * 0.27, length * 0.94, 0),
    ]);
    parent.add(new Mesh(new TubeGeometry(conduit, 18, 0.038, 7, false), insert));

    const vent = new Group();
    parent.add(vent);
    for (let index = 0; index < 5; index++) {
      box(vent, width * 0.27, 0.025, 0.024, 0, length * (0.36 + index * 0.06), depth / 2 + 0.13);
    }
    box(parent, 0.021, length * 0.68, 0.024, width * 0.34, length * 0.5, depth / 2 + 0.105, light);
    return vent;
  }

  round(root, 0.91, 0.2, graphite).position.y = 0.08;
  round(root, 0.74, 0.16).position.y = 0.25;
  round(root, 0.68, 0.31, graphite).position.y = 0.42;
  round(root, 0.52, 0.24, insert).position.y = 0.64;
  const baseRing = ring(root, 0.75, 0.016);
  baseRing.rotation.x = -rightAngle;
  baseRing.position.y = 0.33;

  const shoulder = joint(root, 0.87, 0.53, 0.67);
  const core = link(shoulder, 2.27, 0.69, 0.51);
  const elbow = joint(shoulder, 2.27, 0.41, 0.52);
  link(elbow, 1.74, 0.5, 0.42);
  const wrist = joint(elbow, 1.74, 0.26, 0.38);
  box(wrist, 0.43, 0.3, 0.39, 0, 0.25, 0, titanium);

  const claws = [-1, 1].map(sign => {
    const claw = new Group();
    claw.position.set(sign * 0.18, 0.36, 0);
    wrist.add(claw);
    box(claw, 0.12, 0.5, 0.18, sign * 0.04, 0.18, 0, titanium);
    box(claw, 0.2, 0.1, 0.18, -sign * 0.02, 0.47, 0, insert);
    return claw;
  });

  function pose(time: number, x: number, y: number) {
    root.rotation.y = -0.16 + x * 0.2;
    shoulder.rotation.z = 0.58 + Math.sin(time * 0.63) * 0.07 + y * 0.07;
    elbow.rotation.z = 1.36 + Math.sin(time * 0.71 + 0.7) * 0.1 + x * 0.08;
    wrist.rotation.z = 0.63 + Math.sin(time * 0.91) * 0.14;
    claws.forEach((claw, index) => {
      claw.rotation.z = (index === 0 ? 1 : -1) * (0.19 + Math.sin(time * 1.1) * 0.07);
    });
    core.position.z = Math.sin(time * 1.7) * 0.018;
  }
  pose(0, 0, 0);
  return { root, pose };
}
