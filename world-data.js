const STORAGE_KEY = "playroom.studio.world.v1";

export function createDefaultWorld() {
  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    name: "My first world",
    objects: [
      {
        id: crypto.randomUUID(),
        type: "platform",
        position: [0, -0.18, 0],
        rotation: [0, 0, 0],
        scale: [7, 0.35, 7],
        color: "#b77945"
      }
    ]
  };
}

export function saveWorld(world) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(world));
}

export function loadWorld() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.schemaVersion !== 1 || !Array.isArray(parsed.objects)) return null;
    return parsed;
  } catch {
    return null;
  }
}
