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
  },
  {
    id: "gem-rush",
    title: "Gem Rush",
    creator: "wadgames",
    category: "arcade",
    art: "💎",
    icon: "💎",
    colors: ["#790b13", "#e02b3a"],
    rating: "5.0",
    plays: "New",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at 50% 20%,#42151b,#0e0708);font:16px system-ui;color:#fff0dc}.game{width:min(420px,92vw);text-align:center}.gems{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:20px auto}.gems button{height:68px;border:1px solid #790b13;border-radius:14px;background:#1a0c0e;font-size:34px;cursor:pointer;transition:transform .15s,background .15s}.gems button:hover{transform:translateY(-3px);background:#351116}p{color:#e4c9bd}button:focus-visible{outline:3px solid #e02b3a;outline-offset:2px}</style></head><body><main class="game"><div style="font-size:68px">💎</div><h1>Gem Rush</h1><p id="score">Tap gems to collect 10. Score: 0</p><div class="gems" id="gems"></div><p id="message" aria-live="polite">Ready? Find the sparkle!</p></main><script>let score=0;const tray=document.querySelector("#gems"),message=document.querySelector("#message");for(let i=0;i<12;i++){const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Gem "+(i+1));b.textContent=["💎","🔸","🔹"][Math.floor(Math.random()*3)];b.onclick=()=>{if(score>=10)return;score++;b.textContent="✨";b.disabled=true;document.querySelector("#score").textContent="Tap gems to collect 10. Score: "+score;if(score===10)message.textContent="You found them all! Treasure secured! 🎉"};tray.append(b)}<\/script></main></body></html>`
  },
  {
    id: "rocky-run",
    title: "Rocky Run",
    creator: "wadgames",
    category: "arcade",
    art: "🏁",
    icon: "🏃",
    colors: ["#351116", "#e02b3a"],
    rating: "5.0",
    plays: "New",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(#251014,#0e0708);font:16px system-ui;color:#fff0dc}.game{width:min(540px,94vw);text-align:center}.track{position:relative;height:155px;margin:22px 0 15px;overflow:hidden;border:2px solid #790b13;border-radius:16px;background:linear-gradient(#301217 0 72%,#50353a 72%)}.track:after{content:"";position:absolute;left:0;right:0;bottom:19px;border-bottom:3px dashed #e4c9bd66}.runner,.rock,.flag{position:absolute;z-index:1;bottom:25px;font-size:40px;transition:left .2s,bottom .15s}.runner{left:7%}.runner.jump{bottom:94px}.rock{left:var(--rock);font-size:35px}.flag{right:4%;font-size:43px}button{padding:12px 22px;border:0;border-radius:10px;background:#e02b3a;color:#fff0dc;font-weight:700;font-size:15px;cursor:pointer}p{color:#e4c9bd}</style></head><body><main class="game"><h1>Rocky Run</h1><p id="status" aria-live="polite">Jump the rocks and reach the flag!</p><div class="track" id="track"><span class="runner" id="runner">🏃</span><span class="rock" id="rock">🪨</span><span class="flag">🏁</span></div><button id="jump" type="button">Jump / start</button><p>Space or tap Jump. Time your leap!</p></main><script>let step=0,running=false,jumping=false,timer=null;const runner=document.querySelector("#runner"),status=document.querySelector("#status"),rock=document.querySelector("#rock");const hazards=[4,8,12,16];function jump(){if(!running){running=true;step=0;status.textContent="Go! Jump the rocks!";timer=setInterval(tick,420)}jumping=true;runner.classList.add("jump");setTimeout(()=>{jumping=false;runner.classList.remove("jump")},650)}function tick(){step++;runner.style.left=Math.min(82,7+step*3.8)+"%";rock.style.setProperty("--rock",Math.min(83,7+Math.max(0,hazards.find(n=>n>=step)-step)*3.8)+"%");if(hazards.includes(step)&&!jumping){clearInterval(timer);running=false;status.textContent="Ouch! Tap Jump to try again."}else if(step>=20){clearInterval(timer);running=false;status.textContent="You made it! Flag reached! 🎉"}}document.querySelector("#jump").onclick=jump;document.addEventListener("keydown",e=>{if(e.code==="Space"){e.preventDefault();jump()}});<\/script></main></body></html>`
  },
  {
    id: "bobber-bay",
    title: "Bobber Bay",
    creator: "wadgames",
    category: "chill",
    art: "🎣",
    icon: "🐟",
    colors: ["#351116", "#790b13"],
    rating: "5.0",
    plays: "New",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(#1a0c0e 0 44%,#17383d 44% 100%);font:16px system-ui;color:#fff0dc}.game{width:min(480px,92vw);text-align:center}.lake{position:relative;height:210px;margin:20px 0;border:2px solid #790b13;border-radius:20px;background:linear-gradient(#5b352f 0 18%,#317580 18% 100%);overflow:hidden}.wave{position:absolute;left:-15%;width:130%;height:26px;border-top:3px solid #a1e2dc77;border-radius:50%;animation:drift 4s linear infinite}.wave:nth-child(2){top:90px;animation-delay:-2s}.wave:nth-child(3){top:150px;animation-delay:-1s}.bobber{position:absolute;top:48%;left:50%;font-size:35px;transform:translateX(-50%);transition:top .2s}.bite{top:68%}.rod{position:absolute;top:4px;right:18%;font-size:48px;transform:rotate(-25deg)}@keyframes drift{to{transform:translateX(15%)}}button{padding:12px 22px;border:0;border-radius:10px;background:#e02b3a;color:#fff0dc;font-weight:700;font-size:15px;cursor:pointer}p{color:#e4c9bd}</style></head><body><main class="game"><h1>Bobber Bay</h1><p id="status" aria-live="polite">Cast your line and watch for a bite.</p><div class="lake"><span class="rod">🎣</span><span class="wave"></span><span class="wave"></span><span class="wave"></span><span class="bobber" id="bobber">🔴</span></div><button id="cast" type="button">Cast line</button><p id="score">Fish caught: 0</p></main><script>let score=0,biteTimer=0,ready=false,timeout=0;const status=document.querySelector("#status"),bobber=document.querySelector("#bobber"),button=document.querySelector("#cast");button.onclick=()=>{if(ready){score++;ready=false;clearTimeout(timeout);bobber.classList.remove("bite");status.textContent="Nice catch! Cast again.";document.querySelector("#score").textContent="Fish caught: "+score;button.textContent="Cast again";return}clearTimeout(timeout);ready=false;status.textContent="Line's in... wait for a bite.";button.textContent="Waiting...";biteTimer=900+Math.random()*1800;timeout=setTimeout(()=>{ready=true;bobber.classList.add("bite");status.textContent="BITE! Tap Reel it in now!";button.textContent="Reel it in!"},biteTimer);setTimeout(()=>{if(ready){ready=false;bobber.classList.remove("bite");status.textContent="The fish got away! Cast again.";button.textContent="Cast again"}},biteTimer+1400)};<\/script></main></body></html>`
  },
  {
    id: "meteor-dash",
    title: "Meteor Dash",
    creator: "wadgames",
    category: "arcade",
    art: "☄️",
    icon: "🚀",
    colors: ["#241224", "#e02b3a"],
    rating: "New",
    plays: "New",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;background:radial-gradient(circle at 50% 20%,#42151b,#0e0708);color:#fff0dc;font:16px system-ui}.game{width:min(900px,96vw);text-align:center}h1{margin:8px}p{color:#e4c9bd}canvas{display:block;width:100%;height:min(58dvh,480px);border:2px solid #790b13;border-radius:16px;background:linear-gradient(#120d20,#31121a)}.controls{display:flex;justify-content:center;gap:14px;margin:12px}button{min-width:76px;min-height:54px;border:1px solid #790b13;border-radius:12px;background:#e02b3a;color:#fff0dc;font-weight:800;font-size:20px;touch-action:none}</style></head><body><main class="game"><h1>Meteor Dash</h1><p id="score">Dodge meteors · Score 0</p><canvas id="field" aria-label="Dodge the falling meteors"></canvas><div class="controls"><button id="left" aria-label="Move left">←</button><button id="right" aria-label="Move right">→</button></div><p id="message" aria-live="polite">Use arrows or the buttons. Keep moving!</p></main><script>const c=document.querySelector("#field"),x=c.getContext("2d"),score=document.querySelector("#score"),message=document.querySelector("#message");let w=0,h=0,player=.5,rocks=[],points=0,alive=true,last=0,held=0;function size(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=r.width*d;c.height=r.height*d;x.setTransform(d,0,0,d,0,0);w=r.width;h=r.height}new ResizeObserver(size).observe(c);function move(v){held=v}for(const [id,v] of [["left",-1],["right",1]]){const b=document.querySelector("#"+id);b.onpointerdown=e=>{e.preventDefault();move(v);b.setPointerCapture(e.pointerId)};b.onpointerup=b.onpointercancel=()=>{if(held===v)move(0)}}addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="a")held=-1;if(e.key==="ArrowRight"||e.key==="d")held=1});addEventListener("keyup",e=>{if(["ArrowLeft","ArrowRight","a","d"].includes(e.key))held=0});function frame(t){requestAnimationFrame(frame);const dt=Math.min((t-last)/1000,.04)||0;last=t;x.clearRect(0,0,w,h);for(let i=0;i<36;i++){x.fillStyle="#fff0dc55";x.fillRect((i*97)%w,(i*53+t*.018)%h,2,2)}if(alive){player=Math.max(.07,Math.min(.93,player+held*dt*.8));if(Math.random()<dt*(.8+points/20))rocks.push({x:Math.random()*w,y:-20,r:10+Math.random()*13,v:150+points*2});points+=dt*2;score.textContent="Dodge meteors · Score "+Math.floor(points);for(const r of rocks){r.y+=r.v*dt;x.fillStyle="#ff8565";x.beginPath();x.arc(r.x,r.y,r.r,0,7);x.fill();x.fillStyle="#ffd2a0";x.beginPath();x.arc(r.x-r.r*.2,r.y-r.r*.2,r.r*.42,0,7);x.fill();if(Math.hypot(r.x-player*w,r.y-(h-28))<r.r+14)alive=false}rocks=rocks.filter(r=>r.y<h+25)}x.fillStyle="#e02b3a";x.beginPath();x.moveTo(player*w,h-48);x.lineTo(player*w-17,h-12);x.lineTo(player*w+17,h-12);x.fill();if(!alive)message.textContent="Meteor hit! Refresh to launch another run.";requestAnimationFrame(()=>{})}requestAnimationFrame(frame);<\/script></main></body></html>`
  },
  {
    id: "river-rescue",
    title: "River Rescue",
    creator: "wadgames",
    category: "adventure",
    art: "🛶",
    icon: "🐟",
    colors: ["#143842", "#e02b3a"],
    rating: "New",
    plays: "New",
    html: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;background:linear-gradient(#0e0708,#16343b);color:#fff0dc;font:16px system-ui}.game{width:min(900px,96vw);text-align:center}h1{margin:8px}p{color:#e4c9bd}canvas{display:block;width:100%;height:min(58dvh,480px);border:2px solid #790b13;border-radius:16px;background:linear-gradient(90deg,#17616d,#328393,#17616d)}.controls{display:flex;justify-content:center;gap:14px;margin:12px}button{min-width:76px;min-height:54px;border:1px solid #790b13;border-radius:12px;background:#e02b3a;color:#fff0dc;font-weight:800;font-size:20px;touch-action:none}</style></head><body><main class="game"><h1>River Rescue</h1><p id="score">Collect fish, dodge logs · 0 rescued</p><canvas id="river" aria-label="Steer your boat to rescue fish"></canvas><div class="controls"><button id="left" aria-label="Steer left">←</button><button id="right" aria-label="Steer right">→</button></div><p id="message" aria-live="polite">Steer with arrows or buttons. Avoid the logs!</p></main><script>const c=document.querySelector("#river"),g=c.getContext("2d"),score=document.querySelector("#score"),message=document.querySelector("#message");let w=0,h=0,lane=1,items=[],caught=0,alive=true,last=0,held=0;function size(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=r.width*d;c.height=r.height*d;g.setTransform(d,0,0,d,0,0);w=r.width;h=r.height}new ResizeObserver(size).observe(c);function steer(v){held=v}for(const [id,v] of [["left",-1],["right",1]]){const b=document.querySelector("#"+id);b.onpointerdown=e=>{e.preventDefault();steer(v);b.setPointerCapture(e.pointerId)};b.onpointerup=b.onpointercancel=()=>{if(held===v)steer(0)}}addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="a")held=-1;if(e.key==="ArrowRight"||e.key==="d")held=1});addEventListener("keyup",e=>{if(["ArrowLeft","ArrowRight","a","d"].includes(e.key))held=0});function frame(t){requestAnimationFrame(frame);const dt=Math.min((t-last)/1000,.04)||0;last=t;g.clearRect(0,0,w,h);g.strokeStyle="#b9f1e944";g.lineWidth=3;for(let i=1;i<4;i++){g.beginPath();g.moveTo(w*i/4,0);g.lineTo(w*i/4,h);g.stroke()}if(alive){lane=Math.max(0,Math.min(3,lane+held*dt*2.7));if(Math.random()<dt*1.1)items.push({lane:Math.floor(Math.random()*4),y:-25,fish:Math.random()<.66});for(const o of items){o.y+=150*dt;g.font="30px system-ui";g.textAlign="center";g.fillText(o.fish?"🐟":"🪵",w*(o.lane+.5)/4,o.y);if(o.y>h-68&&o.y<h-20&&Math.round(lane)===o.lane){if(o.fish){caught++;score.textContent="Collect fish, dodge logs · "+caught+" rescued";o.y=h+50}else alive=false}}items=items.filter(o=>o.y<h+40)}g.font="40px system-ui";g.textAlign="center";g.fillText("🛶",w*(lane+.5)/4,h-18);if(!alive)message.textContent="The boat hit a log! Refresh to set off again."}requestAnimationFrame(frame);<\/script></main></body></html>`
  }
];

const WORLD_SIZE = 144;
const MAX_WORLD_ITEMS = 5000;
const MAX_WORLD_FILE_BYTES = 45 * 1024 * 1024;
const BEACH_WIDTH = 1.65;
const FEATURED_GAME_IDS = ["gem-rush", "rocky-run", "bobber-bay", "meteor-dash", "river-rescue"];
const featuredGames = FEATURED_GAME_IDS.map((id) => starterGames.find((game) => game.id === id)).filter(Boolean);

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
let realtimeClient = null;
let realtimeChannel = null;
let multiplayerRoom = "";
let multiplayerPeers = new Map();
let multiplayerLastSent = 0;
const localRealtimeId = globalThis.crypto?.randomUUID?.() || `player-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
let playHistory = [];
let cloudConfig = {};
let cloudSession = null;
let playerProfile = null;
let studioPublishedId = null;
let currentCategory = "all";
let toastTimer;
let featuredGameIndex = 0;
let featuredGameTimer = 0;
let actionFeedbackTimer = 0;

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
  enterFullscreen(playDialog);
}

function renderGames() {
  const query = search.value.trim().toLowerCase();
  const allGames = [...builtGames, ...communityGames, ...uploadedGames, ...featuredGames].filter((game) =>
    `${game.title} ${game.creator}`.toLowerCase().includes(query)
  );

  grid.innerHTML = allGames.map((game) => {
    const isUploaded = game.source === "upload";
    const isBuilt = game.source === "studio" || game.source === "community";
    return `<article class="game-card">
      <button class="game-card-button" type="button" data-game-id="${escapeHtml(game.id)}" aria-label="Play ${escapeHtml(game.title)}">
        <span class="cover" style="background:linear-gradient(140deg,${game.colors[0]},${game.colors[1]})">
          <span class="cover-badge">${game.source === "community" ? "COMMUNITY" : isUploaded || isBuilt ? "YOUR GAME" : "FEATURED"}</span>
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

function renderFeaturedGame() {
  const game = featuredGames[featuredGameIndex];
  if (!game) return;
  document.querySelector("#featured-game-description").textContent = `${game.title} · ${game.creator === "wadgames" ? "Made for WadGames" : `A favorite from ${game.creator}`}`;
  document.querySelector("#hero-play").innerHTML = `<span aria-hidden="true">▶</span> Play ${escapeHtml(game.title)}`;
  document.querySelector("#hero-sticker").innerHTML = escapeHtml(game.title).replace(/\s+/g, "<br>").toUpperCase();
  document.querySelectorAll("#hero-pagination span").forEach((dot, index) => {
    dot.classList.toggle("active", index === featuredGameIndex);
  });
}

function rotateFeaturedGame() {
  const hero = document.querySelector(".hero");
  hero.classList.add("feature-changing");
  window.setTimeout(() => {
    featuredGameIndex = (featuredGameIndex + 1) % featuredGames.length;
    renderFeaturedGame();
    hero.classList.remove("feature-changing");
  }, 180);
}

function showActionFeedback(message) {
  const feedback = document.querySelector("#action-feedback");
  feedback.textContent = message;
  feedback.classList.add("visible");
  clearTimeout(actionFeedbackTimer);
  actionFeedbackTimer = window.setTimeout(() => feedback.classList.remove("visible"), 1400);
}

function enterFullscreen(element) {
  const fullscreenTarget = document.documentElement;
  if (!element || !fullscreenTarget.requestFullscreen) {
    showToast("Fullscreen is unavailable in this browser; the game is still expanded to fill the page.");
    return;
  }
  fullscreenTarget.requestFullscreen().then(() => {
    if (screen.orientation?.lock) {
      screen.orientation.lock("landscape").catch(() => {
        showToast("Rotate your device to landscape for the best view.");
      });
    }
  }).catch(() => showToast("Fullscreen was blocked. Use the settings button to try again."));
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
  note.textContent = "Five hand-picked games rotate through the banner every three seconds.";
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
    studioCustomItems = normalizeCustomItems(playerProfile.avatar.custom_items);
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
    avatar: { skin: "#f2c5a5", shirt: "#a77cf4", pants: "#42536b", accessory: "none", custom_items: [] },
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
      avatar: {
        ...playerProfile.avatar,
        custom_items: normalizeCustomItems(playerProfile.avatar.custom_items)
      },
      play_history: playHistory.slice(-60)
    })
  });
}

