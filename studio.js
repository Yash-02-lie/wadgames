import { buildObjectMesh } from "./objects.js";

export function createStudio(THREE, container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#a9d7ee");
  scene.fog = new THREE.Fog("#a9d7ee", 24, 75);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 150);
  camera.position.set(9, 8, 11);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x72845e, 2));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(8, 15, 7);
  sun.castShadow = true;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({ color: "#6eae70", roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.userData.isGround = true;
  scene.add(ground);
  const grid = new THREE.GridHelper(50, 50, "#426e59", "#8ac18c");
  grid.position.y = 0.012;
  scene.add(grid);

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const objectsById = new Map();
  let selectedId = null;
  let selectionCallback = () => {};
  let isDragging = false;
  let lastPointer = { x: 0, y: 0 };
  let playMode = false;
  let placementType = null;
  let placementCallback = () => {};

  function resize() {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  function setWorld(data) {
    while (worldGroup.children.length) {
      const child = worldGroup.children.pop();
      child.traverse(node => {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach(material => material.dispose());
        }
      });
    }
    objectsById.clear();
    for (const item of data.objects) {
      const mesh = buildObjectMesh(THREE, item);
      mesh.userData.objectId = item.id;
      worldGroup.add(mesh);
      objectsById.set(item.id, mesh);
    }
    select(selectedId);
  }
  function select(id) {
    selectedId = id;
    for (const [objectId, mesh] of objectsById) {
      mesh.traverse(node => {
        if (!node.isMesh) return;
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach(material => {
          if (material.emissive) material.emissive.set(objectId === id ? "#3b82f6" : "#000000");
          if (material.emissiveIntensity !== undefined) material.emissiveIntensity = objectId === id ? 0.22 : 0;
        });
      });
    }
  }
  function findObjectRoot(node) {
    let current = node;
    while (current && current.parent !== worldGroup) current = current.parent;
    return current;
  }
  function onPointerDown(event) {
    if (playMode || event.button !== 0) return;
    isDragging = true;
    lastPointer = { x: event.clientX, y: event.clientY };
  }
  function onPointerUp(event) {
    if (playMode || !isDragging) return;
    isDragging = false;
    const moved = Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y);
    if (moved > 5) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(worldGroup.children, true);
    const root = hits.length ? findObjectRoot(hits[0].object) : null;
    const id = root?.userData.objectId ?? null;

    if (id) {
      select(id);
      selectionCallback(id);
      return;
    }

    if (placementType) {
      raycaster.setFromCamera(pointer, camera);
      const groundHit = raycaster.intersectObject(ground, false)[0];
      if (groundHit) placementCallback(placementType, groundHit.point);
      return;
    }

    select(null);
    selectionCallback(null);
  }
  let orbit = { active: false, pointerId: null, x: 0, y: 0, theta: Math.PI / 4, phi: 1.05, radius: 15 };
  function updateCamera() {
    orbit.phi = Math.max(0.18, Math.min(Math.PI / 2.05, orbit.phi));
    camera.position.set(
      orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta),
      orbit.radius * Math.cos(orbit.phi),
      orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta)
    );
    camera.lookAt(0, 0.5, 0);
  }
  updateCamera();
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("contextmenu", e => e.preventDefault());
  renderer.domElement.addEventListener("pointerdown", e => {
    if (e.button === 2 || e.button === 1) {
      orbit.active = true; orbit.pointerId = e.pointerId; orbit.x = e.clientX; orbit.y = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    }
  });
  renderer.domElement.addEventListener("pointermove", e => {
    if (!orbit.active || e.pointerId !== orbit.pointerId) return;
    orbit.theta -= (e.clientX - orbit.x) * 0.008;
    orbit.phi -= (e.clientY - orbit.y) * 0.008;
    orbit.x = e.clientX; orbit.y = e.clientY; updateCamera();
  });
  renderer.domElement.addEventListener("pointerup", e => {
    if (e.pointerId === orbit.pointerId) orbit.active = false;
  });
  renderer.domElement.addEventListener("wheel", e => {
    orbit.radius = Math.max(5, Math.min(35, orbit.radius + e.deltaY * 0.012));
    updateCamera();
  }, { passive: true });

  function animate() {
    renderer.render(scene, camera);
    animationId = requestAnimationFrame(animate);
  }
  let animationId = requestAnimationFrame(animate);

  return {
    setWorld,
    select,
    onSelect(callback) { selectionCallback = callback; },
    setPlacementType(type) { placementType = type; },
    onPlace(callback) { placementCallback = callback; },
    resetCamera() { orbit = { ...orbit, theta: Math.PI / 4, phi: 1.05, radius: 15 }; updateCamera(); },
    setPlayMode(value) { playMode = value; },
    dispose() {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      renderer.dispose();
    }
  };
}
