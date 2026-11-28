import { STATIONS } from "./stations.js";

// ---------- Small helpers ----------

const $ = (id) => document.getElementById(id);

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem("bobsradio." + key);
      return v === null ? fallback : v;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem("bobsradio." + key, String(value));
    } catch {
      /* private mode etc. — settings just won't be remembered */
    }
  },
};

function shuffledIndexes(n) {
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const wrap = (i) => ((i % STATIONS.length) + STATIONS.length) % STATIONS.length;

// ---------- Elements ----------

const els = {
  status: $("status"),
  name: $("station-name"),
  piece: $("piece"),
  tagline: $("tagline"),
  play: $("play"),
  playText: $("play-text"),
  prev: $("prev"),
  next: $("next"),
  skip: $("skip"),
  list: $("station-list"),
  textSize: $("text-size"),
  theme: $("theme"),
};

// ---------- Player state ----------

const audio = new Audio();
audio.preload = "none";
audio.setAttribute("playsinline", "");

let stationIndex = Math.max(0, STATIONS.findIndex((s) => s.id === store.get("station", "")));
let wantPlaying = false;   // what the listener asked for
let loadedUrl = null;      // what is loaded in the audio element right now
let urlIndex = 0;          // which backup address of a live station we're on
let failures = 0;          // failures in a row, so we don't retry forever
let retryTimer = null;
let stallTimer = null;
const playlists = {};      // station id -> { order, pos }

const station = () => STATIONS[stationIndex];

function playlistOf(st) {
  if (!playlists[st.id]) playlists[st.id] = { order: shuffledIndexes(st.tracks.length), pos: 0 };
  return playlists[st.id];
}

function currentTrack() {
  const st = station();
  if (st.kind !== "playlist") return null;
  const p = playlistOf(st);
  return st.tracks[p.order[p.pos]];
}

function advanceTrack() {
  const st = station();
  const p = playlistOf(st);
  p.pos += 1;
  if (p.pos >= p.order.length) {
    const last = p.order[p.order.length - 1];
    p.order = shuffledIndexes(st.tracks.length);
    // avoid hearing the same piece twice in a row across a reshuffle
    if (p.order.length > 1 && p.order[0] === last) p.order.push(p.order.shift());
    p.pos = 0;
  }
}

function currentUrl() {
  const st = station();
  return st.kind === "live" ? st.urls[urlIndex % st.urls.length] : currentTrack().url;
}

function clearTimers() {
  clearTimeout(retryTimer);
  clearTimeout(stallTimer);
  retryTimer = stallTimer = null;
}

function unload() {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  loadedUrl = null;
}

// Load the current station/piece from the beginning and play it.
function start() {
  clearTimers();
  wantPlaying = true;
  loadedUrl = currentUrl();
  audio.src = loadedUrl;
  setStatus("Tuning in…");
  render();
  audio.play().catch((err) => {
    if (err && err.name === "NotAllowedError") {
      // The browser wants a tap first (happens after a page reload).
      wantPlaying = false;
      setStatus("Press Play to start");
      render();
    }
    // Other problems arrive through the "error" event below.
  });
}

function stop(message = "Paused") {
  wantPlaying = false;
  clearTimers();
  if (station().kind === "live") {
    // Disconnect fully, so pressing Play again joins the broadcast live.
    unload();
  } else {
    audio.pause();
  }
  setStatus(message);
  render();
}

function togglePlay() {
  if (wantPlaying) {
    stop();
    return;
  }
  const track = currentTrack();
  if (track && loadedUrl === track.url && !audio.ended) {
    // Resume a paused piece where it left off.
    wantPlaying = true;
    setStatus("Playing");
    render();
    audio.play().catch(() => start());
  } else {
    start();
  }
}

function selectStation(i) {
  stationIndex = wrap(i);
  store.set("station", station().id);
  urlIndex = 0;
  failures = 0;
  start();
}

function skipPiece() {
  if (station().kind !== "playlist") return;
  failures = 0;
  advanceTrack();
  start();
}

function handleFailure() {
  if (!wantPlaying) return;
  clearTimers();
  failures += 1;
  const st = station();
  const maxTries = st.kind === "live" ? st.urls.length * 2 + 1 : 4;
  if (failures >= maxTries) {
    wantPlaying = false;
    unload();
    setStatus("This station isn't answering right now. Try “Next station”.", true);
    render();
    return;
  }
  if (st.kind === "live") urlIndex += 1;
  else advanceTrack();
  setStatus("Reconnecting…");
  retryTimer = setTimeout(start, Math.min(1500 * failures, 8000));
}

// If sound stops arriving for too long, reconnect.
function watchForStall() {
  clearTimeout(stallTimer);
  if (!wantPlaying) return;
  const wait = station().kind === "live" ? 15000 : 25000;
  stallTimer = setTimeout(() => {
    if (wantPlaying && (audio.paused || audio.readyState < 3)) handleFailure();
  }, wait);
}

audio.addEventListener("playing", () => {
  failures = 0;
  clearTimeout(stallTimer);
  setStatus("Playing");
  render();
});

audio.addEventListener("waiting", () => {
  if (!wantPlaying) return;
  setStatus("Loading…");
  watchForStall();
});
audio.addEventListener("stalled", watchForStall);
audio.addEventListener("loadstart", watchForStall);

audio.addEventListener("ended", () => {
  if (!wantPlaying) return;
  if (station().kind === "playlist") {
    advanceTrack();
    start();
  } else {
    handleFailure(); // a live stream should never "end": reconnect
  }
});

audio.addEventListener("error", () => {
  if (audio.getAttribute("src")) handleFailure();
});

// Something outside the app paused us (a phone call, headphones unplugged, etc.).
audio.addEventListener("pause", () => {
  if (wantPlaying && !audio.ended && audio.readyState >= 3) {
    wantPlaying = false;
    clearTimers();
    setStatus("Paused");
    render();
  }
});

window.addEventListener("online", () => {
  if (wantPlaying) start();
});

// Volume is left to the device itself (side buttons, keyboard keys, etc.).

// ---------- Settings: text size, colors ----------

const SIZES = [
  ["large", "Large"],
  ["larger", "Larger"],
  ["largest", "Largest"],
];
let sizeIndex = Math.max(0, SIZES.findIndex(([k]) => k === store.get("size", "larger")));

function applySize() {
  document.documentElement.dataset.size = SIZES[sizeIndex][0];
  els.textSize.textContent = `Text size: ${SIZES[sizeIndex][1]}`;
}

// [stored name, button label, browser bar color]
const THEMES = [
  ["dark", "Yellow on black", "#000000"],
  ["cream", "Black on cream", "#fffbea"],
];
// Older versions stored "light"; treat it as the cream theme.
let themeIndex = ["cream", "light"].includes(store.get("theme", "dark")) ? 1 : 0;

function applyTheme() {
  const [key, label, barColor] = THEMES[themeIndex];
  document.documentElement.dataset.theme = key;
  els.theme.textContent = `Colors: ${label}`;
  document.querySelector('meta[name="theme-color"]').content = barColor;
}

// ---------- Drawing the screen ----------

function setStatus(text, isError = false) {
  els.status.textContent = text;
  els.status.classList.toggle("error", isError);
}

function buildStationList() {
  STATIONS.forEach((st, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "station";
    btn.innerHTML = '<span class="station-name"></span><span class="station-tagline"></span>';
    btn.querySelector(".station-name").textContent = st.name;
    btn.querySelector(".station-tagline").textContent = st.tagline;
    btn.addEventListener("click", () => {
      selectStation(i);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    li.appendChild(btn);
    els.list.appendChild(li);
  });
}

function render() {
  const st = station();
  const track = currentTrack();

  els.name.textContent = st.name;
  els.tagline.textContent = st.tagline;
  els.piece.textContent = track ? `${track.title} — ${track.composer}` : "";

  els.play.classList.toggle("is-playing", wantPlaying);
  els.playText.textContent = wantPlaying ? "Pause" : "Play";
  els.play.setAttribute("aria-label", wantPlaying ? `Pause ${st.name}` : `Play ${st.name}`);

  els.skip.hidden = st.kind !== "playlist";

  els.list.querySelectorAll(".station").forEach((b, i) => {
    b.setAttribute("aria-current", i === stationIndex ? "true" : "false");
  });

  document.title = wantPlaying ? `▶ ${st.name} · Bob's Radio` : "Bob's Radio";
  updateMediaSession(st, track);
}

// Lock-screen and headphone controls.
function updateMediaSession(st, track) {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track ? track.title : st.name,
      artist: track ? track.composer : st.tagline,
      album: track ? st.name : "Bob's Radio",
      artwork: [
        { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    });
    navigator.mediaSession.playbackState = wantPlaying ? "playing" : "paused";
  } catch {
    /* older browsers */
  }
}

function setupMediaSession() {
  if (!("mediaSession" in navigator)) return;
  const handlers = {
    play: () => { if (!wantPlaying) togglePlay(); },
    pause: () => { if (wantPlaying) stop(); },
    stop: () => stop(),
    nexttrack: () => selectStation(stationIndex + 1),
    previoustrack: () => selectStation(stationIndex - 1),
  };
  for (const [action, fn] of Object.entries(handlers)) {
    try {
      navigator.mediaSession.setActionHandler(action, fn);
    } catch {
      /* action not supported here */
    }
  }
}

// ---------- Wire it up ----------

els.play.addEventListener("click", togglePlay);
els.prev.addEventListener("click", () => selectStation(stationIndex - 1));
els.next.addEventListener("click", () => selectStation(stationIndex + 1));
els.skip.addEventListener("click", skipPiece);
els.textSize.addEventListener("click", () => {
  sizeIndex = (sizeIndex + 1) % SIZES.length;
  store.set("size", SIZES[sizeIndex][0]);
  applySize();
});
els.theme.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % THEMES.length;
  store.set("theme", THEMES[themeIndex][0]);
  applyTheme();
});

// Keyboard: Space = play/pause, arrows = change station (handy on a computer).
document.addEventListener("keydown", (e) => {
  if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement) return;
  if (e.key === " ") { e.preventDefault(); togglePlay(); }
  if (e.key === "ArrowRight") selectStation(stationIndex + 1);
  if (e.key === "ArrowLeft") selectStation(stationIndex - 1);
});

applySize();
applyTheme();
buildStationList();
setupMediaSession();
render();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