function updateMultiplayerStatus(message) {
  document.querySelector("#multiplayer-status").textContent = message;
}

function currentWorldKey() {
  const project = normalizeProject(studioProject);
  const value = JSON.stringify(project);
  let hash = 2166136261;
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `world-${(hash >>> 0).toString(36)}`;
}

function playerRealtimeState() {
  const animation = performance.now() < studioHitUntil
    ? `hit-${studioActionKind || studioEquipped}`
    : studioPlayer.y > .05 ? "jump"
      : terrainAt(studioPlayer.x, studioPlayer.z) === "water" ? "swim"
        : studioInput.size ? (studioRunToggle || studioInput.has("shift") ? "run" : "walk") : "idle";
  return {
    id: localRealtimeId,
    worldKey: currentWorldKey(),
    username: playerProfile?.username || cloudSession?.user?.user_metadata?.username || "Player",
    x: studioPlayer.x,
    z: studioPlayer.z,
    y: studioPlayer.y || 0,
    facing: studioPlayer.facing || 0,
    animation,
    animationUntil: studioHitUntil > performance.now()
      ? Date.now() + studioHitUntil - performance.now()
      : 0,
    equipped: studioEquipped,
    avatar: {
      skin: studioProject.player.skin,
      shirt: studioProject.player.color,
      pants: studioProject.player.pants,
      accessory: studioProject.player.accessory
    },
    updatedAt: Date.now()
  };
}

async function broadcastPlayerState() {
  if (!realtimeChannel) return;
  const payload = playerRealtimeState();
  await realtimeChannel.send({ type: "broadcast", event: "player-state", payload });
}

function removeRemotePlayer(id) {
  const peer = multiplayerPeers.get(id);
  if (!peer) return;
  if (peer.rig) {
    threeScene?.remove(peer.rig);
    peer.rig.traverse((object) => {
      object.geometry?.dispose();
      if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
      else object.material?.dispose();
    });
  }
  multiplayerPeers.delete(id);
}

