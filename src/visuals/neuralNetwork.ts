import {
  BufferGeometry, Float32BufferAttribute, Group, IcosahedronGeometry,
  InstancedMesh, LineBasicMaterial, LineSegments, MeshBasicMaterial, Object3D,
  Points, PointsMaterial, Vector3,
} from "three";

export function createNeuralNetwork() {
  const group = new Group();
  const nodes: Vector3[] = [];
  const paths: Array<[Vector3, Vector3]> = [];
  const segments: number[] = [];
  const count = 50;
  for (let index = 0; index < count; index++) {
    const angle = index * 2.399963;
    const elevation = 1 - 2 * index / (count - 1);
    const radius = Math.sqrt(1 - elevation * elevation);
    nodes.push(new Vector3(
      Math.cos(angle) * radius * 3.8,
      elevation * 2.62,
      Math.sin(angle) * radius * 2.65 - 0.7,
    ));
  }
  for (let index = 0; index < count; index++) {
    const start = nodes[index];
    for (let end = index + 1; end < count; end++) {
      if (start.distanceToSquared(nodes[end]) > 1.82) continue;
      paths.push([start, nodes[end]]);
      segments.push(...start.toArray(), ...nodes[end].toArray());
    }
  }

  const links = new BufferGeometry();
  links.setAttribute("position", new Float32BufferAttribute(segments, 3));
  group.add(new LineSegments(links, new LineBasicMaterial({ color: 0x73c2ce, transparent: true, opacity: 0.19 })));

  const marker = new Object3D();
  const markers = new InstancedMesh(new IcosahedronGeometry(0.038, 0), new MeshBasicMaterial({ color: 0x66c4ca }), nodes.length);
  nodes.forEach((node, index) => {
    marker.position.copy(node);
    marker.updateMatrix();
    markers.setMatrixAt(index, marker.matrix);
  });
  group.add(markers);

  const positions = new Float32BufferAttribute(new Float32Array(paths.length * 3), 3);
  const sparks = new BufferGeometry();
  sparks.setAttribute("position", positions);
  const particles = new Points(sparks, new PointsMaterial({ color: 0xb9fff5, size: 0.037, transparent: true, opacity: 0.75 }));
  particles.frustumCulled = false;
  group.add(particles);

  return {
    group,
    animate(time: number, x: number, y: number) {
      group.rotation.y = time * 0.053 + x * 0.15;
      group.rotation.x = y * 0.13;
      paths.forEach(([start, end], index) => {
        const progress = (time * 0.35 + index * 0.619) % 1;
        positions.setXYZ(index, start.x + (end.x - start.x) * progress, start.y + (end.y - start.y) * progress, start.z + (end.z - start.z) * progress);
      });
      positions.needsUpdate = true;
    },
  };
}
