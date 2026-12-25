import * as THREE from "three";
import { createStudio } from "./studio/studio.js";
import { createDefaultWorld, loadWorld, saveWorld } from "./world/world-data.js";
import "../styles.css";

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
document.querySelectorAll("[data-add]").forEach(button => {
  button.addEventListener("click", () => {
    const type = button.dataset.add;
    const item = {
      id: crypto.randomUUID(),
      type,
      position: [Math.round(Math.random() * 4 - 2), type === "tree" ? 0 : 0.5, Math.round(Math.random() * 4 - 2)],
      rotation: [0, 0, 0],
      scale: type === "platform" ? [3, 0.35, 3] : [1, 1, 1],
      color: ({ block: "#f59e0b", tree: "#22a06b", rock: "#8792a5", platform: "#b77945" })[type]
    };
    world.objects.push(item);
    selectedId = item.id;
    renderWorld();
    studio.select(selectedId);
  });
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
document.querySelector("#play-button").addEventListener("click", e => {
  playMode = !playMode;
  studio.setPlayMode(playMode);
  e.currentTarget.textContent = playMode ? "✎ Edit" : "▶ Play";
  document.querySelector("#mode-pill").textContent = playMode ? "PLAY MODE" : "EDIT MODE";
  document.querySelector("#viewport-hint").textContent = playMode
    ? "Prototype play mode · Use the mouse to look around"
    : "Drag to orbit · Scroll to zoom · Click an object to select";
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