function updateRemotePresence() {
  if (!realtimeChannel) return;
  const present = new Set();
  for (const [presenceKey, entries] of Object.entries(realtimeChannel.presenceState())) {
    for (const entry of entries) {
      const state = entry.player || entry;
      const id = state.id || presenceKey;
      if (!id || id === localRealtimeId || state.worldKey !== currentWorldKey()) continue;
      present.add(id);
      if (!multiplayerPeers.has(id)) {
        multiplayerPeers.set(id, { ...state, targetX: state.x, targetZ: state.z, rig: null, animationUntil: 0 });
      } else {
        const peer = multiplayerPeers.get(id);
        peer.username = state.username || peer.username;
        peer.avatar = state.avatar || peer.avatar;
      }
    }
  }
  for (const id of multiplayerPeers.keys()) {
    if (!present.has(id)) removeRemotePlayer(id);
  }
}

function handleRemotePlayerState(state) {
  if (!state || typeof state.id !== "string" || state.id === localRealtimeId ||
      state.worldKey !== currentWorldKey() ||
      !Number.isFinite(state.x) || !Number.isFinite(state.z) ||
      state.x < 0 || state.x > WORLD_SIZE || state.z < 0 || state.z > WORLD_SIZE) return;
  let peer = multiplayerPeers.get(state.id);
  if (!peer) {
    peer = { rig: null, animationUntil: 0 };
    multiplayerPeers.set(state.id, peer);
  }
  const avatar = state.avatar && typeof state.avatar === "object" ? state.avatar : {};
  const validColor = (value, fallback) => typeof value === "string" && /^#[\da-f]{6}$/i.test(value) ? value : fallback;
  Object.assign(peer, {
    username: typeof state.username === "string" ? state.username.slice(0, 24) : "Player",
    avatar: {
      skin: validColor(avatar.skin, "#f2c5a5"),
      shirt: validColor(avatar.shirt, "#a77cf4"),
      pants: validColor(avatar.pants, "#42536b"),
      accessory: ["none", "cap", "star", "headphones"].includes(avatar.accessory) ? avatar.accessory : "none"
    },
    targetX: state.x,
    targetZ: state.z,
    y: Number.isFinite(state.y) ? Math.max(0, Math.min(state.y, 3)) : 0,
    facing: Number.isFinite(state.facing) ? state.facing : 0,
    animation: ["idle", "walk", "run", "jump", "swim", "hit-sword", "hit-hammer", "hit-pickaxe", "hit-shield", "hit-fishing-rod"].includes(state.animation)
      ? state.animation : "idle",
    equipped: studioEquipment.includes(state.equipped) ? state.equipped : "sword",
    animationUntil: Number.isFinite(state.animationUntil)
      ? performance.now() + Math.max(0, state.animationUntil - Date.now())
      : 0
  });
  if (!peer.rig && threeScene) {
    peer.rig = createThreeCharacter({
      skin: peer.avatar.skin,
      shirt: peer.avatar.shirt,
      color: peer.avatar.shirt,
      pants: peer.avatar.pants,
      accessory: peer.avatar.accessory
    }, peer.targetX, peer.targetZ, true);
    threeScene.add(peer.rig);
  }
}

async function leaveMultiplayerRoom() {
  const channel = realtimeChannel;
  realtimeChannel = null;
  multiplayerRoom = "";
  multiplayerPeers.forEach((peer, id) => removeRemotePlayer(id));
  document.querySelector("#multiplayer-leave").hidden = true;
  document.querySelector("#multiplayer-join").hidden = false;
  document.querySelector("#multiplayer-create").hidden = false;
  if (channel) {
    await channel.unsubscribe();
  }
  updateMultiplayerStatus("Not in a multiplayer room.");
}

async function joinMultiplayerRoom(roomCode) {
  const room = String(roomCode || "").trim().toUpperCase();
  if (!/^[A-Z0-9]{4,10}$/.test(room)) {
    updateMultiplayerStatus("Room codes must be 4–10 letters or numbers.");
    return;
  }
  if (!cloudSession?.access_token || !playerProfile) {
    updateMultiplayerStatus("Sign in to join a multiplayer room.");
    document.querySelector("#account-dialog").showModal();
    return;
  }
  if (!isValidCloudConfig(cloudConfig)) {
    updateMultiplayerStatus("Connect your Supabase project before joining a room.");
    document.querySelector("#account-dialog").showModal();
    return;
  }
  if (!window.supabase?.createClient) {
    updateMultiplayerStatus("Supabase Realtime could not load. Check the CDN connection.");
    showToast("Supabase Realtime could not load. Check your connection.");
    return;
  }
  try {
    await leaveMultiplayerRoom();
    updateMultiplayerStatus(`Connecting to ${room}…`);
    if (!realtimeClient) {
      realtimeClient = window.supabase.createClient(cloudConfig.url, cloudConfig.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        realtime: { params: { eventsPerSecond: 20 } }
      });
    }
    realtimeClient.realtime.setAuth(cloudSession.access_token);
    const channel = realtimeClient.channel(`wadgames-room-${room}`, {
      config: {
        broadcast: { self: false },
        presence: { key: localRealtimeId }
      }
    });
    realtimeChannel = channel;
    channel
      .on("presence", { event: "sync" }, updateRemotePresence)
      .on("presence", { event: "join" }, updateRemotePresence)
      .on("presence", { event: "leave" }, updateRemotePresence)
      .on("broadcast", { event: "player-state" }, ({ payload }) => handleRemotePlayerState(payload))
      .on("broadcast", { event: "player-action" }, ({ payload }) => {
        if (!payload || payload.id === localRealtimeId || payload.worldKey !== currentWorldKey()) return;
        const peer = multiplayerPeers.get(payload.id);
        if (peer && typeof payload.animation === "string") {
          peer.animation = payload.animation;
          peer.animationUntil = performance.now() + 700;
          peer.equipped = studioEquipment.includes(payload.equipped) ? payload.equipped : peer.equipped;
        }
      })
      .subscribe(async (status, error) => {
        try {
          if (status === "SUBSCRIBED" && realtimeChannel === channel) {
            multiplayerRoom = room;
            document.querySelector("#multiplayer-room").value = room;
            document.querySelector("#multiplayer-leave").hidden = false;
            document.querySelector("#multiplayer-join").hidden = true;
            document.querySelector("#multiplayer-create").hidden = true;
            await channel.track({ player: playerRealtimeState() });
            updateMultiplayerStatus(`Connected: ${room}. Share this code with friends.`);
            await broadcastPlayerState();
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
            if (realtimeChannel === channel) {
              realtimeChannel = null;
              multiplayerRoom = "";
              multiplayerPeers.forEach((peer, id) => removeRemotePlayer(id));
              document.querySelector("#multiplayer-leave").hidden = true;
              document.querySelector("#multiplayer-join").hidden = false;
              document.querySelector("#multiplayer-create").hidden = false;
              updateMultiplayerStatus(error?.message || `Realtime connection ${status.toLowerCase()}.`);
            }
          }
        } catch (callbackError) {
          if (realtimeChannel === channel) {
            realtimeChannel = null;
            multiplayerRoom = "";
            multiplayerPeers.forEach((peer, id) => removeRemotePlayer(id));
            document.querySelector("#multiplayer-leave").hidden = true;
            document.querySelector("#multiplayer-join").hidden = false;
            document.querySelector("#multiplayer-create").hidden = false;
          }
          updateMultiplayerStatus(`Multiplayer connection failed: ${callbackError.message}`);
          showToast(`Multiplayer connection failed: ${callbackError.message}`);
        }
      });
  } catch (error) {
    realtimeChannel = null;
    document.querySelector("#multiplayer-leave").hidden = true;
    document.querySelector("#multiplayer-join").hidden = false;
    document.querySelector("#multiplayer-create").hidden = false;
    updateMultiplayerStatus(`Could not join room: ${error.message}`);
    showToast(`Could not join multiplayer room: ${error.message}`);
  }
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
  if (!file.name.toLowerCase().endsWith(".playroom") || file.size > MAX_WORLD_FILE_BYTES) {
    document.querySelector("#upload-error").textContent = "Choose a .playroom world file under 45 MiB. HTML game uploads are not supported.";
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
playDialog.addEventListener("close", () => {
  frame.srcdoc = "";
  if (!studioDialog.open && document.fullscreenElement) {
    document.exitFullscreen().catch(() => showToast("Could not exit fullscreen."));
  }
});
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
const playCanvas = document.querySelector("#play-canvas");
const studioName = document.querySelector("#project-name");
const studioPanel = document.querySelector(".studio-panel");
const studioStage = document.querySelector(".studio-stage");
const studioModes = {
  edit: {
    label: "BUILD MODE",
    help: "Build across your 144 × 144 world. Choose an item, then click a tile.",
    button: "▶ Play"
  },
  play: {
    label: "PLAY MODE",
    help: "Explore the bigger world, collect gems, swim, and fish by the shore.",
    button: "✎ Build"
  }
};
const studioToolInfo = {
  character: { label: "Buddy", icon: "🧑🏻" },
  tree: { label: "Tree", icon: "🌳" },
  crystal: { label: "Gem", icon: "💎" },
  platform: { label: "Platform", icon: "🪵" },
  rock: { label: "Rock", icon: "🪨" },
  sword: { label: "Sword", icon: "🗡️" },
  pickaxe: { label: "Pickaxe", icon: "⛏️" },
  shield: { label: "Shield", icon: "🛡️" },
  hammer: { label: "Hammer", icon: "🔨" },
  "fishing-rod": { label: "Fishing rod", icon: "🎣" },
  custom: { label: "Custom item", icon: "✦" }
};
let studioProject = null;
let studioGameId = null;
let studioTool = "character";
let studioMode = "edit";
let studioOpen = false;
let studioFrame = 0;
let studioPlayer = { x: 2, z: 2 };
let studioCollected = new Set();
let studioTileSize = 24;
let studioGroundY = 90;
let threeRenderer = null;
let threeScene = null;
let threeCamera = null;
let threePlayerRig = null;
let threeWorldItems = [];
let threeWaterRipples = [];
let threeLastFrame = 0;
let studioInput = new Set();
let studioRunToggle = false;
let studioJumpVelocity = 0;
let studioLandingUntil = 0;
let studioHitUntil = 0;
let studioActionKind = "";
let studioFishTimer = 0;
let studioEquipped = "sword";
let studioOrbitYaw = 0;
let studioOrbitPitch = 0.28;
let studioCameraSensitivity = .006;
let studioRenderFacing = 0;
let studioPointer = null;
let studioCustomItems = [];
let studioSelectedCustomItem = null;

const studioEquipment = ["sword", "hammer", "pickaxe", "shield", "fishing-rod"];
const studioKeyDirections = {
  arrowup: "up", w: "up",
  arrowdown: "down", s: "down",
  arrowleft: "left", a: "left",
  arrowright: "right", d: "right"
};

function makeThreeMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: .78, ...options });
}

