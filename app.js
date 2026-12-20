const starterGames = [
  {
    id: "star-dash",
    title: "Star Dash",
    creator: "pixelpals",
    category: "arcade",
    art: "🌠",
    icon: "✦",
    colors: ["#5847aa", "#ad65d3"],
    rating: "4.9",
    plays: "2.4k",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#443773,#17152c);font:16px system-ui;color:#fff}.game{text-align:center}.stars{font-size:76px;filter:drop-shadow(0 0 18px #d5a5ff)}h1{font-size:32px;margin:6px}p{color:#d7c9f2}button{border:0;border-radius:12px;padding:13px 22px;background:#d3afff;color:#281942;font-weight:bold;font-size:16px;cursor:pointer}</style></head><body><main class="game"><div class="stars">✦ ✧ ✦</div><h1>Star Dash</h1><p id="score">Catch the stars. Ready?</p><button id="go">Collect a star!</button></main><script>let n=0;document.querySelector("#go").onclick=()=>{n++;document.querySelector("#score").textContent="Stars collected: "+n+" ✨"}<\/script></body></html>`
  },
  {
    id: "cozy-garden",
    title: "Cozy Garden",
    creator: "mossy",
    category: "chill",
    art: "🌷",
    icon: "❀",
    colors: ["#246b62", "#7cbd83"],
    rating: "4.8",
    plays: "1.8k",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(#c7ebed 0 58%,#83bd84 58%);font:16px system-ui;color:#285d4f}.garden{text-align:center}h1{font-size:32px}button{border:0;border-radius:12px;padding:13px 22px;background:#fff2b0;color:#315b45;font-weight:bold;font-size:16px;cursor:pointer}.flower{font-size:74px}p{color:#43705e}</style></head><body><main class="garden"><div class="flower" id="flower">🌱</div><h1>Cozy Garden</h1><p id="message">Tap to grow something lovely.</p><button id="water">Water the plant</button></main><script>let n=0;const flowers=["🌱","🌿","🌷","🌼","🌻"];document.querySelector("#water").onclick=()=>{n=Math.min(n+1,4);document.querySelector("#flower").textContent=flowers[n];document.querySelector("#message").textContent=n===4?"Your garden is blooming!":"A little water goes a long way."}<\/script></body></html>`
  },
  {
    id: "block-party",
    title: "Block Party",
    creator: "tinybuilds",
    category: "puzzle",
    art: "🧩",
    icon: "▦",
    colors: ["#bc5b53", "#f0a35d"],
    rating: "4.7",
    plays: "980",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff1dc;font:16px system-ui;color:#503b4a}.wrap{text-align:center}h1{font-size:30px;margin:0 0 7px}.grid{width:218px;height:218px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px auto}.grid button{border:0;border-radius:15px;background:#f5bd84;font-size:35px;cursor:pointer}.grid button:nth-child(odd){background:#f4d786}.grid button:active{transform:scale(.94)}p{color:#806975}</style></head><body><main class="wrap"><h1>Block Party</h1><p>Tap the blocks to find the star!</p><div class="grid" id="grid"></div><p id="result">One star is hiding.</p></main><script>const goal=Math.floor(Math.random()*9),grid=document.querySelector("#grid");for(let i=0;i<9;i++){const b=document.createElement("button");b.textContent="";b.setAttribute("aria-label","Block "+(i+1));b.onclick=()=>{if(i===goal){b.textContent="⭐";document.querySelector("#result").textContent="You found it! Party time!"}else{b.textContent="·";document.querySelector("#result").textContent="Not this one. Keep looking!"}};grid.append(b)}<\/script></body></html>`
  },
  {
    id: "cloud-hop",
    title: "Cloud Hop",
    creator: "dreambyte",
    category: "arcade",
    art: "☁️",
    icon: "☁",
    colors: ["#397ab5", "#67c8d1"],
    rating: "4.9",
    plays: "3.1k",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(#7dd8ed,#d1f4ec);font:16px system-ui;color:#244b70}.wrap{text-align:center}h1{font-size:32px}.cloud{font-size:76px;transition:transform .2s}button{border:0;border-radius:12px;padding:13px 22px;background:#fff;color:#315679;font-weight:bold;font-size:16px;cursor:pointer}p{color:#496d84}</style></head><body><main class="wrap"><div class="cloud" id="cloud">☁️</div><h1>Cloud Hop</h1><p id="score">Hops: 0</p><button id="hop">Hop!</button></main><script>let n=0;document.querySelector("#hop").onclick=()=>{n++;const c=document.querySelector("#cloud");c.style.transform="translateY(-24px)";setTimeout(()=>c.style.transform="",170);document.querySelector("#score").textContent="Hops: "+n+" ☁️"}<\/script></body></html>`
  }
];

const grid = document.querySelector("#game-grid");
const search = document.querySelector("#search");
const emptyState = document.querySelector("#empty-state");
const fileInput = document.querySelector("#file-input");
const uploadDialog = document.querySelector("#upload-dialog");
const playDialog = document.querySelector("#play-dialog");
const frame = document.querySelector("#game-frame");
const toast = document.querySelector("#toast");
let uploadedGames = [];
let builtGames = [];
let communityGames = [];
let playHistory = [];
let cloudConfig = {};
let cloudSession = null;
let playerProfile = null;
let studioPublishedId = null;
let currentCategory = "all";
let toastTimer;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function openGame(game) {
  trackGamePlay(game);
  if (game.source === "studio" || game.source === "community") {
    openStudio(game);
    if (game.source === "community") setStudioMode("play");
    return;
  }
  const sampleGame = starterGames.find((item) => item.id === game.id);
  if (!sampleGame) {
    showToast("This game format is not supported. Import a Playroom world file instead.");
    return;
  }
  document.querySelector("#play-title").textContent = sampleGame.title;
  document.querySelector("#play-icon").textContent = sampleGame.icon || "✦";
  const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'">`;
  frame.srcdoc = sampleGame.html.replace(/<head(\s[^>]*)?>/i, (head) => `${head}${csp}`);
  playDialog.showModal();
}

function renderGames() {
  const query = search.value.trim().toLowerCase();
  const matchingGames = [...builtGames, ...communityGames, ...uploadedGames, ...starterGames].filter((game) => {
    const matchesCategory = currentCategory === "all" || game.category === currentCategory;
    const matchesSearch = `${game.title} ${game.creator} ${game.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  const allGames = rankRecommendedGames(matchingGames);

  grid.innerHTML = allGames.map((game) => {
    const isUploaded = game.source === "upload";
    const isBuilt = game.source === "studio" || game.source === "community";
    return `<article class="game-card">
      <button class="game-card-button" type="button" data-game-id="${escapeHtml(game.id)}" aria-label="Play ${escapeHtml(game.title)}">
        <span class="cover" style="background:linear-gradient(140deg,${game.colors[0]},${game.colors[1]})">
          <span class="cover-badge">${game.source === "community" ? "COMMUNITY" : isUploaded || isBuilt ? "YOUR GAME" : escapeHtml(game.category.toUpperCase())}</span>
          <span class="cover-art" aria-hidden="true">${escapeHtml(game.art)}</span>
          <span class="play-overlay" aria-hidden="true">▶</span>
        </span>
        <span class="card-info">
          <span class="game-icon" aria-hidden="true">${escapeHtml(game.icon || "✦")}</span>
          <span class="game-meta"><h3>${escapeHtml(game.title)}</h3><p>${game.source === "community" ? `by ${escapeHtml(game.creator)}` : isUploaded || isBuilt ? "Made by you" : `by ${escapeHtml(game.creator)}`}</p></span>
          <span class="${isUploaded || game.source === "studio" ? "uploaded-label" : "rating"}">${isUploaded || game.source === "studio" ? "LOCAL" : game.source === "community" ? "WORLD" : `★ ${game.rating}`}</span>
        </span>
      </button>
    </article>`;
  }).join("");
  grid.hidden = allGames.length === 0;
  emptyState.hidden = allGames.length !== 0;
}

function rankRecommendedGames(games) {
  if (games.length < 2) return games;
  const categories = [...new Set(games.map((game) => game.category || "other"))];
  const weightedPlays = new Map(categories.map((category) => [category, 0]));
  const recentGames = new Map();
  let totalWeight = 0;
  const historyWindow = playHistory.slice(-40);
  for (let index = 0; index < historyWindow.length; index++) {
    const entry = historyWindow[historyWindow.length - 1 - index];
    const weight = Math.pow(0.94, index);
    if (weightedPlays.has(entry.category)) {
      weightedPlays.set(entry.category, weightedPlays.get(entry.category) + weight);
      totalWeight += weight;
    }
    if (!recentGames.has(entry.id)) recentGames.set(entry.id, index);
  }

  const categoryScores = new Map(categories.map((category) => {
    const smoothedShare = ((weightedPlays.get(category) || 0) + 2) / (totalWeight + categories.length * 2);
    return [category, smoothedShare * 0.45 + 0.55 / categories.length];
  }));
  const remaining = [...games];
  const ordered = [];
  const categoryShown = new Set();
  const shownByCategory = new Map();

  while (remaining.length) {
    const unseenCategories = new Set(remaining
      .map((game) => game.category || "other")
      .filter((category) => !categoryShown.has(category)));
    const candidates = unseenCategories.size
      ? remaining.filter((game) => unseenCategories.has(game.category || "other"))
      : remaining;
    let bestIndex = 0;
    let bestScore = -Infinity;
    candidates.forEach((game, index) => {
      const category = game.category || "other";
      const repeats = shownByCategory.get(category) || 0;
      const recentPosition = recentGames.get(game.id);
      const recencyFactor = recentPosition === undefined ? 1 : recentPosition < 3 ? 0.68 : 0.9;
      const diversityFactor = 1 / (1 + repeats * 0.8);
      const score = (categoryScores.get(category) || 0) * diversityFactor * recencyFactor;
      if (score > bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    });
    const selected = candidates[bestIndex];
    ordered.push(selected);
    const category = selected.category || "other";
    categoryShown.add(category);
    shownByCategory.set(category, (shownByCategory.get(category) || 0) + 1);
    remaining.splice(remaining.indexOf(selected), 1);
  }
  return ordered;
}

function loadPlayHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem("playroom.playHistory") || "[]");
    playHistory = Array.isArray(saved) ? saved.filter((entry) =>
      entry && typeof entry.id === "string" && typeof entry.category === "string"
    ).slice(-60) : [];
  } catch {
    playHistory = [];
  }
  updateRecommendationNote();
}

function trackGamePlay(game) {
  playHistory.push({ id: game.id, category: game.category || "arcade", playedAt: Date.now() });
  playHistory = playHistory.slice(-60);
  try {
    localStorage.setItem("playroom.playHistory", JSON.stringify(playHistory));
  } catch {
    // Keep this session's preferences even when browser storage is unavailable.
  }
  updateRecommendationNote();
  renderGames();
  if (cloudSession?.access_token && playerProfile) {
    playerProfile.play_history = playHistory;
    clearTimeout(trackGamePlay.saveTimer);
    trackGamePlay.saveTimer = setTimeout(() => {
      savePlayerProfile().catch(() => showToast("Play history could not sync. It is still saved in this browser."));
    }, 900);
  }
}

function updateRecommendationNote() {
  const note = document.querySelector("#recommendation-note");
  if (!note) return;
  note.textContent = playHistory.length < 5
    ? "Your picks include every game type first. Play a few and we’ll gently learn what you like."
    : "Based on the kinds of games you play, with different types mixed in to keep things fresh.";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function loadCloudSettings() {
  const siteConfig = window.PLAYROOM_CONFIG || {};
  try {
    const savedConfig = JSON.parse(localStorage.getItem("playroom.supabaseConfig") || "{}");
    cloudConfig = isValidCloudConfig(siteConfig) ? siteConfig : savedConfig;
    cloudSession = JSON.parse(localStorage.getItem("playroom.supabaseSession") || "null");
  } catch {
    cloudConfig = siteConfig;
    cloudSession = null;
  }
  document.querySelector("#supabase-url").value = siteConfig.url || cloudConfig.url || "";
  document.querySelector("#supabase-key").value = siteConfig.anonKey || cloudConfig.anonKey || "";
  document.querySelector("#supabase-setup").hidden = isValidCloudConfig(siteConfig);
  syncAccountUI();
  if (isValidCloudConfig(cloudConfig)) {
    restoreCloudSession();
    fetchCommunityGames();
  }
}

function isValidCloudConfig(config) {
  try {
    const url = new URL(config.url);
    return (url.protocol === "https:" || ["localhost", "127.0.0.1"].includes(url.hostname)) &&
      url.pathname === "/" && !url.search && !url.hash &&
      typeof config.anonKey === "string" && config.anonKey.length >= 20;
  } catch {
    return false;
  }
}

function saveCloudSession() {
  try {
    if (cloudSession) localStorage.setItem("playroom.supabaseSession", JSON.stringify(cloudSession));
    else localStorage.removeItem("playroom.supabaseSession");
  } catch {
    showToast("Browser storage is unavailable. You may need to sign in again after closing this page.");
  }
}

async function cloudFetch(path, options = {}, useUserToken = true) {
  if (!isValidCloudConfig(cloudConfig)) throw new Error("Connect a valid Supabase project first.");
  const headers = {
    apikey: cloudConfig.anonKey,
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {})
  };
  headers.Authorization = useUserToken && cloudSession?.access_token
    ? `Bearer ${cloudSession.access_token}`
    : `Bearer ${cloudConfig.anonKey}`;
  const url = `${cloudConfig.url.replace(/\/+$/, "")}${path}`;
  let response = await fetch(url, { ...options, headers });
  if (response.status === 401 && useUserToken && cloudSession?.refresh_token && await refreshCloudSession()) {
    headers.Authorization = `Bearer ${cloudSession.access_token}`;
    response = await fetch(url, { ...options, headers });
  }
  const text = await response.text();
  let result = null;
  try { result = text ? JSON.parse(text) : null; } catch { result = text; }
  if (!response.ok) {
    const message = result && typeof result === "object"
      ? result.msg || result.message || result.error_description || result.error
      : "";
    throw new Error(message || `Online service error (${response.status}).`);
  }
  return result;
}

async function refreshCloudSession() {
  if (!cloudSession?.refresh_token) return false;
  const result = await cloudFetch("/auth/v1/token?grant_type=refresh_token", {
    method: "POST",
    body: JSON.stringify({ refresh_token: cloudSession.refresh_token })
  }, false);
  if (!result?.access_token) return false;
  cloudSession = result;
  saveCloudSession();
  return true;
}

async function restoreCloudSession() {
  if (!cloudSession?.access_token) return;
  try {
    if (cloudSession.expires_at && cloudSession.expires_at * 1000 < Date.now() + 60000) {
      await refreshCloudSession();
    }
    const user = await cloudFetch("/auth/v1/user");
    if (!user?.id) throw new Error("Session expired");
    cloudSession.user = user;
    await loadPlayerProfile();
    syncAccountUI();
    await fetchCommunityGames();
  } catch {
    cloudSession = null;
    playerProfile = null;
    saveCloudSession();
    syncAccountUI();
  }
}

function syncAccountUI() {
  const signedIn = Boolean(cloudSession?.access_token && cloudSession?.user?.id);
  document.querySelector("#account-trigger").textContent = signedIn
    ? playerProfile?.username || "Account"
    : "Sign in";
  document.querySelector("#account-heading").textContent = signedIn ? "Your player profile" : "Sign in or join";
  document.querySelector("#username-field").hidden = signedIn;
  document.querySelector("#sign-in-button").hidden = signedIn;
  document.querySelector("#sign-up-button").hidden = signedIn;
  document.querySelector("#sign-out-button").hidden = !signedIn;
  document.querySelector("#avatar-customizer").hidden = !signedIn;
  if (signedIn && playerProfile?.avatar) setAvatarControls(playerProfile.avatar);
}

function setAvatarControls(avatar) {
  document.querySelector("#avatar-skin").value = avatar.skin || "#f2c5a5";
  document.querySelector("#avatar-shirt").value = avatar.shirt || "#a77cf4";
  document.querySelector("#avatar-pants").value = avatar.pants || "#42536b";
  document.querySelector("#avatar-accessory").value = avatar.accessory || "none";
  updateAvatarPreview();
}

function getAvatarControls() {
  return {
    skin: document.querySelector("#avatar-skin").value,
    shirt: document.querySelector("#avatar-shirt").value,
    pants: document.querySelector("#avatar-pants").value,
    accessory: document.querySelector("#avatar-accessory").value
  };
}

function updateAvatarPreview() {
  const avatar = getAvatarControls();
  const accessory = { none: "", cap: " 🧢", star: " ✨", headphones: " 🎧" }[avatar.accessory];
  const preview = document.querySelector("#avatar-preview");
  preview.textContent = `🧑${accessory}`;
  preview.style.background = `linear-gradient(145deg, ${avatar.shirt}, ${avatar.pants})`;
  preview.title = `Character colors: skin ${avatar.skin}, shirt ${avatar.shirt}, pants ${avatar.pants}`;
}

async function loadPlayerProfile() {
  if (!cloudSession?.user?.id) return;
  const rows = await cloudFetch(`/rest/v1/profiles?select=username,avatar,play_history&id=eq.${encodeURIComponent(cloudSession.user.id)}&limit=1`);
  const row = Array.isArray(rows) ? rows[0] : null;
  if (row) {
    playerProfile = {
      username: row.username,
      avatar: row.avatar || {},
      play_history: Array.isArray(row.play_history) ? row.play_history : []
    };
    playHistory = playerProfile.play_history.slice(-60);
    try { localStorage.setItem("playroom.playHistory", JSON.stringify(playHistory)); } catch {}
    updateRecommendationNote();
    return;
  }
  playHistory = [];
  updateRecommendationNote();
  playerProfile = {
    username: String(cloudSession.user.user_metadata?.username || `player_${Math.random().toString(36).slice(2, 7)}`)
      .toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 24).padEnd(3, "0"),
    avatar: { skin: "#f2c5a5", shirt: "#a77cf4", pants: "#42536b", accessory: "none" },
    play_history: playHistory
  };
  try {
    await savePlayerProfile();
  } catch (error) {
    if (!/duplicate|unique/i.test(error.message)) throw error;
    playerProfile.username = `player_${Math.random().toString(36).slice(2, 8)}`;
    await savePlayerProfile();
  }
}

async function savePlayerProfile() {
  if (!cloudSession?.user?.id || !playerProfile) throw new Error("Sign in to save your player profile.");
  await cloudFetch("/rest/v1/profiles?on_conflict=id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      id: cloudSession.user.id,
      username: playerProfile.username,
      avatar: playerProfile.avatar,
      play_history: playHistory.slice(-60)
    })
  });
}

async function fetchCommunityGames() {
  if (!isValidCloudConfig(cloudConfig)) return false;
  try {
    const rows = await cloudFetch("/rest/v1/games?select=id,owner_id,title,category,project,creator_name,created_at&order=created_at.desc&limit=100", {}, false);
    communityGames = (Array.isArray(rows) ? rows : []).filter((row) =>
      typeof row.id === "string" && typeof row.title === "string" && isValidProject(row.project)
    ).map((row) => ({
      id: row.id,
      title: row.title,
      creator: row.creator_name || "Player",
      category: row.category || "arcade",
      art: "🌍",
      icon: "✦",
      colors: ["#337b78", "#83c99d"],
      source: "community",
      isMine: Boolean(cloudSession?.user?.id && row.owner_id === cloudSession.user.id),
      project: row.project
    }));
    renderGames();
    return true;
  } catch (error) {
    showToast(`Could not load community games: ${error.message}`);
    return false;
  }
}

async function authenticate(mode) {
  const errorElement = document.querySelector("#account-error");
  errorElement.hidden = true;
  if (!isValidCloudConfig(cloudConfig)) {
    errorElement.textContent = "Connect your Supabase project below before creating an account.";
    errorElement.hidden = false;
    document.querySelector("#supabase-setup").open = true;
    return;
  }
  const email = document.querySelector("#account-email").value.trim();
  const password = document.querySelector("#account-password").value;
  const username = document.querySelector("#account-username").value.trim();
  if (password.length < 8) {
    errorElement.textContent = "Use a password with at least 8 characters.";
    errorElement.hidden = false;
    return;
  }
  if (mode === "signup" && username && !/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
    errorElement.textContent = "Player names must be 3–24 letters, numbers, or underscores.";
    errorElement.hidden = false;
    return;
  }
  try {
    const signUp = mode === "signup";
    const path = signUp ? "/auth/v1/signup" : "/auth/v1/token?grant_type=password";
    const body = { email, password };
    if (signUp) body.data = { username };
    const result = await cloudFetch(path, { method: "POST", body: JSON.stringify(body) }, false);
    if (!result?.access_token) {
      errorElement.textContent = "Check your email to confirm the new account, then sign in.";
      errorElement.hidden = false;
      return;
    }
    cloudSession = result;
    saveCloudSession();
    await loadPlayerProfile();
    syncAccountUI();
    await fetchCommunityGames();
    errorElement.hidden = true;
    showToast(signUp ? "Account created. Welcome to Playroom!" : "You're signed in.");
  } catch (error) {
    errorElement.textContent = error.message;
    errorElement.hidden = false;
  }
}

async function publishStudioGame() {
  if (!studioProject) return;
  if (!cloudSession?.access_token) {
    document.querySelector("#account-dialog").showModal();
    showToast("Sign in to publish your world for everyone.");
    return;
  }
  try {
    const id = studioPublishedId || crypto.randomUUID();
    studioProject.title = studioName.value.trim().slice(0, 32) || "My little world";
    await cloudFetch("/rest/v1/games?on_conflict=id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        id,
        owner_id: cloudSession.user.id,
        title: studioProject.title,
        category: "arcade",
        project: normalizeProject(studioProject),
        creator_name: playerProfile?.username || "player"
      })
    });
    studioPublishedId = id;
    await fetchCommunityGames();
    showToast(`“${studioProject.title}” is published for the community!`);
  } catch (error) {
    showToast(`Could not publish world: ${error.message}`);
  }
}

function loadUploads() {
  uploadedGames = [];
  try { localStorage.removeItem("playroom.uploads"); } catch {}
}

function loadBuiltGames() {
  try {
    const saved = JSON.parse(localStorage.getItem("playroom.studioGames") || "[]");
    builtGames = Array.isArray(saved) ? saved.filter((game) =>
      game && game.source === "studio" && typeof game.id === "string" &&
      game.id.length <= 100 && typeof game.title === "string" &&
      game.title.length <= 32 && isValidProject(game.project)
    ).map((game) => ({
      id: game.id,
      title: game.title,
      creator: "you",
      category: "arcade",
      art: "🌍",
      icon: "🧑🏻",
      colors: ["#337b78", "#83c99d"],
      source: "studio",
      project: normalizeProject(game.project)
    })) : [];
  } catch {
    builtGames = [];
    showToast("Saved worlds could not be read. You can import a game file again.");
  }
}

function addUploadedFile(file) {
  if (!file.name.toLowerCase().endsWith(".playroom") || file.size > 1024 * 1024) {
    document.querySelector("#upload-error").textContent = "Choose a .playroom game file under 1 MB. HTML game uploads are not supported.";
    document.querySelector("#upload-error").hidden = false;
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    if (typeof reader.result !== "string") {
      document.querySelector("#upload-error").textContent = "The file could not be read. Try another .playroom game file.";
      document.querySelector("#upload-error").hidden = false;
      return;
    }
    let imported;
    try { imported = normalizeProject(JSON.parse(reader.result)); } catch {}
    if (!imported) {
      document.querySelector("#upload-error").textContent = "This file is not a valid Playroom world.";
      document.querySelector("#upload-error").hidden = false;
      return;
    }
    imported.title = (imported.title || file.name.replace(/\.playroom$/i, "").replace(/[-_]+/g, " ").trim() || "My world").slice(0, 32);
    const game = {
      id: `studio-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: imported.title,
      creator: "you",
      category: "arcade",
      art: "🌍",
      icon: "🧑🏻",
      colors: ["#337b78", "#83c99d"],
      source: "studio",
      project: imported
    };
    const nextGames = [game, ...builtGames.filter((item) => item.title !== game.title)];
    try {
      localStorage.setItem("playroom.studioGames", JSON.stringify(nextGames));
    } catch {
      document.querySelector("#upload-error").textContent = "Browser storage is full; import could not be saved.";
      document.querySelector("#upload-error").hidden = false;
      return;
    }
    builtGames = nextGames;
    currentCategory = "all";
    document.querySelectorAll(".category").forEach((button) => button.classList.toggle("active", button.dataset.category === "all"));
    renderGames();
    uploadDialog.close();
    fileInput.value = "";
    document.querySelector("#upload-error").hidden = true;
    showToast(`“${imported.title}” is imported. You can play, edit, or publish it.`);
  });
  reader.addEventListener("error", () => {
    document.querySelector("#upload-error").textContent = "The file could not be read. Try another .playroom game file.";
    document.querySelector("#upload-error").hidden = false;
  });
  reader.readAsText(file);
}

document.querySelectorAll(".upload-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#upload-error").hidden = true;
    uploadDialog.showModal();
  });
});
document.querySelector("#choose-file").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", () => {
  if (fileInput.files[0]) addUploadedFile(fileInput.files[0]);
});
const dropzone = document.querySelector("#choose-file");
dropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropzone.classList.add("drag-over");
});
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("drag-over"));
dropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropzone.classList.remove("drag-over");
  if (event.dataTransfer.files[0]) addUploadedFile(event.dataTransfer.files[0]);
});

