const STORAGE_KEY = "playroom.studio.world.v1";

export function createDefaultWorld() {
  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    name: "My first world",
    objects: []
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