function addThreeMesh(parent, geometry, material, position, castShadow = true) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function createThreeTool(type) {
  const tool = new THREE.Group();
  const wood = makeThreeMaterial("#936741");
  const metal = makeThreeMaterial(type === "sword" ? "#dce8f4" : "#8994a2", { metalness: .72, roughness: .3 });
  addThreeMesh(tool, new THREE.CylinderGeometry(.035, .045, .34, 8), wood, [0, -.16, 0]);
  if (type === "sword") {
    addThreeMesh(tool, new THREE.BoxGeometry(.045, .53, .09), metal, [0, -.58, 0]);
    addThreeMesh(tool, new THREE.BoxGeometry(.24, .055, .11), makeThreeMaterial("#e9c66c", { metalness: .45 }), [0, -.36, 0]);
  } else if (type === "hammer") {
    addThreeMesh(tool, new THREE.BoxGeometry(.36, .17, .2), metal, [0, -.4, 0]);
  } else if (type === "pickaxe") {
    addThreeMesh(tool, new THREE.BoxGeometry(.44, .1, .12), metal, [0, -.4, 0]);
    addThreeMesh(tool, new THREE.BoxGeometry(.1, .2, .14), metal, [-.16, -.43, 0]);
    addThreeMesh(tool, new THREE.BoxGeometry(.1, .2, .14), metal, [.16, -.43, 0]);
  } else if (type === "shield") {
    const shield = addThreeMesh(tool, new THREE.CylinderGeometry(.28, .22, .08, 6), metal, [0, -.47, 0]);
    shield.rotation.x = Math.PI / 2;
  } else {
    addThreeMesh(tool, new THREE.CylinderGeometry(.018, .035, .66, 6), wood, [0, -.36, 0]);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .43, 4), makeThreeMaterial("#fff0dc"));
    line.position.set(.1, -.69, 0);
    line.rotation.z = -.45;
    tool.add(line);
  }
  return tool;
}

function createThreeCharacter(avatar = {}, x = 0, z = 0, includeTools = false) {
  const root = new THREE.Group();
  const skin = makeThreeMaterial(avatar.skin || "#f2c5a5");
  const shirt = makeThreeMaterial(avatar.color || avatar.shirt || "#a77cf4");
  const pants = makeThreeMaterial(avatar.pants || "#42536b");
  const hair = makeThreeMaterial("#563e39");
  const white = makeThreeMaterial("#f4f1ff");
  const torso = addThreeMesh(root, new THREE.BoxGeometry(.58, .7, .34), shirt, [0, 1.08, 0]);
  torso.geometry.translate(0, 0, 0);
  const head = addThreeMesh(root, new THREE.SphereGeometry(.24, 16, 12), skin, [0, 1.66, 0]);
  addThreeMesh(root, new THREE.SphereGeometry(.245, 16, 10, 0, Math.PI * 2, 0, Math.PI * .48), hair, [0, 1.72, .015]);
  addThreeMesh(root, new THREE.SphereGeometry(.032, 8, 8), white, [-.085, 1.67, -.218], false);
  addThreeMesh(root, new THREE.SphereGeometry(.032, 8, 8), white, [.085, 1.67, -.218], false);
  addThreeMesh(root, new THREE.SphereGeometry(.014, 8, 8), makeThreeMaterial("#333148"), [-.085, 1.67, -.246], false);
  addThreeMesh(root, new THREE.SphereGeometry(.014, 8, 8), makeThreeMaterial("#333148"), [.085, 1.67, -.246], false);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-.17, .73, 0);
  root.add(leftLeg);
  addThreeMesh(leftLeg, new THREE.BoxGeometry(.19, .62, .2), pants, [0, -.29, 0]);
  addThreeMesh(leftLeg, new THREE.BoxGeometry(.22, .12, .32), white, [0, -.59, -.055]);
  const rightLeg = new THREE.Group();
  rightLeg.position.set(.17, .73, 0);
  root.add(rightLeg);
  addThreeMesh(rightLeg, new THREE.BoxGeometry(.19, .62, .2), pants, [0, -.29, 0]);
  addThreeMesh(rightLeg, new THREE.BoxGeometry(.22, .12, .32), white, [0, -.59, -.055]);

  const leftArm = new THREE.Group();
  leftArm.position.set(-.38, 1.36, 0);
  root.add(leftArm);
  addThreeMesh(leftArm, new THREE.BoxGeometry(.17, .56, .19), shirt, [0, -.25, 0]);
  addThreeMesh(leftArm, new THREE.SphereGeometry(.09, 10, 8), skin, [0, -.55, 0]);
  const rightArm = new THREE.Group();
  rightArm.position.set(.38, 1.36, 0);
  root.add(rightArm);
  addThreeMesh(rightArm, new THREE.BoxGeometry(.17, .56, .19), shirt, [0, -.25, 0]);
  addThreeMesh(rightArm, new THREE.SphereGeometry(.09, 10, 8), skin, [0, -.55, 0]);
  const tools = Object.fromEntries(studioEquipment.map((type) => {
    const tool = createThreeTool(type);
    tool.position.set(0, -.57, -.025);
    tool.visible = includeTools && type === studioEquipped;
    rightArm.add(tool);
    return [type, tool];
  }));
  if (avatar.accessory === "cap") {
    addThreeMesh(root, new THREE.SphereGeometry(.25, 16, 8, 0, Math.PI * 2, 0, Math.PI * .26),
      makeThreeMaterial("#ffd26e"), [0, 1.87, 0]);
    addThreeMesh(root, new THREE.BoxGeometry(.38, .045, .16), makeThreeMaterial("#ffd26e"), [0, 1.79, -.1]);
  } else if (avatar.accessory === "headphones") {
    const band = new THREE.Mesh(new THREE.TorusGeometry(.26, .035, 8, 20, Math.PI), makeThreeMaterial("#8ae4e0"));
    band.position.set(0, 1.72, 0);
    band.rotation.z = Math.PI;
    root.add(band);
    for (const side of [-1, 1]) addThreeMesh(root, new THREE.BoxGeometry(.07, .16, .12),
      makeThreeMaterial("#8ae4e0"), [side * .25, 1.63, 0]);
  } else if (avatar.accessory === "star") {
    for (const side of [-1, 1]) addThreeMesh(root, new THREE.OctahedronGeometry(.07),
      makeThreeMaterial("#fff1a7", { emissive: "#483c17" }), [side * .29, 1.75, -.02]);
  }
  root.position.set(x, 0, z);
  root.userData.animation = {
    leftArm, rightArm, leftLeg, rightLeg, torso, head, tools,
    gaitBlend: 0, runBlend: 0, bodyBob: 0, hitBlend: 0, jumpBlend: 0, hasTools: includeTools
  };
  return root;
}

function createThreeWorldItem(item) {
  const group = new THREE.Group();
  const trunk = makeThreeMaterial("#79573e");
  const leaf = makeThreeMaterial("#397f61");
  if (item.type === "tree") {
    addThreeMesh(group, new THREE.CylinderGeometry(.12, .17, 1.05, 8), trunk, [0, .52, 0]);
    addThreeMesh(group, new THREE.SphereGeometry(.58, 12, 10), leaf, [0, 1.28, 0]);
    addThreeMesh(group, new THREE.SphereGeometry(.34, 10, 8), makeThreeMaterial("#80c584"), [-.25, 1.43, -.12]);
  } else if (item.type === "crystal") {
    const gem = addThreeMesh(group, new THREE.OctahedronGeometry(.36, 0),
      makeThreeMaterial("#69e4e6", { metalness: .22, roughness: .22, emissive: "#124c5a" }), [0, .42, 0]);
    group.userData.bob = gem;
  } else if (item.type === "platform") {
    addThreeMesh(group, new THREE.BoxGeometry(.92, .3, .92), makeThreeMaterial("#d29a5b"), [0, .15, 0]);
  } else if (item.type === "rock") {
    const rock = addThreeMesh(group, new THREE.DodecahedronGeometry(.43, 0), makeThreeMaterial("#788697"), [0, .32, 0]);
    rock.scale.set(1.15, .78, .92);
  } else if (item.type === "character") {
    group.add(createThreeCharacter({ color: item.color || "#f28ca9" }));
  } else if (["sword", "pickaxe", "shield", "hammer", "fishing-rod", "custom"].includes(item.type)) {
    const shape = item.type === "custom" ? item.shape : item.type;
    const metal = makeThreeMaterial(item.color || (item.type === "custom" ? "#e02b3a" : "#c2ccd8"), { metalness: .48, roughness: .35 });
    const wood = makeThreeMaterial("#936741");
    if (shape === "orb") {
      addThreeMesh(group, new THREE.SphereGeometry(.35, 14, 12), metal, [0, .55, 0]);
    } else {
      addThreeMesh(group, new THREE.CylinderGeometry(.045, .05, .72, 8), wood, [0, .38, 0]);
      if (shape === "sword") addThreeMesh(group, new THREE.BoxGeometry(.08, .68, .14), metal, [0, .95, 0]);
      else if (shape === "hammer") addThreeMesh(group, new THREE.BoxGeometry(.42, .18, .2), metal, [0, .75, 0]);
      else if (shape === "pickaxe") {
        addThreeMesh(group, new THREE.BoxGeometry(.5, .12, .14), metal, [0, .8, 0]);
        addThreeMesh(group, new THREE.ConeGeometry(.08, .23, 6), metal, [-.23, .79, 0]);
        addThreeMesh(group, new THREE.ConeGeometry(.08, .23, 6), metal, [.23, .79, 0]);
      } else {
        const plate = addThreeMesh(group, new THREE.CylinderGeometry(.34, .27, .14, 6), metal, [0, .67, 0]);
        plate.rotation.x = Math.PI / 2;
      }
    }
  }
  group.position.set(item.x + .5, 0, item.z + .5);
  group.userData.worldItem = item;
  return group;
}