document.querySelectorAll(".category").forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;
    document.querySelectorAll(".category").forEach((item) => item.classList.toggle("active", item === button));
    renderGames();
  });
});
search.addEventListener("input", renderGames);
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-game-id]");
  if (!button) return;
  const game = [...builtGames, ...uploadedGames, ...starterGames].find((item) => item.id === button.dataset.gameId);
  if (game) openGame(game);
});
document.querySelectorAll(".play-close").forEach((button) => button.addEventListener("click", () => playDialog.close()));
playDialog.addEventListener("close", () => { frame.srcdoc = ""; });
document.querySelector("#explore-button").addEventListener("click", () => document.querySelector("#games").scrollIntoView({ behavior: "smooth" }));
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});

const studioDialog = document.querySelector("#studio-dialog");
const worldCanvas = document.querySelector("#world-canvas");
const worldContext = worldCanvas.getContext("2d");
const studioName = document.querySelector("#project-name");
const studioPanel = document.querySelector(".studio-panel");
const studioModes = {
  edit: {
    label: "BUILD MODE",
    help: "Choose an item, then click a tile to place it.",
    button: "▶ Play"
  },
  play: {
    label: "PLAY MODE",
    help: "Move around and collect the shiny gems!",
    button: "✎ Build"
  }
};
const studioToolInfo = {
  character: { label: "Buddy", icon: "🧑🏻" },
  tree: { label: "Tree", icon: "🌳" },
  crystal: { label: "Gem", icon: "💎" },
  platform: { label: "Platform", icon: "🪵" },
  rock: { label: "Rock", icon: "🪨" }
};
let studioProject = null;
let studioGameId = null;
let studioTool = "character";
let studioMode = "edit";
let studioOpen = false;
let studioFrame = 0;
let studioPlayer = { x: 2, z: 2 };
let studioCollected = new Set();
let studioJumpUntil = 0;
let studioTileSize = 24;
let studioGroundY = 90;

