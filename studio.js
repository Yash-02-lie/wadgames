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
  renderer.domElement.tabIndex = 0;
  renderer.domElement.style.outline = "none";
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
  let pointerDown = { x: 0, y: 0, button: -1 };
  let lastPointer = { x: 0, y: 0 };
  let playMode = false;
  let placementType = null;
  let placementCallback = () => {};
  const keysDown = new Set();
  const mobileMove = { x: 0, y: 0 };
  let player = null;
  let playerYaw = 0;
  let lastFrameTime = performance.now();
  const cameraTarget = new THREE.Vector3(0, 0.5, 0);
  const cameraOffset = new THREE.Vector3();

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
      const child = worldGroup.children[0];
      worldGroup.remove(child);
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
    if (event.button !== 0 && event.button !== 1 && event.button !== 2) return;
    event.preventDefault();
    pointerDown = { x: event.clientX, y: event.clientY, button: event.button };
    isDragging = event.button === 0;
    lastPointer = { x: event.clientX, y: event.clientY };
    orbit.active = true;
    orbit.pointerId = event.pointerId;
    orbit.x = event.clientX;
    orbit.y = event.clientY;
    renderer.domElement.focus({ preventScroll: true });
    renderer.domElement.setPointerCapture(event.pointerId);
  }
  function onPointerUp(event) {
    if (event.pointerId === orbit.pointerId) orbit.active = false;
    const wasLeftClick = pointerDown.button === 0;
    const moved = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
    isDragging = false;
    pointerDown = { x: 0, y: 0, button: -1 };
    if (playMode || !wasLeftClick || moved > 5) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    if (placementType) {
      const groundHit = raycaster.intersectObject(ground, false)[0];
      if (groundHit) placementCallback(placementType, groundHit.point);
      return;
    }

    const hits = raycaster.intersectObjects(worldGroup.children, true);
    const root = hits.length ? findObjectRoot(hits[0].object) : null;
    const id = root?.userData.objectId ?? null;
    select(id);
    selectionCallback(id);
  }
  const mobileViewport = window.matchMedia("(max-width: 700px)");
  const defaultCameraRadius = mobileViewport.matches ? 22 : 15;
  let orbit = { active: false, pointerId: null, x: 0, y: 0, theta: Math.PI / 4, phi: 1.05, radius: defaultCameraRadius };
  function updateCamera() {
    orbit.phi = Math.max(0.05, Math.min(Math.PI - 0.05, orbit.phi));
    if (playMode && player) {
      cameraTarget.set(player.position.x, player.position.y + 1.25, player.position.z);
    } else {
      cameraTarget.set(0, 0.5, 0);
    }
    cameraTarget.add(cameraOffset);
    camera.position.set(
      cameraTarget.x + orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta),
      cameraTarget.y + orbit.radius * Math.cos(orbit.phi),
      cameraTarget.z + orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta)
    );
    camera.lookAt(cameraTarget);
  }

  function createPlayer() {
    const avatar = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: "#e34b55", roughness: 0.8 });
    const skinMat = new THREE.MeshStandardMaterial({ color: "#e7b98f", roughness: 0.9 });
    const darkMat = new THREE.MeshStandardMaterial({ color: "#26364a", roughness: 0.9 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 0.34), bodyMat);
    body.position.y = 1.05;
    avatar.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), skinMat);
    head.position.y = 1.68;
    avatar.add(head);
    // Visible face details sit just outside the front surface of the head (+Z).
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.45 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: "#17202b", roughness: 0.45 });
    const eyeGeometry = new THREE.SphereGeometry(0.052, 12, 10);
    const leftEye = new THREE.Mesh(eyeGeometry, eyeWhiteMat);
    leftEye.position.set(-0.095, 1.73, 0.252);
    avatar.add(leftEye);
    const rightEye = leftEye.clone();
    rightEye.position.x = 0.095;
    avatar.add(rightEye);
    const pupilGeometry = new THREE.SphereGeometry(0.022, 10, 8);
    const leftPupil = new THREE.Mesh(pupilGeometry, pupilMat);
    leftPupil.position.set(-0.095, 1.73, 0.298);
    avatar.add(leftPupil);
    const rightPupil = leftPupil.clone();
    rightPupil.position.x = 0.095;
    avatar.add(rightPupil);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), skinMat);
    nose.position.set(0, 1.645, 0.286);
    avatar.add(nose);
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.72, 0.22), bodyMat);
    leftArm.position.set(-0.42, 1.08, 0);
    avatar.add(leftArm);
    const rightArm = leftArm.clone();
    rightArm.position.x = 0.42;
    avatar.add(rightArm);
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.72, 0.25), darkMat);
    leftLeg.position.set(-0.17, 0.36, 0);
    avatar.add(leftLeg);
    const rightLeg = leftLeg.clone();
    rightLeg.position.x = 0.17;
    avatar.add(rightLeg);
    avatar.traverse(node => {
      if (node.isMesh) { node.castShadow = true; node.receiveShadow = true; }
    });
    avatar.position.set(0, 0, 0);
    scene.add(avatar);
    return avatar;
  }

  function onKeyDown(event) {
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) {
      keysDown.add(event.code);
      if (playMode) event.preventDefault();
    }
  }
  function onKeyUp(event) { keysDown.delete(event.code); }
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  function updatePlayer(delta) {
    if (!playMode || !player) return;
    const forward = Math.max(-1, Math.min(1, (keysDown.has("KeyW") || keysDown.has("ArrowUp") ? 1 : 0) - (keysDown.has("KeyS") || keysDown.has("ArrowDown") ? 1 : 0) - mobileMove.y));
    const side = Math.max(-1, Math.min(1, (keysDown.has("KeyD") || keysDown.has("ArrowRight") ? 1 : 0) - (keysDown.has("KeyA") || keysDown.has("ArrowLeft") ? 1 : 0) + mobileMove.x));
    if (Math.abs(forward) < 0.03 && Math.abs(side) < 0.03) { updateCamera(); return; }
    const length = Math.hypot(forward, side);
    const f = forward / Math.max(1, length);
    const normalizedSide = side / Math.max(1, length);
    // W/Up follows the character's facing direction; S/Down is its reverse.
    const x = -Math.sin(orbit.theta) * f + Math.cos(orbit.theta) * normalizedSide;
    const z = -Math.cos(orbit.theta) * f - Math.sin(orbit.theta) * normalizedSide;
    const speed = 4.2 * delta;
    player.position.x += x * speed;
    player.position.z += z * speed;
    // Keep the character and camera facing forward while moving backward with S.
    if (forward >= 0 || Math.abs(side) > 0.03) {
      playerYaw = Math.atan2(x, z);
      player.rotation.y = playerYaw;
      orbit.theta = playerYaw + Math.PI;
    }
    updateCamera();
  }
  updateCamera();
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", () => {
    isDragging = false;
    pointerDown = { x: 0, y: 0, button: -1 };
    orbit.active = false;
  });
  renderer.domElement.addEventListener("contextmenu", e => e.preventDefault());
  renderer.domElement.addEventListener("pointermove", e => {
    if (!orbit.active || e.pointerId !== orbit.pointerId) return;
    const dx = e.clientX - orbit.x;
    const dy = e.clientY - orbit.y;
    if (pointerDown.button === 0 || pointerDown.button === 1) {
      // Left or middle drag moves across the ground plane.
      const panScale = orbit.radius * 0.0018;
      const right = new THREE.Vector3(Math.cos(orbit.theta), 0, -Math.sin(orbit.theta));
      const forward = new THREE.Vector3(-Math.sin(orbit.theta), 0, -Math.cos(orbit.theta));
      cameraOffset.addScaledVector(right, -dx * panScale);
      cameraOffset.addScaledVector(forward, dy * panScale);
      cameraOffset.x = THREE.MathUtils.clamp(cameraOffset.x, -48, 48);
      cameraOffset.z = THREE.MathUtils.clamp(cameraOffset.z, -48, 48);
    } else {
      orbit.theta -= dx * 0.008;
      orbit.phi -= dy * 0.008;
    }
    orbit.x = e.clientX;
    orbit.y = e.clientY;
    updateCamera();
  });
  renderer.domElement.addEventListener("wheel", e => {
    orbit.radius = Math.max(playMode ? 3.5 : 5, Math.min(35, orbit.radius + e.deltaY * 0.012));
    updateCamera();
  }, { passive: true });

  function animate() {
    const now = performance.now();
    const delta = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;
    updatePlayer(delta);
    renderer.render(scene, camera);
    animationId = requestAnimationFrame(animate);
  }
  let animationId = requestAnimationFrame(animate);

  return {
    setWorld,
    select,
    onSelect(callback) { selectionCallback = callback; },
    setPlacementType(type) { placementType = type; },
    setMoveInput(x, y) { mobileMove.x = x; mobileMove.y = y; },
    onPlace(callback) { placementCallback = callback; },
    resetCamera() { cameraOffset.set(0, 0, 0); orbit = { ...orbit, theta: Math.PI / 4, phi: 1.05, radius: defaultCameraRadius }; updateCamera(); },
    setPlayMode(value) {
      playMode = value;
      cameraOffset.set(0, 0, 0);
      if (playMode) {
        if (!player) player = createPlayer();
        player.visible = true;
        orbit.radius = mobileViewport.matches ? 10 : 7;
        orbit.phi = 1.35;
        // Start with a clear forward direction: W moves into the scene (+Z).
        playerYaw = 0;
        player.rotation.y = playerYaw;
        orbit.theta = Math.PI;
        keysDown.clear();
        renderer.domElement.focus({ preventScroll: true });
      } else {
        if (player) {
          scene.remove(player);
          player.traverse(node => {
            if (node.geometry) node.geometry.dispose();
            if (node.material) node.material.dispose();
          });
          player = null;
        }
        keysDown.clear();
        mobileMove.x = 0; mobileMove.y = 0;
        orbit.radius = defaultCameraRadius;
      }
      updateCamera();
    },
    dispose() {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      renderer.dispose();
    }
  };
}