function disposeThreeScene() {
  if (!threeScene) return;
  threeScene.traverse((object) => {
    if (object.geometry) object.geometry.dispose();
    if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
    else object.material?.dispose();
  });
}

function buildThreeWorld() {
  if (!window.THREE) throw new Error("Three.js could not load from its CDN. Check your connection and reload the game.");
  if (!threeRenderer) {
    threeRenderer = new THREE.WebGLRenderer({ canvas: playCanvas, antialias: true, alpha: false });
    threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    threeRenderer.shadowMap.enabled = true;
    threeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    threeRenderer.outputColorSpace = THREE.SRGBColorSpace;
    threeRenderer.setClearColor("#a8d7e8");
  }
  const width = Math.max(1, playCanvas.clientWidth);
  const height = Math.max(1, playCanvas.clientHeight);
  threeRenderer.setSize(width, height, false);
  disposeThreeScene();
  threeScene = new THREE.Scene();
  threeScene.background = new THREE.Color("#a8d7e8");
  threeScene.fog = new THREE.Fog("#c8e5de", WORLD_SIZE * .8, WORLD_SIZE * 2.8);
  threeCamera = new THREE.PerspectiveCamera(54, width / height, .1, WORLD_SIZE * 6);

  threeScene.add(new THREE.HemisphereLight("#eaf8ff", "#647957", 2.1));
  const sun = new THREE.DirectionalLight("#fff1d0", 2.7);
  sun.position.set(-5, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  threeScene.add(sun);

  addThreeTerrain(threeScene);
  const horizon = new THREE.Mesh(new THREE.PlaneGeometry(WORLD_SIZE * 2, WORLD_SIZE * 2),
    makeThreeMaterial("#b2d49a", { side: THREE.DoubleSide }));
  horizon.rotation.x = -Math.PI / 2;
  horizon.position.set(WORLD_SIZE / 2, -.09, WORLD_SIZE / 2);
  threeScene.add(horizon);

  threeWorldItems = studioProject.objects.map((item) => {
    const object = createThreeWorldItem(item);
    threeScene.add(object);
    return object;
  });
  threePlayerRig = createThreeCharacter(studioProject.player, studioPlayer.x, studioPlayer.z, true);
  threeScene.add(threePlayerRig);
  studioOrbitYaw = 0;
  studioOrbitPitch = .28;
  threeLastFrame = 0;
  resizeThreeWorld();
}

function refreshThreePlayerAvatar() {
  if (studioMode !== "play" || !threeScene || !threePlayerRig) return;
  const previous = threePlayerRig;
  threePlayerRig = createThreeCharacter(studioProject.player, studioPlayer.x, studioPlayer.z, true);
  threePlayerRig.position.y = studioPlayer.y || 0;
  threePlayerRig.rotation.y = studioPlayer.facing || 0;
  threeScene.remove(previous);
  previous.traverse((object) => {
    if (object.geometry) object.geometry.dispose();
    if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
    else object.material?.dispose();
  });
  threeScene.add(threePlayerRig);
}

function resizeThreeWorld() {
  if (!threeRenderer || !threeCamera || !playCanvas.clientWidth || !playCanvas.clientHeight) return;
  const width = playCanvas.clientWidth;
  const height = playCanvas.clientHeight;
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  threeRenderer.setSize(width, height, false);
  threeCamera.aspect = width / height;
  threeCamera.updateProjectionMatrix();
}

function setEquippedItem(type) {
  if (!studioEquipment.includes(type)) return;
  studioEquipped = type;
  if (threePlayerRig?.userData.animation) {
    for (const [name, tool] of Object.entries(threePlayerRig.userData.animation.tools)) tool.visible = name === type;
  }
  document.querySelector("#equipped-label").textContent = `Equipped: ${type[0].toUpperCase()}${type.slice(1)}`;
}

function triggerStudioHit() {
  if (studioMode !== "play") return;
  const fishing = studioEquipped === "fishing-rod";
  if (fishing && waterDistance(studioPlayer.x, studioPlayer.z) > 2.8) {
    showToast("Move close to the lake or river to fish.");
    return;
  }
  if (fishing) {
    studioActionKind = "fishing-rod";
    studioHitUntil = performance.now() + 850;
    showActionFeedback("Line cast!");
    clearTimeout(studioFishTimer);
    studioFishTimer = window.setTimeout(() => {
      if (studioMode === "play" && Math.random() < .78) {
        showActionFeedback("Fish caught! +1 🐟");
        showToast("You caught a fish! 🐟");
      } else if (studioMode === "play") {
        showActionFeedback("No bite — try again");
        showToast("No bite this time. Try casting again.");
      }
    }, 1400);
  } else {
    studioActionKind = studioEquipped;
    studioHitUntil = performance.now() + 520;
    showActionFeedback(({ sword: "Sword swing!", hammer: "Hammer smash!", pickaxe: "Pickaxe strike!", shield: "Shield up!" })[studioEquipped] || `${studioEquipped.replace("-", " ")}!`);
  }
  if (realtimeChannel) {
    const animation = `hit-${studioActionKind}`;
    realtimeChannel.send({
      type: "broadcast",
      event: "player-action",
      payload: { id: localRealtimeId, worldKey: currentWorldKey(), animation, equipped: studioEquipped }
    }).catch((error) => updateMultiplayerStatus(`Could not sync action: ${error.message}`));
  }
}

function jumpStudioPlayer() {
  if (studioMode === "play" && studioPlayer.y <= .001) {
    studioJumpVelocity = 5.1;
    showActionFeedback("Jump!");
  }
}

function animateThreeCharacter(rig, state, time, hitType = "sword", actionUntil = studioHitUntil) {
  const animation = rig.userData.animation;
  if (!animation) return;
  const { leftArm, rightArm, leftLeg, rightLeg, torso, head, tools } = animation;
  const swimming = state === "swim";
  const moving = state === "walk" || state === "run" || swimming;
  animation.runBlend = THREE.MathUtils.damp(animation.runBlend, state === "run" ? 1 : 0, 9, .016);
  const speed = .62 + animation.runBlend * .38;
  const gait = Math.sin(time * (.011 + animation.runBlend * .007));
  const gaitBlend = moving ? 1 : 0;
  animation.gaitBlend = THREE.MathUtils.damp(animation.gaitBlend, gaitBlend, 11, .016);
  animation.jumpBlend = THREE.MathUtils.damp(animation.jumpBlend, state === "jump" ? 1 : 0, 13, .016);
  const hitActive = state.startsWith("hit-");
  animation.hitBlend = THREE.MathUtils.damp(animation.hitBlend, hitActive ? 1 : 0, 16, .016);
  const hitProgress = hitActive ? Math.max(0, Math.min(1, (actionUntil - time) / 520)) : 0;
  const swing = Math.sin((1 - hitProgress) * Math.PI);
  const walkAngle = gait * .72 * animation.gaitBlend * speed;
  leftLeg.rotation.x = walkAngle;
  rightLeg.rotation.x = -walkAngle;
  leftArm.rotation.x = -walkAngle * .65;
  rightArm.rotation.x = walkAngle * .45;
  rightArm.rotation.z = 0;
  if (hitActive || animation.hitBlend > .02) {
    if (hitType === "sword") {
      rightArm.rotation.x += -.65 - swing * .9 * animation.hitBlend;
      rightArm.rotation.z += -.15 - swing * .8 * animation.hitBlend;
    } else if (hitType === "hammer") {
      rightArm.rotation.x += -.2 - swing * 1.75 * animation.hitBlend;
      rightArm.rotation.z += .14 * animation.hitBlend;
    } else if (hitType === "fishing-rod") {
      rightArm.rotation.x += -.9 - swing * .35 * animation.hitBlend;
      rightArm.rotation.z += -.2 - swing * .45 * animation.hitBlend;
    } else {
      rightArm.rotation.x += -.45 - swing * 1.3 * animation.hitBlend;
      rightArm.rotation.z += -.25 - swing * .38 * animation.hitBlend;
    }
    if (swimming) {
      leftArm.rotation.x = -.35 + gait * .48;
      rightArm.rotation.x = -.35 - gait * .48;
      leftLeg.rotation.x = gait * .32;
      rightLeg.rotation.x = -gait * .32;
      torso.rotation.x = -.12;
    } else {
      torso.rotation.x = 0;
    }
  }
  const jump = animation.jumpBlend;
  const bob = moving ? Math.abs(gait) * .08 * animation.gaitBlend : Math.sin(time * .002) * .018;
  torso.position.y = 1.08 + bob + jump * .04;
  leftLeg.rotation.x -= jump * .25;
  rightLeg.rotation.x -= jump * .25;
  leftArm.rotation.x -= jump * .35;
  rightArm.rotation.x -= jump * .35;
  head.position.y = 1.66 + bob * .45;
  if (animation.hasTools) {
    for (const [name, tool] of Object.entries(tools)) tool.visible = name === hitType;
  }
}

function updateThreeWorld(time) {
  if (!threeRenderer || !threeScene || !threeCamera || studioMode !== "play") return;
  const delta = threeLastFrame ? Math.min((time - threeLastFrame) / 1000, .05) : 1 / 60;
  threeLastFrame = time;
  const inputX = Number(studioInput.has("right")) - Number(studioInput.has("left"));
  const inputZ = Number(studioInput.has("down")) - Number(studioInput.has("up"));
  const length = Math.hypot(inputX, inputZ) || 1;
  const horizontal = inputX / length;
  const forward = -inputZ / length;
  const viewYaw = studioOrbitYaw;
  const moveX = horizontal * Math.cos(viewYaw) - forward * Math.sin(viewYaw);
  const moveZ = -horizontal * Math.sin(viewYaw) - forward * Math.cos(viewYaw);
  const moving = inputX !== 0 || inputZ !== 0;
  const running = studioRunToggle || studioInput.has("shift");
  const swimmingNow = terrainAt(studioPlayer.x, studioPlayer.z) === "water";
  const speed = (running ? 4.2 : 2.35) * (swimmingNow ? .72 : 1);
  if (moving) {
    studioPlayer.facing = Math.atan2(-moveX, -moveZ);
    const nextX = THREE.MathUtils.clamp(studioPlayer.x + moveX * speed * delta, .28, WORLD_SIZE - .28);
    const nextZ = THREE.MathUtils.clamp(studioPlayer.z + moveZ * speed * delta, .28, WORLD_SIZE - .28);
    const blockedAt = (x, z) => studioProject.objects.some((item) =>
      (item.type === "tree" || item.type === "rock") &&
      Math.hypot(x - item.x - .5, z - item.z - .5) < .48
    );
    if (!blockedAt(nextX, studioPlayer.z)) studioPlayer.x = nextX;
    if (!blockedAt(studioPlayer.x, nextZ)) studioPlayer.z = nextZ;
  }
  const wasAirborne = studioPlayer.y > 0;
  studioPlayer.y = Math.max(0, (studioPlayer.y || 0) + studioJumpVelocity * delta);
  studioJumpVelocity -= 14 * delta;
  if (studioPlayer.y === 0 && studioJumpVelocity < 0) {
    if (wasAirborne) studioLandingUntil = time + 180;
    studioJumpVelocity = 0;
  }
  if (threePlayerRig) {
    const swimming = terrainAt(studioPlayer.x, studioPlayer.z) === "water";
    const waterBob = swimming && studioPlayer.y <= .001 ? .07 + Math.sin(time * .006) * .045 : 0;
    threePlayerRig.position.set(studioPlayer.x, studioPlayer.y + waterBob, studioPlayer.z);
    if (moving) {
      const difference = THREE.MathUtils.euclideanModulo(studioPlayer.facing - threePlayerRig.rotation.y + Math.PI, Math.PI * 2) - Math.PI;
      threePlayerRig.rotation.y += difference * (1 - Math.exp(-14 * delta));
      studioRenderFacing = threePlayerRig.rotation.y;
    }
  }
  for (const object of threeWorldItems) {
    const item = object.userData.worldItem;
    if (!item) continue;
    if (item.type === "crystal") {
      object.position.y = Math.sin(time * .003 + item.x) * .07;
      object.rotation.y = time * .0012;
    }
    if (item.type === "crystal" && Math.hypot(studioPlayer.x - item.x - .5, studioPlayer.z - item.z - .5) < .45 &&
        !studioCollected.has(item.id)) {
      studioCollected.add(item.id);
      object.visible = false;
      showActionFeedback("+1 gem!");
      showToast(studioCollected.size === 1 ? "Gem collected! ✨" : `${studioCollected.size} gems collected! ✨`);
    }
    if (item.type === "character" && object.children[0]) {
      const animation = object.children[0].userData.animation;
      if (animation) animateThreeCharacter(object.children[0], "idle", time);
    }
  }
  const hitActive = time < studioHitUntil;
  const jumping = studioPlayer.y > .001;
  const swimming = terrainAt(studioPlayer.x, studioPlayer.z) === "water";
  const state = jumping ? "jump" : hitActive ? `hit-${studioActionKind || studioEquipped}` : swimming ? "swim" : moving ? (running ? "run" : "walk") : "idle";
  if (threePlayerRig) animateThreeCharacter(threePlayerRig, state, time, studioActionKind || studioEquipped);
  for (const ripple of threeWaterRipples) {
    const phase = time * .0013 + ripple.userData.ripple;
    ripple.scale.setScalar(.8 + (Math.sin(phase) + 1) * .18);
    ripple.material.opacity = .12 + (Math.sin(phase) + 1) * .09;
  }
  if (threePlayerRig && time < studioLandingUntil) {
    const land = (studioLandingUntil - time) / 180;
    threePlayerRig.scale.set(1 + .08 * (1 - land), 1 - .12 * (1 - land), 1 + .08 * (1 - land));
  } else if (threePlayerRig) {
    threePlayerRig.scale.set(1, 1, 1);
  }

  const heading = studioOrbitYaw;
  const distance = 6.6;
  const cameraOffset = new THREE.Vector3(Math.sin(heading) * distance, 3.1 + studioOrbitPitch * 2, Math.cos(heading) * distance);
  const desired = new THREE.Vector3(studioPlayer.x, studioPlayer.y + 1.1, studioPlayer.z).add(cameraOffset);
  threeCamera.position.lerp(desired, 1 - Math.exp(-9 * delta));
  threeCamera.lookAt(studioPlayer.x, studioPlayer.y + 1.25, studioPlayer.z);
  const targetFov = running && moving ? 60 : 54;
  if (Math.abs(threeCamera.fov - targetFov) > .05) {
    threeCamera.fov += (targetFov - threeCamera.fov) * (1 - Math.exp(-6 * delta));
    threeCamera.updateProjectionMatrix();
  }
  multiplayerPeers.forEach((peer, id) => {
    if (!peer.rig) {
      peer.rig = createThreeCharacter({
        skin: peer.avatar?.skin,
        shirt: peer.avatar?.shirt,
        color: peer.avatar?.shirt,
        pants: peer.avatar?.pants,
        accessory: peer.avatar?.accessory
      }, peer.targetX ?? WORLD_SIZE / 2, peer.targetZ ?? WORLD_SIZE / 2, true);
      threeScene.add(peer.rig);
    }
    const blend = 1 - Math.exp(-12 * delta);
    peer.rig.position.x += ((peer.targetX ?? peer.rig.position.x) - peer.rig.position.x) * blend;
    peer.rig.position.z += ((peer.targetZ ?? peer.rig.position.z) - peer.rig.position.z) * blend;
    peer.rig.position.y += ((peer.y || 0) - peer.rig.position.y) * blend;
    peer.rig.rotation.y = peer.facing || 0;
    const remoteState = peer.animationUntil > time ? peer.animation : "idle";
    animateThreeCharacter(peer.rig, remoteState || "idle", time, peer.equipped || "sword", peer.animationUntil);
  });
  if (realtimeChannel && time - multiplayerLastSent > 80) {
    multiplayerLastSent = time;
    broadcastPlayerState().catch((error) => updateMultiplayerStatus(`Could not sync movement: ${error.message}`));
  }
  threeRenderer.render(threeScene, threeCamera);
}

function isValidProject(project) {
  const validPoint = (point) => point && Number.isInteger(point.x) && Number.isInteger(point.z) &&
    point.x >= 0 && point.x < WORLD_SIZE && point.z >= 0 && point.z < WORLD_SIZE;
  const allowedTypes = ["tree", "crystal", "platform", "rock", "character", "sword", "pickaxe", "shield", "hammer", "fishing-rod", "custom"];
  return Boolean(project && typeof project === "object" &&
    (project.title === undefined || (typeof project.title === "string" && project.title.length <= 32)) &&
    validPoint(project.player) && /^#[\da-f]{6}$/i.test(project.player.color || "") &&
    [project.player.skin, project.player.pants].every((color) => color === undefined || /^#[\da-f]{6}$/i.test(color)) &&
    ["none", "cap", "star", "headphones", undefined].includes(project.player.accessory) &&
    Array.isArray(project.objects) && project.objects.length <= MAX_WORLD_ITEMS &&
    project.objects.every((item) => item && allowedTypes.includes(item.type) &&
      validPoint(item) && (!item.id || (typeof item.id === "string" && item.id.length <= 64)) &&
      (item.type !== "custom" || isValidCustomItem(item))));
}

function isValidCustomItem(item) {
  const validShapes = ["sword", "pickaxe", "shield", "hammer", "orb"];
  const validStat = (value) => Number.isInteger(value) && value >= 1 && value <= 10;
  return Boolean(item && typeof item.name === "string" && item.name.trim().length > 0 &&
    item.name.length <= 24 && validShapes.includes(item.shape) &&
    /^#[\da-f]{6}$/i.test(item.color || "") &&
    validStat(item.damage) && validStat(item.speed) && validStat(item.durability));
}

function normalizeCustomItems(items) {
  if (!Array.isArray(items)) return [];
  return items.filter(isValidCustomItem).slice(0, 24).map((item) => ({
    id: String(item.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`).slice(0, 64),
    name: item.name.trim(),
    shape: item.shape,
    color: item.color.toLowerCase(),
    damage: item.damage,
    speed: item.speed,
    durability: item.durability
  }));
}

function riverCenterAt(x) {
  const scale = WORLD_SIZE / 32;
  return (25 - (x / scale - 4) * .65 + Math.sin(x / scale * .4) * 1.3) * scale;
}

function waterDistance(x, z) {
  const scale = WORLD_SIZE / 32;
  const lake = Math.max(0, (Math.hypot((x - 22 * scale) / (5.2 * scale), (z - 13 * scale) / (4.5 * scale)) - 1) * 4.5 * scale);
  const river = x < 4 * scale || x > 29 * scale ? Infinity
    : Math.max(0, Math.abs(z - riverCenterAt(x)) - 1.05 * scale);
  return Math.min(lake, river);
}

function terrainAt(x, z) {
  if (waterDistance(x, z) === 0) return "water";
  if (waterDistance(x, z) < BEACH_WIDTH) return "sand";
  return "grass";
}

function terrainMeshData(predicate, colorForCell, elevation) {
  const positions = [];
  const colors = [];
  const corners = [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]];
  for (let z = 0; z < WORLD_SIZE; z++) {
    for (let x = 0; x < WORLD_SIZE; x++) {
      const terrain = terrainAt(x + .5, z + .5);
      if (!predicate(terrain)) continue;
      const color = new THREE.Color(colorForCell(terrain, x, z));
      for (const [offsetX, offsetZ] of corners) {
        positions.push(x + offsetX, elevation, z + offsetZ);
        colors.push(color.r, color.g, color.b);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function addThreeTerrain(scene) {
  const landGeometry = terrainMeshData(
    () => true,
    (terrain, x, z) => terrain === "water"
      ? "#749d7b"
      : terrain === "sand" ? ((x + z) % 2 ? "#e5c58b" : "#edd29b")
        : ((x + z) % 2 ? "#87bd81" : "#91c887"),
    0
  );
  const land = new THREE.Mesh(landGeometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92 }));
  land.receiveShadow = true;
  scene.add(land);

  const waterGeometry = terrainMeshData((terrain) => terrain === "water", () => "#4baabc", .065);
  const water = new THREE.Mesh(waterGeometry, new THREE.MeshStandardMaterial({
    color: "#ffffff", vertexColors: true, roughness: .24, metalness: .12, transparent: true, opacity: .8,
    side: THREE.DoubleSide
  }));
  water.receiveShadow = true;
  scene.add(water);
  threeWaterRipples = [];
  for (let i = 0; i < 10; i++) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(.24, .3, 32),
      new THREE.MeshBasicMaterial({ color: "#d8ffff", transparent: true, opacity: .28, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    const worldScale = WORLD_SIZE / 32;
    ring.position.set((17 + (i % 5) * 1.15) * worldScale, .075, (12 + Math.floor(i / 5) * 1.35) * worldScale);
    ring.userData.ripple = i * .63;
    scene.add(ring);
    threeWaterRipples.push(ring);
  }
}

function createDefaultProject() {
  const avatar = playerProfile?.avatar || {};
  return {
    title: "My little world",
    player: {
      x: Math.floor(WORLD_SIZE / 2), z: Math.floor(WORLD_SIZE / 2),
      color: avatar.shirt || "#a77cf4",
      skin: avatar.skin || "#f2c5a5",
      pants: avatar.pants || "#42536b",
      accessory: avatar.accessory || "none"
    },
    objects: [
      { id: "starter-tree", type: "tree", x: Math.floor(WORLD_SIZE / 2) + 3, z: Math.floor(WORLD_SIZE / 2) },
      { id: "starter-gem", type: "crystal", x: Math.floor(WORLD_SIZE / 2) + 3, z: Math.floor(WORLD_SIZE / 2) + 3 },
      { id: "starter-platform", type: "platform", x: Math.floor(WORLD_SIZE / 2), z: Math.floor(WORLD_SIZE / 2) + 3 }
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
      z: item.z,
      ...(item.type === "custom" ? {
        name: item.name,
        shape: item.shape,
        color: item.color.toLowerCase(),
        damage: item.damage,
        speed: item.speed,
        durability: item.durability
      } : {})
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
  studioCustomItems = normalizeCustomItems(playerProfile?.avatar?.custom_items);
  document.querySelector("#buddy-color").value = studioProject.player.color;
  studioPlayer = { x: studioProject.player.x, z: studioProject.player.z };
  studioCollected = new Set();
  studioTool = "character";
  setStudioMode("edit");
  document.querySelectorAll(".tool-button").forEach((button) => {
    button.classList.toggle("selected", button.dataset.tool === studioTool);
  });
  renderCustomItemTools();
  if (!studioDialog.open) {
    studioDialog.showModal();
    enterFullscreen(studioDialog);
  }
  studioOpen = true;
  resizeWorldCanvas();
  renderSceneItems();
  studioFrame = requestAnimationFrame(studioLoop);
}

function setStudioMode(mode) {
  studioStage.classList.toggle("play-mode", mode === "play");
  document.querySelector("#game-settings-panel").hidden = true;
  document.querySelector("#game-menu-toggle").setAttribute("aria-expanded", "false");
  if (mode === "play") {
    studioPlayer = { x: studioProject.player.x + .5, z: studioProject.player.z + .5, y: 0, facing: 0 };
    studioRenderFacing = studioPlayer.facing;
    studioCollected = new Set();
    studioJumpVelocity = 0;
    studioHitUntil = 0;
    studioActionKind = "";
    studioInput.clear();
    studioRunToggle = false;
    try {
      buildThreeWorld();
    } catch (error) {
      showToast(error.message);
      mode = "edit";
    }
  } else {
    studioInput.clear();
    studioRunToggle = false;
    clearTimeout(studioFishTimer);
    if (realtimeChannel) leaveMultiplayerRoom().catch((error) =>
      updateMultiplayerStatus(`Could not leave room cleanly: ${error.message}`));
  }
  studioMode = mode;
  studioStage.classList.toggle("play-mode", mode === "play");
  const config = studioModes[mode];
  document.querySelector("#stage-mode").textContent = config.label;
  document.querySelector("#stage-help").textContent = config.help;
  document.querySelector("#stage-help").hidden = mode === "play";
  document.querySelector("#play-controls").hidden = mode !== "play";
  document.querySelector("#multiplayer-controls").hidden = mode !== "play";
  document.querySelector("#return-to-build").hidden = mode !== "play";
  document.querySelector("#studio-play").textContent = config.button;
  studioPanel.classList.toggle("play-mode", mode === "play");
  if (mode === "play") resizeThreeWorld();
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
  studioTileSize = Math.min(32, width / (WORLD_SIZE * 2.1), height / (WORLD_SIZE * 1.1));
  studioGroundY = height * .08;
  resizeThreeWorld();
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
  } else if (["sword", "pickaxe", "shield", "hammer", "fishing-rod", "custom"].includes(item.type)) {
    const shape = item.type === "custom" ? item.shape : item.type;
    const icon = shape === "orb" ? "●" : studioToolInfo[shape]?.icon || "✦";
    ctx.fillStyle = item.color || "#dce8f4";
    ctx.font = "23px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(icon, x, y - 2);
    if (item.type === "custom") {
      ctx.font = "9px sans-serif";
      ctx.fillStyle = "#fff";
      ctx.fillText(item.name.slice(0, 12), x, y - 27);
    }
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
  if (!worldContext || !studioProject || studioMode !== "edit" || !worldCanvas.clientWidth || !worldCanvas.clientHeight) return;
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
  for (let sum = 0; sum < WORLD_SIZE * 2; sum++) {
    for (let x = 0; x < WORLD_SIZE; x++) {
      const z = sum - x;
      if (z < 0 || z >= WORLD_SIZE) continue;
      const point = worldPoint(x + .5, z + .5);
      const terrain = terrainAt(x + .5, z + .5);
      const shade = terrain === "water" ? "#4baabc" : terrain === "sand" ? "#e5c58b"
        : (x + z) % 2 ? "#87bd81" : "#91c887";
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
      drawBuddy(point.x, point.y, actor.color, time, 0, 0, actor.avatar);
    } else {
      drawWorldObject(actor, point.x, point.y, time);
    }
  }
}

function studioLoop(time) {
  if (!studioOpen) return;
  if (studioMode === "play") updateThreeWorld(time);
  else drawStudioWorld();
  studioFrame = requestAnimationFrame(studioLoop);
}

function renderSceneItems() {
  if (!studioProject) return;
  const items = [
    { type: "buddy", x: studioProject.player.x, z: studioProject.player.z, icon: "🧑🏻", label: "Your buddy" },
    ...studioProject.objects.map((item) => ({
      ...item,
      icon: studioToolInfo[item.type]?.icon || "✦",
      label: item.type === "custom" ? item.name : studioToolInfo[item.type]?.label || "Buddy"
    }))
  ];
  document.querySelector("#item-count").textContent = `${items.length} ${items.length === 1 ? "item" : "items"}`;
  document.querySelector("#scene-items").innerHTML = items.map((item) => {
    const stats = item.type === "custom"
      ? `Damage ${item.damage}/10 · Speed ${item.speed}/10 · Durability ${item.durability}/10`
      : item.label;
    return `<li title="${escapeHtml(stats)}"><span aria-hidden="true">${escapeHtml(item.icon)}</span><span>${escapeHtml(item.label)}</span></li>`;
  }).join("");
}

function renderCustomItemTools() {
  const container = document.querySelector("#custom-tool-grid");
  container.replaceChildren();
  for (const item of studioCustomItems) {
    const button = document.createElement("button");
    button.className = "tool-button";
    button.type = "button";
    button.dataset.tool = "custom";
    button.dataset.customId = item.id;
    button.classList.toggle("selected", studioSelectedCustomItem === item.id && studioTool === "custom");
    const icon = document.createElement("span");
    icon.textContent = item.shape === "orb" ? "🔮" : studioToolInfo[item.shape]?.icon || "✦";
    icon.style.color = item.color;
    const label = document.createElement("b");
    label.textContent = item.name;
    button.append(icon, label);
    button.addEventListener("click", () => selectStudioTool(button));
    container.append(button);
  }
}

function selectStudioTool(button) {
  studioTool = button.dataset.tool;
  studioSelectedCustomItem = button.dataset.customId || null;
  document.querySelectorAll(".tool-button").forEach((item) => {
    item.classList.toggle("selected", item === button);
  });
  const selected = studioCustomItems.find((item) => item.id === studioSelectedCustomItem);
  const label = selected?.name || studioToolInfo[studioTool].label;
  const message = studioTool === "character"
    ? "Click a tile to choose where your buddy starts."
    : studioTool === "erase"
      ? "Click a placed item to remove it."
      : `Click a tile to place ${selected ? `“${selected.name}”` : `a ${label.toLowerCase()}`}.`;
  document.querySelector("#stage-help").textContent = message;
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
  if (tileX < 0 || tileX >= WORLD_SIZE || tileZ < 0 || tileZ >= WORLD_SIZE) return;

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
    const customItem = studioTool === "custom"
      ? studioCustomItems.find((item) => item.id === studioSelectedCustomItem)
      : null;
    if (studioTool === "custom" && !customItem) {
      showToast("Create or select one of your custom items first.");
      return;
    }
    const existing = studioProject.objects.findIndex((item) => item.x === tileX && item.z === tileZ);
    const item = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: studioTool,
      x: tileX,
      z: tileZ,
      ...(customItem ? {
        name: customItem.name,
        shape: customItem.shape,
        color: customItem.color,
        damage: customItem.damage,
        speed: customItem.speed,
        durability: customItem.durability
      } : {})
    };
    if (existing >= 0) studioProject.objects.splice(existing, 1, item);
    else if (studioProject.objects.length < MAX_WORLD_ITEMS) studioProject.objects.push(item);
    else {
      showToast(`This world has reached the ${MAX_WORLD_ITEMS} item limit.`);
      return;
    }
  }
  renderSceneItems();
  drawStudioWorld();
}

function moveStudioPlayer(dx, dz) {
  if (!studioProject || studioMode !== "play") return;
  const nextX = Math.max(.28, Math.min(WORLD_SIZE - .28, studioPlayer.x + dx));
  const nextZ = Math.max(.28, Math.min(WORLD_SIZE - .28, studioPlayer.z + dz));
  const blocked = studioProject.objects.some((item) =>
    (item.type === "tree" || item.type === "rock") &&
    Math.hypot(nextX - item.x - .5, nextZ - item.z - .5) < .48
  );
  if (blocked) return;
  studioPlayer = { ...studioPlayer, x: nextX, z: nextZ, facing: Math.atan2(-dx, -dz) };
  for (const item of studioProject.objects) {
    if (item.type === "crystal" && Math.hypot(nextX - item.x - .5, nextZ - item.z - .5) < .45 &&
        !studioCollected.has(item.id)) {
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
  if (!file || file.size > MAX_WORLD_FILE_BYTES) {
    showToast("Choose a Playroom game file under 45 MiB.");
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
  button.addEventListener("click", () => {
    window.location.href = new URL("world-studio.html", window.location.href).href;
  });
});
const heroBanner = document.querySelector(".hero");
if (heroBanner) {
  heroBanner.addEventListener("pointerenter", () => clearInterval(featuredGameTimer));
  heroBanner.addEventListener("pointerleave", () => {
    clearInterval(featuredGameTimer);
    featuredGameTimer = window.setInterval(rotateFeaturedGame, 3000);
  });
  heroBanner.addEventListener("focusin", () => clearInterval(featuredGameTimer));
  heroBanner.addEventListener("focusout", () => {
    clearInterval(featuredGameTimer);
    featuredGameTimer = window.setInterval(rotateFeaturedGame, 3000);
  });
  document.querySelector("#hero-play").addEventListener("click", () => {
    openGame(featuredGames[featuredGameIndex]);
  });
}
document.querySelector("#game-menu-toggle").addEventListener("click", (event) => {
  const panel = document.querySelector("#game-settings-panel");
  panel.hidden = !panel.hidden;
  event.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
});
document.querySelector("#camera-sensitivity").addEventListener("input", (event) => {
  studioCameraSensitivity = Number(event.currentTarget.value) / 1000;
  document.querySelector("#camera-sensitivity-value").value = event.currentTarget.value;
  document.querySelector("#camera-sensitivity-value").textContent = event.currentTarget.value;
});
document.querySelector("#game-fullscreen").addEventListener("click", () => {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => showToast("Could not exit fullscreen."));
  } else {
    enterFullscreen(studioDialog.open ? studioDialog : playDialog);
  }
});
document.querySelector("#return-to-build").addEventListener("click", () => {
  setStudioMode("edit");
  document.querySelector("#game-settings-panel").hidden = true;
  document.querySelector("#game-menu-toggle").setAttribute("aria-expanded", "false");
});
document.querySelectorAll(".tool-button").forEach((button) => {
  button.addEventListener("click", () => selectStudioTool(button));
});
document.querySelectorAll("#custom-item-damage, #custom-item-speed, #custom-item-durability").forEach((input) => {
  input.addEventListener("input", () => {
    document.querySelector(`#${input.id.replace("custom-item-", "")}-value`).value = input.value;
    document.querySelector(`#${input.id.replace("custom-item-", "")}-value`).textContent = input.value;
  });
});
document.querySelector("#item-designer").addEventListener("submit", (event) => {
  event.preventDefault();
  const design = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: document.querySelector("#custom-item-name").value.trim(),
    shape: document.querySelector("#custom-item-shape").value,
    color: document.querySelector("#custom-item-color").value,
    damage: Number(document.querySelector("#custom-item-damage").value),
    speed: Number(document.querySelector("#custom-item-speed").value),
    durability: Number(document.querySelector("#custom-item-durability").value)
  };
  if (!isValidCustomItem(design)) {
    showToast("Check the custom item name, shape, color, and stats.");
    return;
  }
  if (studioCustomItems.length >= 24) {
    showToast("You can keep up to 24 custom items in your account.");
    return;
  }
  studioCustomItems.push(design);
  studioSelectedCustomItem = design.id;
  studioTool = "custom";
  renderCustomItemTools();
  showToast(`“${design.name}” created. Select it to place it in your world.`);
});
document.querySelector("#save-custom-items").addEventListener("click", async () => {
  if (!cloudSession?.access_token || !playerProfile) {
    showToast("Sign in to save custom items to your account.");
    document.querySelector("#account-dialog").showModal();
    return;
  }
  playerProfile.avatar = {
    ...playerProfile.avatar,
    ...getAvatarControls(),
    custom_items: normalizeCustomItems(studioCustomItems)
  };
  try {
    await savePlayerProfile();
    showToast("Your custom items are saved to your account.");
  } catch (error) {
    showToast(`Could not save your custom items: ${error.message}`);
  }
});
worldCanvas.addEventListener("click", placeStudioItem);
playCanvas.addEventListener("pointerdown", (event) => {
  if (studioMode !== "play") return;
  studioPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  playCanvas.setPointerCapture(event.pointerId);
  event.preventDefault();
});
playCanvas.addEventListener("pointermove", (event) => {
  if (!studioPointer || studioPointer.id !== event.pointerId || studioMode !== "play") return;
  studioOrbitYaw -= (event.clientX - studioPointer.x) * studioCameraSensitivity;
  studioOrbitPitch = THREE.MathUtils.clamp(studioOrbitPitch + (event.clientY - studioPointer.y) * studioCameraSensitivity * .67, .08, .9);
  studioPointer.x = event.clientX;
  studioPointer.y = event.clientY;
});
function releaseStudioPointer(event) {
  if (studioPointer?.id === event.pointerId) studioPointer = null;
}
playCanvas.addEventListener("pointerup", releaseStudioPointer);
playCanvas.addEventListener("pointercancel", releaseStudioPointer);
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
  const [dx, dz] = button.dataset.move.split(",").map(Number);
  const direction = dx < 0 ? "left" : dx > 0 ? "right" : dz < 0 ? "up" : "down";
  button.addEventListener("pointerdown", (event) => {
    if (studioMode !== "play") return;
    event.preventDefault();
    studioInput.add(direction);
    button.setPointerCapture(event.pointerId);
  });
  const stopDirection = () => studioInput.delete(direction);
  button.addEventListener("pointerup", stopDirection);
  button.addEventListener("pointercancel", stopDirection);
  button.addEventListener("lostpointercapture", stopDirection);
  button.addEventListener("click", (event) => {
    if (event.detail === 0 && studioMode === "play") moveStudioPlayer(dx, dz);
  });
});
document.querySelector("[data-jump]").addEventListener("click", () => {
  jumpStudioPlayer();
});
document.querySelector("[data-use]").addEventListener("click", triggerStudioHit);
document.querySelector("[data-run]").addEventListener("click", (event) => {
  studioRunToggle = !studioRunToggle;
  event.currentTarget.setAttribute("aria-pressed", String(studioRunToggle));
});
document.querySelector("#multiplayer-create").addEventListener("click", () => {
  const code = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "A");
  document.querySelector("#multiplayer-room").value = code;
  joinMultiplayerRoom(code);
});
document.querySelector("#multiplayer-join").addEventListener("click", () => {
  joinMultiplayerRoom(document.querySelector("#multiplayer-room").value);
});
document.querySelector("#multiplayer-room").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    joinMultiplayerRoom(event.currentTarget.value);
  }
});
document.querySelector("#multiplayer-leave").addEventListener("click", () => {
  leaveMultiplayerRoom().catch((error) => {
    updateMultiplayerStatus(`Could not leave room: ${error.message}`);
    showToast(`Could not leave multiplayer room: ${error.message}`);
  });
});
document.querySelector("#account-trigger").addEventListener("click", () => {
  document.querySelector("#account-error").hidden = true;
  document.querySelector("#account-dialog").showModal();
});
document.querySelector("#sign-in-button").addEventListener("click", () => authenticate("signin"));
document.querySelector("#sign-up-button").addEventListener("click", () => authenticate("signup"));
document.querySelector("#sign-out-button").addEventListener("click", async () => {
  try {
    if (realtimeChannel) await leaveMultiplayerRoom();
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
  playerProfile.avatar = { ...playerProfile.avatar, ...getAvatarControls() };
  try {
    await savePlayerProfile();
    if (studioProject) {
      studioProject.player = {
        ...studioProject.player,
        ...getAvatarControls(),
        color: playerProfile.avatar.shirt
      };
      refreshThreePlayerAvatar();
      drawStudioWorld();
    }
    showToast("Your character is saved!");
  } catch (error) {
    showToast(`Could not save your character: ${error.message}`);
  }
});
studioDialog.addEventListener("close", () => {
  studioOpen = false;
  studioInput.clear();
  clearTimeout(studioFishTimer);
  if (realtimeChannel) leaveMultiplayerRoom().catch((error) =>
    updateMultiplayerStatus(`Could not leave room cleanly: ${error.message}`));
  if (!playDialog.open && document.fullscreenElement) {
    document.exitFullscreen().catch(() => showToast("Could not exit fullscreen."));
  }
  cancelAnimationFrame(studioFrame);
});
window.addEventListener("resize", resizeWorldCanvas);
document.addEventListener("fullscreenchange", () => {
  const fullscreenButton = document.querySelector("#game-fullscreen");
  fullscreenButton.textContent = document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen";
  resizeWorldCanvas();
});
document.addEventListener("keydown", (event) => {
  if (!studioDialog.open || studioMode !== "play" ||
      event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement ||
      event.target instanceof HTMLSelectElement) return;
  const key = event.key.toLowerCase();
  if (studioKeyDirections[key]) {
    studioInput.add(studioKeyDirections[key]);
    event.preventDefault();
  } else if (key === "shift") {
    studioInput.add("shift");
  } else if (event.code === "Space") {
    event.preventDefault();
    if (!event.repeat) jumpStudioPlayer();
  } else if (key === "f") {
    if (!event.repeat) triggerStudioHit();
  } else if (/^[1-5]$/.test(key)) {
    setEquippedItem(studioEquipment[Number(key) - 1]);
  }
});
document.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  if (studioKeyDirections[key]) studioInput.delete(studioKeyDirections[key]);
  if (key === "shift") studioInput.delete("shift");
});
window.addEventListener("blur", () => studioInput.clear());

loadUploads();
loadBuiltGames();
loadPlayHistory();
loadCloudSettings();
renderFeaturedGame();
featuredGameTimer = window.setInterval(rotateFeaturedGame, 3000);
renderGames();