function isValidProject(project) {
  const validPoint = (point) => point && Number.isInteger(point.x) && Number.isInteger(point.z) &&
    point.x >= 0 && point.x < 8 && point.z >= 0 && point.z < 8;
  const allowedTypes = ["tree", "crystal", "platform", "rock", "character"];
  return Boolean(project && typeof project === "object" &&
    (project.title === undefined || (typeof project.title === "string" && project.title.length <= 32)) &&
    validPoint(project.player) && /^#[\da-f]{6}$/i.test(project.player.color || "") &&
    [project.player.skin, project.player.pants].every((color) => color === undefined || /^#[\da-f]{6}$/i.test(color)) &&
    ["none", "cap", "star", "headphones", undefined].includes(project.player.accessory) &&
    Array.isArray(project.objects) && project.objects.length <= 80 &&
    project.objects.every((item) => item && allowedTypes.includes(item.type) &&
      validPoint(item) && (!item.id || (typeof item.id === "string" && item.id.length <= 64))));
}

function createDefaultProject() {
  const avatar = playerProfile?.avatar || {};
  return {
    title: "My little world",
    player: {
      x: 2, z: 2,
      color: avatar.shirt || "#a77cf4",
      skin: avatar.skin || "#f2c5a5",
      pants: avatar.pants || "#42536b",
      accessory: avatar.accessory || "none"
    },
    objects: [
      { id: "starter-tree", type: "tree", x: 5, z: 2 },
      { id: "starter-gem", type: "crystal", x: 5, z: 5 },
      { id: "starter-platform", type: "platform", x: 2, z: 5 }
    ]
  };
}

function normalizeProject(value) {
  const project = value && value.project ? value.project : value;
  if (!isValidProject(project)) return null;
  return {
    title: String(project.title || "My little world").slice(0, 32),
    player: {
      x: project.player.x,
      z: project.player.z,
      color: project.player.color.toLowerCase(),
      skin: project.player.skin || "#f2c5a5",
      pants: project.player.pants || "#42536b",
      accessory: project.player.accessory || "none"
    },
    objects: project.objects.map((item, index) => ({
      id: item.id || `item-${index}`,
      type: item.type,
      x: item.x,
      z: item.z
    }))
  };
}

function openStudio(project) {
  studioProject = project ? normalizeProject(project) : createDefaultProject();
  if (!studioProject) {
    showToast("That game file is not valid. Try importing a Playroom game file.");
    return;
  }
  studioGameId = project?.source === "studio" && project.id ? project.id : null;
  studioPublishedId = project?.source === "community" && project.isMine ? project.id : null;
  studioName.value = studioProject.title;
  document.querySelector("#buddy-color").value = studioProject.player.color;
  studioPlayer = { x: studioProject.player.x, z: studioProject.player.z };
  studioCollected = new Set();
  studioTool = "character";
  setStudioMode("edit");
  document.querySelectorAll(".tool-button").forEach((button) => {
    button.classList.toggle("selected", button.dataset.tool === studioTool);
  });
  if (!studioDialog.open) studioDialog.showModal();
  studioOpen = true;
  resizeWorldCanvas();
  renderSceneItems();
  studioFrame = requestAnimationFrame(studioLoop);
}

function setStudioMode(mode) {
  studioMode = mode;
  const config = studioModes[mode];
  document.querySelector("#stage-mode").textContent = config.label;
  document.querySelector("#stage-help").textContent = config.help;
  document.querySelector("#stage-help").hidden = mode === "play";
  document.querySelector("#play-controls").hidden = mode !== "play";
  document.querySelector("#studio-play").textContent = config.button;
  studioPanel.classList.toggle("play-mode", mode === "play");
  if (studioProject && mode === "play") {
    studioPlayer = { x: studioProject.player.x, z: studioProject.player.z };
    studioCollected = new Set();
  }
  drawStudioWorld();
}

function resizeWorldCanvas() {
  const width = Math.max(1, worldCanvas.clientWidth);
  const height = Math.max(1, worldCanvas.clientHeight);
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (worldCanvas.width !== Math.round(width * ratio) || worldCanvas.height !== Math.round(height * ratio)) {
    worldCanvas.width = Math.round(width * ratio);
    worldCanvas.height = Math.round(height * ratio);
  }
  worldContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  studioTileSize = Math.min(28, Math.max(15, width / 18));
  studioGroundY = Math.max(78, height * 0.21);
  drawStudioWorld();
}

function worldPoint(x, z, height = 0) {
  return {
    x: worldCanvas.clientWidth / 2 + (x - z) * studioTileSize,
    y: studioGroundY + (x + z) * studioTileSize * 0.5 - height
  };
}

function drawDiamond(x, y, width, height, color, stroke = "") {
  worldContext.beginPath();
  worldContext.moveTo(x, y - height / 2);
  worldContext.lineTo(x + width / 2, y);
  worldContext.lineTo(x, y + height / 2);
  worldContext.lineTo(x - width / 2, y);
  worldContext.closePath();
  worldContext.fillStyle = color;
  worldContext.fill();
  if (stroke) {
    worldContext.strokeStyle = stroke;
    worldContext.lineWidth = 1;
    worldContext.stroke();
  }
}

function drawWorldObject(item, x, y, time) {
  const ctx = worldContext;
  if (item.type === "tree") {
    ctx.fillStyle = "#79573e";
    ctx.fillRect(x - 5, y - 25, 10, 28);
    ctx.fillStyle = "#397f61";
    ctx.beginPath();
    ctx.ellipse(x, y - 40, 19, 23, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#59a777";
    ctx.beginPath();
    ctx.ellipse(x - 9, y - 48, 12, 14, -.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#80c584";
    ctx.beginPath();
    ctx.ellipse(x + 7, y - 45, 9, 12, .3, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.type === "crystal") {
    const bob = Math.sin(time / 330 + item.x * 2) * 3;
    ctx.save();
    ctx.translate(x, y - 23 + bob);
    ctx.rotate(.14);
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(11, -3);
    ctx.lineTo(7, 12);
    ctx.lineTo(-7, 12);
    ctx.lineTo(-11, -3);
    ctx.closePath();
    ctx.fillStyle = "#69e4e6";
    ctx.fill();
    ctx.strokeStyle = "#e4ffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(0, 8);
    ctx.strokeStyle = "#c1ffff";
    ctx.stroke();
    ctx.restore();
  } else if (item.type === "platform") {
    drawPlatform(x, y, "#d29a5b");
  } else if (item.type === "rock") {
    ctx.fillStyle = "#667181";
    ctx.beginPath();
    ctx.ellipse(x, y - 8, 15, 11, -.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8d9cad";
    ctx.beginPath();
    ctx.ellipse(x - 3, y - 12, 8, 5, -.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.type === "character") {
    drawBuddy(x, y, item.color || "#f28ca9", time, 0);
  }
}

function drawPlatform(x, y, color) {
  const ctx = worldContext;
  const width = studioTileSize * 1.24;
  const halfHeight = studioTileSize * .42;
  const depth = 14;
  ctx.beginPath();
  ctx.moveTo(x, y - depth);
  ctx.lineTo(x + width / 2, y + halfHeight - depth);
  ctx.lineTo(x, y + halfHeight * 2 - depth);
  ctx.lineTo(x - width / 2, y + halfHeight - depth);
  ctx.closePath();
  ctx.fillStyle = "#edbd7b";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - width / 2, y + halfHeight - depth);
  ctx.lineTo(x, y + halfHeight * 2 - depth);
  ctx.lineTo(x, y + halfHeight * 2);
  ctx.lineTo(x - width / 2, y + halfHeight);
  ctx.closePath();
  ctx.fillStyle = "#a97245";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y + halfHeight - depth);
  ctx.lineTo(x, y + halfHeight * 2 - depth);
  ctx.lineTo(x, y + halfHeight * 2);
  ctx.lineTo(x + width / 2, y + halfHeight);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  drawDiamond(x, y + halfHeight - depth, width, halfHeight * 2, "#f1c98d", "#fff1c8");
}

function drawBuddy(x, y, color, time, jump = 0, facing = 0, avatar = {}) {
  const ctx = worldContext;
  const sway = Math.sin(time / 320 + x) * 1.2;
  const walk = studioMode === "play" ? Math.sin(time / 90) * 2 : 0;
  const ground = y - jump;
  ctx.fillStyle = "#34464a40";
  ctx.beginPath();
  ctx.ellipse(x, y - 1, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = avatar.pants || "#42536b";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 4, ground - 15);
  ctx.lineTo(x - 5 + walk, ground - 5);
  ctx.moveTo(x + 4, ground - 15);
  ctx.lineTo(x + 5 - walk, ground - 5);
  ctx.stroke();
  ctx.fillStyle = "#f4f1ff";
  ctx.beginPath();
  ctx.ellipse(x - 5 + walk, ground - 4, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 5 - walk, ground - 4, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = avatar.skin || "#f1c2a5";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 8, ground - 32);
  ctx.lineTo(x - 12 + sway, ground - 20);
  ctx.moveTo(x + 8, ground - 32);
  ctx.lineTo(x + 12 - sway, ground - 21);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x - 10, ground - 37, 20, 23, 7);
  ctx.fill();
  ctx.fillStyle = "#ffffff55";
  ctx.beginPath();
  ctx.roundRect(x - 5, ground - 34, 3, 13, 2);
  ctx.fill();

  const headY = ground - 47 + sway * .3;
  ctx.fillStyle = avatar.skin || "#f2c5a5";
  ctx.beginPath();
  ctx.arc(x, headY, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#563e39";
  ctx.beginPath();
  ctx.arc(x, headY - 2, 10, Math.PI, Math.PI * 2);
  ctx.lineTo(x + 8, headY - 3);
  ctx.quadraticCurveTo(x + facing * 3, headY - 12, x - 8, headY - 2);
  ctx.fill();

  ctx.fillStyle = "#333148";
  ctx.beginPath();
  ctx.arc(x - 3 + facing, headY, 1.2, 0, Math.PI * 2);
  ctx.arc(x + 3 + facing, headY, 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#a45f63";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x + facing, headY + 2, 3, .15, Math.PI - .15);
  ctx.stroke();
  if (avatar.accessory === "cap") {
    ctx.fillStyle = "#ffd26e";
    ctx.beginPath();
    ctx.ellipse(x, headY - 8, 11, 4, -.05, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 9, headY - 9, 15, 3);
  } else if (avatar.accessory === "star") {
    ctx.fillStyle = "#fff1a7";
    ctx.font = "10px sans-serif";
    ctx.fillText("✦", x - 13, headY - 5);
    ctx.fillText("✦", x + 7, headY - 5);
  } else if (avatar.accessory === "headphones") {
    ctx.strokeStyle = "#8ae4e0";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, headY, 11, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#8ae4e0";
    ctx.fillRect(x - 12, headY - 1, 4, 8);
    ctx.fillRect(x + 8, headY - 1, 4, 8);
  }
}

function drawStudioWorld() {
  if (!worldContext || !studioProject || !worldCanvas.clientWidth || !worldCanvas.clientHeight) return;
  const ctx = worldContext;
  const width = worldCanvas.clientWidth;
  const height = worldCanvas.clientHeight;
  const time = performance.now();
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#83cce6");
  sky.addColorStop(.58, "#d2e9db");
  sky.addColorStop(1, "#b2d49a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#fff2c7";
  ctx.beginPath();
  ctx.arc(width * .78, height * .17, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff75";
  for (const [cloudX, cloudY, scale] of [[.16, .15, 1], [.49, .1, .7], [.88, .3, .65]]) {
    ctx.beginPath();
    ctx.ellipse(width * cloudX, height * cloudY, 27 * scale, 9 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(width * cloudX - 10 * scale, height * cloudY - 5 * scale, 13 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(width * cloudX + 9 * scale, height * cloudY - 4 * scale, 14 * scale, 11 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const half = studioTileSize;
  for (let sum = 0; sum < 16; sum++) {
    for (let x = 0; x < 8; x++) {
      const z = sum - x;
      if (z < 0 || z > 7) continue;
      const point = worldPoint(x + .5, z + .5);
      const shade = (x + z) % 2 ? "#87bd81" : "#91c887";
      drawDiamond(point.x, point.y, half * 2, half, shade, "#ffffff28");
    }
  }

  const actors = studioProject.objects
    .filter((item) => !(studioMode === "play" && studioCollected.has(item.id)))
    .map((item) => ({ ...item, order: item.x + item.z, isPlayer: false }));
  actors.push({
    type: "player",
    x: studioMode === "play" ? studioPlayer.x : studioProject.player.x,
    z: studioMode === "play" ? studioPlayer.z : studioProject.player.z,
    color: studioProject.player.color,
    avatar: studioProject.player,
    order: (studioMode === "play" ? studioPlayer.x + studioPlayer.z : studioProject.player.x + studioProject.player.z),
    isPlayer: true
  });
  actors.sort((a, b) => a.order - b.order);
  for (const actor of actors) {
    const point = worldPoint(actor.x + .5, actor.z + .5);
    if (actor.isPlayer) {
      const jump = studioMode === "play" ? Math.max(0, Math.sin(Math.PI * (studioJumpUntil - time) / 420) * 26) : 0;
      const facing = studioPlayer.facing || 0;
      drawBuddy(point.x, point.y, actor.color, time, jump, facing, actor.avatar);
    } else {
      drawWorldObject(actor, point.x, point.y, time);
    }
  }
}

function studioLoop(time) {
  if (!studioOpen) return;
  drawStudioWorld();
  studioFrame = requestAnimationFrame(studioLoop);
}

function renderSceneItems() {
  if (!studioProject) return;
  const items = [
    { type: "buddy", x: studioProject.player.x, z: studioProject.player.z, icon: "🧑🏻", label: "Your buddy" },
    ...studioProject.objects.map((item) => ({
      ...item,
      icon: studioToolInfo[item.type]?.icon || "✦",
      label: studioToolInfo[item.type]?.label || "Buddy"
    }))
  ];
  document.querySelector("#item-count").textContent = `${items.length} ${items.length === 1 ? "item" : "items"}`;
  document.querySelector("#scene-items").innerHTML = items.map((item) =>
    `<li><span aria-hidden="true">${escapeHtml(item.icon)}</span><span>${escapeHtml(item.label)}</span></li>`
  ).join("");
}

function placeStudioItem(event) {
  if (!studioProject || studioMode !== "edit") return;
  const rect = worldCanvas.getBoundingClientRect();
  const px = event.clientX - rect.left;
  const py = event.clientY - rect.top;
  const dx = (px - rect.width / 2) / studioTileSize;
  const dy = (py - studioGroundY) / (studioTileSize * .5);
  const tileX = Math.floor((dx + dy) / 2);
  const tileZ = Math.floor((dy - dx) / 2);
  if (tileX < 0 || tileX > 7 || tileZ < 0 || tileZ > 7) return;

  if (studioTool === "character") {
    studioProject.player.x = tileX;
    studioProject.player.z = tileZ;
  } else if (studioTool === "erase") {
    const index = studioProject.objects.findIndex((item) => item.x === tileX && item.z === tileZ);
    if (index < 0) {
      showToast("Select a placed item to erase it.");
      return;
    }
    studioProject.objects.splice(index, 1);
  } else {
    const existing = studioProject.objects.findIndex((item) => item.x === tileX && item.z === tileZ);
    const item = { id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type: studioTool, x: tileX, z: tileZ };
    if (existing >= 0) studioProject.objects.splice(existing, 1, item);
    else if (studioProject.objects.length < 80) studioProject.objects.push(item);
    else {
      showToast("This world has reached the 80 item limit.");
      return;
    }
  }
  renderSceneItems();
  drawStudioWorld();
}

function moveStudioPlayer(dx, dz) {
  if (!studioProject || studioMode !== "play") return;
  const nextX = Math.max(0, Math.min(7, studioPlayer.x + dx));
  const nextZ = Math.max(0, Math.min(7, studioPlayer.z + dz));
  const blocked = studioProject.objects.some((item) =>
    (item.type === "tree" || item.type === "rock") && item.x === nextX && item.z === nextZ
  );
  if (blocked) return;
  studioPlayer = { ...studioPlayer, x: nextX, z: nextZ, facing: dx === 0 ? 0 : Math.sign(dx) };
  for (const item of studioProject.objects) {
    if (item.type === "crystal" && item.x === nextX && item.z === nextZ && !studioCollected.has(item.id)) {
      studioCollected.add(item.id);
      const count = studioCollected.size;
      showToast(count === 1 ? "Gem collected! ✨" : `${count} gems collected! ✨`);
    }
  }
  drawStudioWorld();
}

function saveStudioGame() {
  const title = studioName.value.trim() || "My little world";
  studioProject.title = title.slice(0, 32);
  const game = {
    id: studioGameId || `studio-${Date.now()}`,
    title: studioProject.title,
    creator: "you",
    category: "arcade",
    art: "🌍",
    icon: "🧑🏻",
    colors: ["#337b78", "#83c99d"],
    source: "studio",
    project: normalizeProject(studioProject)
  };
  const nextGames = [game, ...builtGames.filter((item) => item.id !== game.id)];
  let saved = true;
  try {
    localStorage.setItem("playroom.studioGames", JSON.stringify(nextGames));
  } catch {
    saved = false;
  }
  studioGameId = game.id;
  builtGames = nextGames;
  renderGames();
  showToast(saved
    ? `“${game.title}” is saved on this device.`
    : `“${game.title}” is saved for this session. Export its game file to keep it.`);
}

function exportStudioGame() {
  if (!studioProject) return;
  studioProject.title = studioName.value.trim().slice(0, 32) || "My little world";
  const contents = JSON.stringify({ format: "playroom-world", version: 1, project: studioProject }, null, 2);
  const url = URL.createObjectURL(new Blob([contents], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${studioProject.title.replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g, "-") || "my-world"}.playroom`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Game file exported. Share it so a friend can import your world.");
}

function importStudioGame(file) {
  if (!file || file.size > 1024 * 1024) {
    showToast("Choose a Playroom game file under 1 MB.");
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(reader.result);
      const project = normalizeProject(parsed);
      if (!project) throw new Error("Invalid world");
      openStudio(project);
      showToast(`“${project.title}” imported. Save it to add it to your games.`);
    } catch {
      showToast("That file could not be imported as a Playroom world.");
    }
  });
  reader.addEventListener("error", () => showToast("Could not read that game file."));
  reader.readAsText(file);
}

document.querySelectorAll(".studio-trigger").forEach((button) => {
  button.addEventListener("click", () => openStudio());
});
document.querySelectorAll(".tool-button").forEach((button) => {
  button.addEventListener("click", () => {
    studioTool = button.dataset.tool;
    document.querySelectorAll(".tool-button").forEach((item) => item.classList.toggle("selected", item === button));
    const message = studioTool === "character"
      ? "Click a tile to choose where your buddy starts."
      : studioTool === "erase"
        ? "Click a placed item to remove it."
        : `Click a tile to place a ${studioToolInfo[studioTool].label.toLowerCase()}.`;
    document.querySelector("#stage-help").textContent = message;
  });
});
worldCanvas.addEventListener("click", placeStudioItem);
document.querySelector("#buddy-color").addEventListener("input", (event) => {
  if (!studioProject) return;
  studioProject.player.color = event.target.value;
  studioProject.player.shirt = event.target.value;
  drawStudioWorld();
});
document.querySelector("#studio-play").addEventListener("click", () => {
  setStudioMode(studioMode === "edit" ? "play" : "edit");
});
document.querySelector("#studio-save").addEventListener("click", saveStudioGame);
document.querySelector("#studio-publish").addEventListener("click", publishStudioGame);
document.querySelector("#studio-export").addEventListener("click", exportStudioGame);
document.querySelector("#studio-import").addEventListener("click", () => document.querySelector("#project-input").click());
document.querySelector("#project-input").addEventListener("change", (event) => {
  importStudioGame(event.target.files[0]);
  event.target.value = "";
});
document.querySelector("#studio-close").addEventListener("click", () => studioDialog.close());
document.querySelectorAll("[data-move]").forEach((button) => {
  button.addEventListener("click", () => {
    const [dx, dz] = button.dataset.move.split(",").map(Number);
    moveStudioPlayer(dx, dz);
  });
});
document.querySelector("[data-jump]").addEventListener("click", () => {
  studioJumpUntil = performance.now() + 420;
});
document.querySelector("#account-trigger").addEventListener("click", () => {
  document.querySelector("#account-error").hidden = true;
  document.querySelector("#account-dialog").showModal();
});
document.querySelector("#sign-in-button").addEventListener("click", () => authenticate("signin"));
document.querySelector("#sign-up-button").addEventListener("click", () => authenticate("signup"));
document.querySelector("#sign-out-button").addEventListener("click", async () => {
  try {
    if (cloudSession?.access_token) await cloudFetch("/auth/v1/logout", { method: "POST" });
  } catch (error) {
    showToast(`Could not sign out cleanly: ${error.message}`);
  } finally {
    cloudSession = null;
    playerProfile = null;
    playHistory = [];
    try { localStorage.setItem("playroom.playHistory", "[]"); } catch {}
    updateRecommendationNote();
    saveCloudSession();
    syncAccountUI();
    document.querySelector("#account-dialog").close();
  }
});
document.querySelector("#save-supabase-config").addEventListener("click", async () => {
  const config = {
    url: document.querySelector("#supabase-url").value.trim().replace(/\/+$/, ""),
    anonKey: document.querySelector("#supabase-key").value.trim()
  };
  if (!isValidCloudConfig(config)) {
    showToast("Enter an HTTPS Supabase project URL and its public anon/publishable key.");
    return;
  }
  cloudConfig = config;
  try {
    localStorage.setItem("playroom.supabaseConfig", JSON.stringify(cloudConfig));
  } catch {
    showToast("Browser storage is unavailable; service settings could not be saved.");
    return;
  }
  const loaded = await fetchCommunityGames();
  if (cloudSession) await restoreCloudSession();
  if (loaded) showToast("Online game service connected.");
});
document.querySelectorAll("#avatar-skin, #avatar-shirt, #avatar-pants, #avatar-accessory").forEach((control) => {
  control.addEventListener("change", updateAvatarPreview);
});
document.querySelector("#save-avatar").addEventListener("click", async () => {
  if (!playerProfile || !cloudSession?.access_token) return;
  playerProfile.avatar = getAvatarControls();
  try {
    await savePlayerProfile();
    if (studioProject) {
      studioProject.player = { ...studioProject.player, ...playerProfile.avatar, color: playerProfile.avatar.shirt };
      drawStudioWorld();
    }
    showToast("Your character is saved!");
  } catch (error) {
    showToast(`Could not save your character: ${error.message}`);
  }
});
studioDialog.addEventListener("close", () => {
  studioOpen = false;
  cancelAnimationFrame(studioFrame);
});
window.addEventListener("resize", resizeWorldCanvas);
document.addEventListener("keydown", (event) => {
  if (!studioDialog.open || studioMode !== "play" || event.target instanceof HTMLInputElement) return;
  const key = event.key.toLowerCase();
  const moves = {
    arrowup: [0, -1], w: [0, -1],
    arrowdown: [0, 1], s: [0, 1],
    arrowleft: [-1, 0], a: [-1, 0],
    arrowright: [1, 0], d: [1, 0]
  };
  if (moves[key]) {
    event.preventDefault();
    moveStudioPlayer(...moves[key]);
  } else if (event.code === "Space") {
    event.preventDefault();
    studioJumpUntil = performance.now() + 420;
  }
});

loadUploads();
loadBuiltGames();
loadPlayHistory();
loadCloudSettings();
renderGames();
