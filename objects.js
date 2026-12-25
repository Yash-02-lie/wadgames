export function buildObjectMesh(THREE, item) {
  const group = new THREE.Group();
  group.position.fromArray(item.position);
  group.rotation.set(...item.rotation);
  group.scale.fromArray(item.scale);
  const material = new THREE.MeshStandardMaterial({
    color: item.color || "#f59e0b",
    roughness: 0.82,
    metalness: 0.02
  });
  const addMesh = (geometry, y = 0) => {
    const mesh = new THREE.Mesh(geometry, material.clone());
    mesh.position.y = y;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  switch (item.type) {
    case "tree":
      addMesh(new THREE.CylinderGeometry(0.12, 0.18, 1.2, 7), 0.6);
      const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(0.75, 1.7, 7),
        new THREE.MeshStandardMaterial({ color: item.color || "#22a06b", roughness: 1 })
      );
      leaves.position.y = 1.85;
      leaves.castShadow = true;
      group.add(leaves);
      break;
    case "rock":
      addMesh(new THREE.DodecahedronGeometry(0.7, 0), 0.55);
      break;
    case "platform":
      addMesh(new THREE.BoxGeometry(1, 1, 1), 0);
      break;
    case "block":
    default:
      addMesh(new THREE.BoxGeometry(1, 1, 1), 0.5);
      break;
  }
  return group;
}
