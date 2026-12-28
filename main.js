import * as THREE from "three";
import { createStudio } from "./studio.js";
import { createDefaultWorld, loadWorld, saveWorld } from "./world-data.js";

const viewport = document.querySelector("#viewport");
const studio = createStudio(THREE, viewport);
let world = loadWorld() ?? createDefaultWorld();
let selectedId = null;
let playMode = false;

function renderWorld() {
  studio.setWorld(world);
  refreshSelection();
}
function refreshSelection() {
  const object = world.objects.find(item => item.id === selectedId);
  document.querySelector("#empty-selection").hidden = Boolean(object);
  document.querySelector("#object-settings").hidden = !object;
  document.querySelector("#selection-title").textContent = object?.type ?? "Nothing selected";
  document.querySelector("#delete-button").disabled = !object;
  if (!object) return;
  document.querySelector("#object-color").value = object.color;
  ["x", "y", "z"].forEach((axis, i) => {
    document.querySelector(`#pos-${axis}`).value = object.position[i];
    document.querySelector(`#scale-${axis}`).value = object.scale[i];
  });
}
function updateSelected(patch) {
  const object = world.objects.find(item => item.id === selectedId);
  if (!object) return;
  Object.assign(object, patch);
  studio.setWorld(world);
  studio.select(selectedId);
  refreshSelection();
}
const placementHint = document.querySelector("#viewport-hint");
let activePlacementType = null;

function cancelPlacement(message = "Drag to orbit · Scroll to zoom · Click an object to select") {
  activePlacementType = null;
  studio.setPlacementType(null);
  document.querySelectorAll("[data-add]").forEach(item => {
    item.classList.remove("primary");
    item.setAttribute("aria-pressed", "false");
  });
  placementHint.textContent = message;
}

document.querySelectorAll("[data-add]").forEach(button => {
  button.addEventListener("click", () => {
    activePlacementType = button.dataset.add;
    studio.setPlacementType(activePlacementType);
    document.querySelectorAll("[data-add]").forEach(item => {
      item.classList.toggle("primary", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    placementHint.textContent = "Selected " + activePlacementType + " · Now click the spot on the ground where you want to place it";
  });
});

studio.onPlace((type, point) => {
  const item = {
    id: crypto.randomUUID(),
    type,
    position: [
      point.x,
      type === "tree" ? 0 : type === "platform" ? 0.175 : type === "rock" ? 0.7 : 0.5,
      point.z
    ],
    rotation: [0, 0, 0],
    scale: type === "platform" ? [3, 0.35, 3] : [1, 1, 1],
    color: ({ block: "#f59e0b", tree: "#22a06b", rock: "#8792a5", platform: "#b77945" })[type]
  };
  world.objects.push(item);
  selectedId = item.id;
  cancelPlacement("Placed " + type + " · Choose another object to place something else");
  renderWorld();
  studio.select(selectedId);
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !activePlacementType) return;
  cancelPlacement();
});

studio.onSelect(id => { selectedId = id; refreshSelection(); });
document.querySelector("#delete-button").addEventListener("click", () => {
  world.objects = world.objects.filter(item => item.id !== selectedId);
  selectedId = null;
  renderWorld();
});
document.querySelector("#object-color").addEventListener("input", e => updateSelected({ color: e.target.value }));
["x", "y", "z"].forEach((axis, i) => {
  document.querySelector(`#pos-${axis}`).addEventListener("change", e => {
    const object = world.objects.find(item => item.id === selectedId);
    if (!object) return;
    const position = [...object.position];
    position[i] = Number(e.target.value) || 0;
    updateSelected({ position });
  });
  document.querySelector(`#scale-${axis}`).addEventListener("change", e => {
    const object = world.objects.find(item => item.id === selectedId);
    if (!object) return;
    const scale = [...object.scale];
    scale[i] = Math.max(0.1, Number(e.target.value) || 0.1);
    updateSelected({ scale });
  });
});
document.querySelector("#save-button").addEventListener("click", () => {
  world.name = document.querySelector("#world-name").value.trim() || "Untitled world";
  saveWorld(world);
  alert("World saved on this device.");
});
const stage = document.querySelector(".stage");
const joystick = document.querySelector("#mobile-joystick");
const joystickKnob = document.querySelector("#joystick-knob");
let joystickPointer = null;
function updateJoystick(event) {
  const rect = joystick.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const maxDistance = rect.width * 0.31;
  let dx = event.clientX - centerX;
  let dy = event.clientY - centerY;
  const distance = Math.hypot(dx, dy);
  if (distance > maxDistance) {
    dx = dx / distance * maxDistance;
    dy = dy / distance * maxDistance;
  }
  joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  studio.setMoveInput(dx / maxDistance, -dy / maxDistance);
}
function resetJoystick() {
  joystickPointer = null;
  joystickKnob.style.transform = "translate(0, 0)";
  studio.setMoveInput(0, 0);
}
joystick.addEventListener("pointerdown", event => {
  event.preventDefault();
  joystickPointer = event.pointerId;
  joystick.setPointerCapture(event.pointerId);
  updateJoystick(event);
});
joystick.addEventListener("pointermove", event => {
  if (event.pointerId === joystickPointer) {
    event.preventDefault();
    updateJoystick(event);
  }
});
joystick.addEventListener("pointerup", resetJoystick);
joystick.addEventListener("pointercancel", resetJoystick);

document.querySelector("#play-button").addEventListener("click", e => {
  playMode = !playMode;
  studio.setPlayMode(playMode);
  stage.classList.toggle("play-active", playMode);
  const touchDevice = navigator.maxTouchPoints > 0 || ("ontouchstart" in window) || window.matchMedia("(max-width:700px), (hover:none) and (pointer:coarse)").matches;
  joystick.style.display = playMode && touchDevice ? "block" : "none";
  if (!playMode) resetJoystick();
  e.currentTarget.textContent = playMode ? "✎ Edit" : "▶ Play";
  document.querySelector("#mode-pill").textContent = playMode ? "PLAY MODE" : "EDIT MODE";
  document.querySelector("#viewport-hint").textContent = playMode
    ? ((navigator.maxTouchPoints > 0 || ("ontouchstart" in window) || window.matchMedia("(pointer:coarse)").matches) ? "Drag the circle to move · Release to stop" : "WASD or arrow keys to move · Drag mouse to rotate third-person camera · Scroll to zoom")
    : "Drag with left mouse to orbit · Scroll to zoom · Click an object to select";
});
document.querySelector("#reset-camera").addEventListener("click", () => studio.resetCamera());
document.querySelector("#clear-world").addEventListener("click", () => {
  if (!confirm("Remove all objects from this world?")) return;
  world.objects = [];
  selectedId = null;
  renderWorld();
});
document.querySelector("#world-name").value = world.name;
renderWorld();
window.addEventListener("beforeunload", () => studio.dispose());
