(() => {
  const REPO = "swlegacygroup/Mutiplayer";
  const MANIFEST_URL = `https://raw.githubusercontent.com/${REPO}/main/apk_release.json`;
  const RELEASES_URL = `https://api.github.com/repos/${REPO}/releases?per_page=6`;
  const PERF_STORAGE_KEY = "wv_site_perf_mode";

  const SPOTLIGHTS = {
    weapons: {
      img: "images/showcase-weapons.jpg",
      cap: "Beta 0.63 directional weapons, glowing arcs, spear thrusts, and watering can in upward and downward views.",
      kicker: "Combat & Feel Overhaul",
      title: "Weight-Driven Combat & Crisp Feedback",
      desc: "Every weapon now carries its own authentic swing rhythm — swift katanas recover in under half a second while heavy claymores reward deliberate full-power timing. Arrows fly true before dealing damage, and clean numeric popups keep the screen clutter-free.",
      bullets: [
        "Disappearing pixel recovery bar under your feet & mobile Attack recharge fill",
        "Spamming swings early deals scaled weak hits with reduced knockback",
        "Weapon-matched real studio foley for bare hands, blades, spears & heavy tools"
      ]
    },
    trees: {
      img: "images/showcase-trees.jpg",
      cap: "Beta 0.63 six-tier tree skyline — Short saplings through Colossal Elders with unified behind-tree fade.",
      kicker: "Forest Silhouettes & Depth",
      title: "Six Natural Tree Heights & Behind-Tree Fade",
      desc: "Oak, Sakura, Pine, Jungle, and Autumn Birch forests now rise across six handcrafted tiers — from young saplings up to Colossal Elders. Stepping behind any trunk cleanly raises the tree above you and softly fades trunk and canopy together.",
      bullets: [
        "Six natural statures with scaled durability, timber drops, and chop pitch",
        "Unified canopy + trunk translucency so you never lose sight of your traveler",
        "Organic 3-root grounded bases with biome moss, petals, snow, and leaf tufts"
      ]
    },
    tools: {
      img: "images/showcase-tools.jpg",
      cap: "Beta 0.63 hand-locked pickaxe, axe, and shovel swings with single-arm grip alignment and hit sparks.",
      kicker: "4-Way Character Craft",
      title: "Hand-Locked Up, Down & Side Tool Rigs",
      desc: "Upward, downward, and sideways tool swings were rebuilt from the ground up so your wielding hand stays firmly welded to the grip while your off-hand rests naturally at your waist — ending mirrored bare-hand overlap for good.",
      bullets: [
        "Distinct overhead chop, mining strike, digging plunge, and sword arc poses",
        "Sideways sprint hand tracking keeps held items locked during every stride",
        "Upgraded expressive emotes synced smoothly across co-op rooms"
      ]
    },
    items: {
      img: "images/showcase-items.jpg",
      cap: "Beta 0.63 bespoke held pixel art for crops, campfire meals, torches, chests, and homestead furniture.",
      kicker: "World Ecology & Immersion",
      title: "Unique Held Sprites, Root-Locked Grass & Foley",
      desc: "Hold crops, campfire dishes, lanterns, or portable crates and see bespoke pixel art right in your hand. Outdoors, tall meadow grass, new beach dune grass, and coastal tide reeds sway gently from firmly anchored roots on every graphics tier.",
      bullets: [
        "Root-locked foliage wind across Low, Balanced, and High graphics modes",
        "88+ verified public-domain studio foley recordings with crisp water splashes",
        "Smarter Guard Wolf targeting, biome-accurate placement & shoreline fireflies"
      ]
    }
  };

  const WEAPONS = {
    katana: { name: "Amethyst Katana", cooldown: 0.46, baseDmg: 28, style: "Swift" },
    sword: { name: "Iron Sword", cooldown: 0.58, baseDmg: 34, style: "Balanced" },
    spear: { name: "Hunter Spear", cooldown: 0.68, baseDmg: 38, style: "Reach" },
    pickaxe: { name: "Iron Pickaxe", cooldown: 0.78, baseDmg: 26, style: "Tool" },
    axe: { name: "Lumber Axe", cooldown: 0.86, baseDmg: 44, style: "Heavy" },
    claymore: { name: "Crystal Claymore", cooldown: 0.98, baseDmg: 56, style: "Crushing" }
  };

  const BIOME_ORDER = ["meadow", "woods", "sakura", "highlands", "coast", "tundra"];
  const BIOMES = {
    meadow: {
      kicker: "Heartland & Homestead",
      title: "Wildflower Meadow",
      desc: "Sun-warmed rolling grass, wild wheat patches, berry thickets, and gentle timberland where every new journey begins. Ideal terrain for building cabins, tilling gardens, and setting out your first campfire.",
      tags: ["Homestead Start", "Wildflower Grass", "Berry Bushes & Seeds", "Peaceful Homeland Ring"],
      prep: [
        "Starter axe & pickaxe for early timber and stone",
        "Garden Hoe & wild seeds for your first plot",
        "Walls, a door, a roof & a bed for safe nights"
      ],
      track: "“Meadow Thoughts”",
      rawTrack: "Meadow Thoughts",
      artist: "by Écrivain • Public Domain",
      note: "Shifts gently to “Restful Meadow” at sunrise and “Moonlit Lullaby for the Lost” after dark.",
      img: "images/biomes/meadow.jpg",
      audio: "audio/meadow.mp3",
      cap: "Wildflower Meadow — sunlit plains where your homestead begins."
    },
    woods: {
      kicker: "Deep Canopy",
      title: "Whispering Woods & Jungle",
      desc: "Towering six-tier pine canopies and lush emerald clearings rich in sturdy timber, roaming wildlife, and overgrown abandoned buildings waiting far from your homestead clearing.",
      tags: ["Colossal Timber", "Wild Herbs", "Abandoned Homesteads", "Wildlife Trails"],
      prep: [
        "Sturdy axe for dense forest and towering trees",
        "Trail rations or berry packs for long walks",
        "Lit torch for shaded canopies and ruins"
      ],
      track: "“Forest”",
      rawTrack: "Forest",
      artist: "by symphony • Public Domain",
      note: "Pairs with “Snowfall” by Kistol in birch groves as the leaves turn gold.",
      img: "images/biomes/woods.jpg",
      audio: "audio/forest.mp3",
      cap: "Whispering Woods & Emerald Jungle — rich timberland and wild clearings."
    },
    sakura: {
      kicker: "Rare Sanctuary",
      title: "Sakura Grove",
      desc: "A serene blossom sanctuary drifting with soft petals. Harvest tea leaves and rare curio finds while resting beneath quiet pink canopies far across the valley.",
      tags: ["Blossom Canopy", "Tea Leaves & Mochi", "Lore Sanctuaries", "Calm Refuge"],
      prep: [
        "Spare bag space for tea leaves and rare finds",
        "Light snacks for the long trip from spawn",
        "A rowboat or extra wood if crossing coves"
      ],
      track: "“Hot Springs Town”",
      rawTrack: "Hot Springs Town",
      artist: "by Kistol • Public Domain",
      note: "Located beyond the central homeland so finding it feels like a genuine discovery.",
      img: "images/biomes/sakura.jpg",
      audio: "audio/sakura.mp3",
      cap: "Sakura Grove — quiet pink blossom sanctuary beyond the homeland."
    },
    highlands: {
      kicker: "Elevated Stone",
      title: "Crystal Highlands",
      desc: "Windswept slate ridges, gleaming mineral outcrops, and Stonepeak Quarry ruins. Bring sturdy tools and hearty trail rations for long hauls back to your workshop.",
      tags: ["Stonepeak Quarry", "Ore & Crystal Veins", "Pioneer Mileposts", "Distant Crates"],
      prep: [
        "Upgraded pickaxe for richer stone and ore veins",
        "Hearty stamina meals for upland treks",
        "Extra wood for campfires and temporary chests"
      ],
      track: "“Yoiyami Core Theme”",
      rawTrack: "Yoiyami Core Theme",
      artist: "by Yoiyami • Public Domain",
      note: "Also accompanies Misty Marsh and rocky upland expeditions.",
      img: "images/biomes/highlands.jpg",
      audio: "audio/highlands.mp3",
      cap: "Crystal Highlands — rocky ridges, mineral veins, and faraway ruins."
    },
    coast: {
      kicker: "Open Waters",
      title: "Azure Coast & Sea",
      desc: "Turquoise shallows, swaying beach dune grass, lively tide reeds, and wide sailing waters linking outer islands and sea vaults. Cast a fishing line from shore or sail with friends.",
      tags: ["Swaying Sea Oats", "Fishing Coves", "Co-op Boating", "Coastal Ruins"],
      prep: [
        "Wooden Rowboat to cross deep turquoise water",
        "Fishing Pole for calm coves and open sea",
        "Grilled fish or fresh rations for longer voyages"
      ],
      track: "“Eyes of the Ocean”",
      rawTrack: "Eyes of the Ocean",
      artist: "by Tsorthan Grove • Public Domain",
      note: "Look out for distant island landmarks charted beyond the main bay.",
      img: "images/biomes/coast.jpg",
      audio: "audio/coast.mp3",
      cap: "Azure Coast & Sea — turquoise shallows and wide sailing waters."
    },
    tundra: {
      kicker: "Northern Frost",
      title: "Frostpeak Tundra",
      desc: "Snow-dusted timber, frozen lakes, drifting blizzards, and ancient snow shrines. Icy weather chills quickly — carry warm meals and build sheltered campfires as you push north.",
      tags: ["Cold Survival", "Snow Shrines", "Hearth Warmth", "Frostpeak Wildlife"],
      prep: [
        "Lit torch & spare wood for quick campfires",
        "Warm spiced drinks and hearty campfire meals",
        "Solid shelter blocks when blizzards roll in"
      ],
      track: "“First Snow”",
      rawTrack: "First Snow",
      artist: "by Tsorthan Grove • Public Domain",
      note: "Crossfades into “A Blizzard For Two” whenever fierce winter storms roll in.",
      img: "images/biomes/tundra.jpg",
      audio: "audio/tundra.mp3",
      cap: "Frostpeak Tundra — snowy forests and brisk hearth-side survival."
    }
  };

  const formatBytes = (bytes) => {
    const num = Number(bytes || 0);
    if (!Number.isFinite(num) || num <= 0) return "";
    return `${(num / (1024 * 1024)).toFixed(1)} MB`;
  };

  const escapeHtml = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const splitChangelog = (text) => {
    if (!text) return [];
    const cleaned = String(text)
      .replace(/^Whispering Valley[^:]*:\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned
      .split(/;\s+|(?<=[.!])\s+/)
      .map((p) => p.replace(/^and\s+/i, "").trim())
      .filter((p) => p.length > 8)
      .map((p) => {
        const cap = p.charAt(0).toUpperCase() + p.slice(1);
        return /[.!]$/.test(cap) ? cap : `${cap}.`;
      });
  };

  // --- 1. Smart Low-End Device Detection & Performance / Lite Toggle ---
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const detectLowEnd = () => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData);
    const lowMem = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 3;
    const lowCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
    return reduceMotion || saveData || lowMem || lowCpu;
  };

  let perfMode = "full";
  try {
    const saved = localStorage.getItem(PERF_STORAGE_KEY);
    if (saved === "lite" || saved === "full") perfMode = saved;
    else if (detectLowEnd()) perfMode = "lite";
  } catch {
    if (detectLowEnd()) perfMode = "lite";
  }

  const perfToggle = document.getElementById("perf-toggle");
  const perfToggleLabel = document.getElementById("perf-toggle-label");
  const drawerPerfToggle = document.getElementById("drawer-perf-toggle");
  const drawerPerfLabel = document.getElementById("drawer-perf-label");
  const footerPerfBtn = document.getElementById("footer-perf-btn");

  let syncCanvasRunState = () => {};

  const applyPerfMode = (mode, persist) => {
    perfMode = mode === "lite" ? "lite" : "full";
    document.body.setAttribute("data-perf", perfMode);
    const isLite = perfMode === "lite";
    perfToggle?.classList.toggle("is-lite", isLite);
    perfToggle?.setAttribute("aria-pressed", isLite ? "true" : "false");
    if (perfToggleLabel) perfToggleLabel.textContent = isLite ? "Lite Mode" : "Full FX";
    drawerPerfToggle?.classList.toggle("is-lite", isLite);
    drawerPerfToggle?.setAttribute("aria-pressed", isLite ? "true" : "false");
    if (drawerPerfLabel) drawerPerfLabel.textContent = isLite ? "Visuals: Lite Mode (Tap for Full)" : "Visuals: Full FX (Tap for Lite)";
    if (footerPerfBtn) footerPerfBtn.textContent = isLite ? "Switch to Full FX" : "Switch to Lite Mode";
    if (persist) {
      try { localStorage.setItem(PERF_STORAGE_KEY, perfMode); } catch {}
    }
    syncCanvasRunState();
  };

  const togglePerf = () => applyPerfMode(perfMode === "lite" ? "full" : "lite", true);
  perfToggle?.addEventListener("click", togglePerf);
  drawerPerfToggle?.addEventListener("click", togglePerf);
  footerPerfBtn?.addEventListener("click", togglePerf);

  // --- 2. Smart Platform Highlight (Android vs Windows) ---
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isWindows = /Windows/i.test(ua);
  const winCard = document.getElementById("btn-dl-windows");
  const apkCard = document.getElementById("btn-dl-android");
  const recWin = document.getElementById("rec-windows");
  const recApk = document.getElementById("rec-android");
  const dockDlLink = document.getElementById("dock-dl-link");
  if (isAndroid) {
    apkCard?.classList.add("is-recommended");
    if (recApk) recApk.hidden = false;
    if (dockDlLink && apkCard) dockDlLink.href = apkCard.href;
  } else if (isWindows) {
    winCard?.classList.add("is-recommended");
    if (recWin) recWin.hidden = false;
  }

  // --- 3. Sticky Topbar, Mobile Drawer & Mobile Quick Dock ---
  const topbar = document.getElementById("topbar");
  const mobileDock = document.getElementById("mobile-dock");
  const dockDismiss = document.getElementById("dock-dismiss");
  let dockDismissed = false;

  const syncScrollUI = () => {
    const y = window.scrollY;
    topbar?.classList.toggle("scrolled", y > 36);
    if (mobileDock && !dockDismissed) {
      mobileDock.hidden = y < 520;
    }
  };
  window.addEventListener("scroll", syncScrollUI, { passive: true });
  syncScrollUI();

  dockDismiss?.addEventListener("click", () => {
    dockDismissed = true;
    if (mobileDock) mobileDock.hidden = true;
  });

  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  const setDrawerOpen = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = !open;
    menuToggle?.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuToggle?.addEventListener("click", () => setDrawerOpen(true));
  drawerClose?.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer?.addEventListener("click", (e) => { if (e.target === mobileDrawer) setDrawerOpen(false); });
  mobileDrawer?.querySelectorAll(".drawer-nav a").forEach((a) => {
    a.addEventListener("click", () => setDrawerOpen(false));
  });

  // --- 4. Hero Time-of-Day + Weather Atmosphere Studio ---
  let weather = "clear";
  document.querySelectorAll(".atmo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.getAttribute("data-time-pick") || "day";
      document.body.setAttribute("data-time", t);
      document.querySelectorAll(".atmo-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  document.querySelectorAll(".weather-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      weather = btn.getAttribute("data-weather-pick") || "clear";
      document.body.setAttribute("data-weather", weather);
      document.querySelectorAll(".weather-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  // --- 5. Beta 0.63 Visual Spotlight Tabs ---
  const spotImg = document.getElementById("spotlight-img");
  const spotZoomBtn = document.getElementById("spotlight-zoom-btn");
  document.querySelectorAll(".spot-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-spot") || "weapons";
      const data = SPOTLIGHTS[key];
      if (!data) return;
      document.querySelectorAll(".spot-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set("spot-kicker", data.kicker);
      set("spot-title", data.title);
      set("spot-desc", data.desc);
      const bulletsEl = document.getElementById("spot-bullets");
      if (bulletsEl) bulletsEl.innerHTML = data.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      if (spotImg) {
        spotImg.style.opacity = "0.35";
        spotImg.src = data.img;
        spotImg.alt = data.title;
        spotImg.onload = () => { spotImg.style.opacity = "1"; };
      }
      if (spotZoomBtn) {
        spotZoomBtn.setAttribute("data-full", data.img);
        spotZoomBtn.setAttribute("data-caption", data.cap);
      }
    });
  });

  // --- 6. Interactive Weapon Cadence Timing Lab ---
  let activeWeaponKey = "katana";
  let lastSwingAt = 0;
  let labRaf = 0;

  const labStrikeBtn = document.getElementById("lab-strike-btn");
  const labReadout = document.getElementById("lab-weapon-readout");
  const labFill = document.getElementById("lab-cooldown-fill");
  const labStatus = document.getElementById("lab-cooldown-status");
  const labPopLayer = document.getElementById("lab-pop-layer");
  const labLastDmg = document.getElementById("lab-last-dmg");
  const labLastQuality = document.getElementById("lab-last-quality");
  const labLastCharge = document.getElementById("lab-last-charge");

  const updateLabMeter = () => {
    const w = WEAPONS[activeWeaponKey];
    if (!w || !labFill || !labStatus) return;
    const elapsed = (performance.now() - lastSwingAt) / 1000;
    const charge = lastSwingAt === 0 ? 1 : Math.min(1, Math.max(0, elapsed / w.cooldown));
    labFill.style.width = `${(charge * 100).toFixed(1)}%`;
    const isReady = charge >= 0.94;
    labFill.classList.toggle("ready", isReady);
    labStatus.textContent = isReady
      ? "Ready — 100% Power"
      : `Recovering... ${Math.round(charge * 100)}%`;
    if (charge < 1) {
      labRaf = requestAnimationFrame(updateLabMeter);
    } else {
      labRaf = 0;
    }
  };

  document.querySelectorAll(".weapon-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-weapon") || "katana";
      if (!WEAPONS[key]) return;
      activeWeaponKey = key;
      lastSwingAt = 0;
      if (labRaf) { cancelAnimationFrame(labRaf); labRaf = 0; }
      document.querySelectorAll(".weapon-chip").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-checked", active ? "true" : "false");
      });
      const w = WEAPONS[key];
      if (labReadout) labReadout.textContent = `${w.name} • Base ${w.baseDmg} dmg • ${w.cooldown.toFixed(2)}s recovery`;
      updateLabMeter();
    });
  });

  labStrikeBtn?.addEventListener("click", () => {
    const w = WEAPONS[activeWeaponKey];
    if (!w) return;
    const now = performance.now();
    const charge = lastSwingAt === 0 ? 1 : Math.min(1, Math.max(0.05, (now - lastSwingAt) / (w.cooldown * 1000)));
    lastSwingAt = now;
    // Exact Beta 0.63 quadratic curve: 0.20 + 0.80 * c^2 (>=0.94 snaps to 1.0)
    const scale = charge >= 0.94 ? 1.0 : (0.20 + 0.80 * charge * charge);
    const dmg = Math.max(1, Math.round(w.baseDmg * scale));
    const isFull = charge >= 0.94;

    if (labLastDmg) labLastDmg.textContent = `${dmg}`;
    if (labLastCharge) labLastCharge.textContent = `${Math.round(charge * 100)}%`;
    if (labLastQuality) labLastQuality.textContent = isFull ? "Full-power strike!" : "Weak early hit — wait a beat";

    if (labPopLayer) {
      const pop = document.createElement("span");
      pop.className = `dmg-pop ${isFull ? "full" : "weak"}`;
      pop.textContent = String(dmg);
      pop.style.left = `calc(50% + ${Math.round((Math.random() - 0.5) * 34)}px)`;
      labPopLayer.appendChild(pop);
      setTimeout(() => pop.remove(), 680);
    }

    labStrikeBtn.classList.add("hit");
    setTimeout(() => labStrikeBtn.classList.remove("hit"), 90);
    if (!labRaf) labRaf = requestAnimationFrame(updateLabMeter);
  });

  // --- 7. Biome Atlas & On-Demand Soundtrack Sampler ---
  const audio = new Audio();
  audio.preload = "none";
  audio.loop = true;
  audio.volume = 0.55;
  let activeBiomeKey = "meadow";
  let playingBiomeKey = "";

  const listenBtn = document.getElementById("listen-btn");
  const listenLbl = document.getElementById("listen-label");
  const progressFill = document.getElementById("track-progress-fill");
  const miniPlayer = document.getElementById("mini-player");
  const miniTrackName = document.getElementById("mini-track-name");
  const miniStopBtn = document.getElementById("mini-stop-btn");
  const miniPrevBtn = document.getElementById("mini-prev-btn");
  const miniNextBtn = document.getElementById("mini-next-btn");
  const atlasCard = document.getElementById("atlas-card");
  const biomeImg = document.getElementById("biome-img");
  const postcardBtn = document.getElementById("biome-postcard-btn");

  const updateAudioUI = () => {
    const isPlayingActive = !audio.paused && playingBiomeKey === activeBiomeKey;
    listenBtn?.classList.toggle("is-playing", isPlayingActive);
    listenBtn?.setAttribute("aria-pressed", isPlayingActive ? "true" : "false");
    if (listenLbl) listenLbl.textContent = isPlayingActive ? "Pause" : "Listen";
    if (miniPlayer) miniPlayer.hidden = audio.paused || !playingBiomeKey;
    if (miniTrackName && playingBiomeKey && BIOMES[playingBiomeKey]) {
      miniTrackName.textContent = BIOMES[playingBiomeKey].rawTrack;
    }
  };

  const playBiomeTrack = async (key) => {
    const info = BIOMES[key];
    if (!info) return;
    if (playingBiomeKey !== key) {
      audio.src = info.audio;
      playingBiomeKey = key;
    }
    try {
      await audio.play();
    } catch {
      playingBiomeKey = "";
    }
    updateAudioUI();
  };

  const selectBiome = (key, autoSwitchAudio) => {
    const info = BIOMES[key];
    if (!info || !atlasCard) return;
    activeBiomeKey = key;
    document.querySelectorAll(".atlas-tab").forEach((t) => {
      const active = (t.getAttribute("data-biome") || "") === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    atlasCard.setAttribute("data-tone", key);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("biome-kicker", info.kicker);
    set("biome-title", info.title);
    set("biome-desc", info.desc);
    set("biome-track", info.track);
    set("biome-artist", info.artist);
    set("biome-note", info.note);
    const tagsEl = document.getElementById("biome-tags");
    if (tagsEl) tagsEl.innerHTML = info.tags.map((tg) => `<span>${escapeHtml(tg)}</span>`).join("");
    const prepEl = document.getElementById("biome-prep");
    if (prepEl) prepEl.innerHTML = info.prep.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    if (biomeImg) {
      biomeImg.style.opacity = "0.35";
      biomeImg.src = info.img;
      biomeImg.alt = `${info.title} in-game view`;
      biomeImg.onload = () => { biomeImg.style.opacity = "1"; };
    }
    if (postcardBtn) {
      postcardBtn.setAttribute("data-full", info.img);
      postcardBtn.setAttribute("data-caption", info.cap);
    }
    if (progressFill) progressFill.style.width = "0%";
    if (autoSwitchAudio && !audio.paused && playingBiomeKey && playingBiomeKey !== key) {
      playBiomeTrack(key);
    } else {
      updateAudioUI();
    }
  };

  const stepBiomeTrack = (delta) => {
    const cur = BIOME_ORDER.indexOf(playingBiomeKey || activeBiomeKey);
    const nextKey = BIOME_ORDER[(cur + delta + BIOME_ORDER.length) % BIOME_ORDER.length];
    selectBiome(nextKey, false);
    playBiomeTrack(nextKey);
  };

  listenBtn?.addEventListener("click", () => {
    if (!audio.paused && playingBiomeKey === activeBiomeKey) {
      audio.pause();
      updateAudioUI();
    } else {
      playBiomeTrack(activeBiomeKey);
    }
  });
  miniStopBtn?.addEventListener("click", () => { audio.pause(); updateAudioUI(); });
  miniPrevBtn?.addEventListener("click", () => stepBiomeTrack(-1));
  miniNextBtn?.addEventListener("click", () => stepBiomeTrack(1));
  audio.addEventListener("timeupdate", () => {
    if (!progressFill) return;
    const pct = audio.duration > 0 && playingBiomeKey === activeBiomeKey
      ? Math.min(100, (audio.currentTime / audio.duration) * 100)
      : 0;
    progressFill.style.width = `${pct.toFixed(1)}%`;
  });
  audio.addEventListener("pause", updateAudioUI);
  audio.addEventListener("play", updateAudioUI);

  document.querySelectorAll(".atlas-tab").forEach((tab) => {
    tab.addEventListener("click", () => selectBiome(tab.getAttribute("data-biome") || "meadow", true));
  });

  // --- 8. Filterable & Searchable Campfire Kitchen ---
  let dishFilter = "all";
  const dishSearch = document.getElementById("dish-search");
  const dishItems = Array.from(document.querySelectorAll("#dish-list li"));
  const dishEmpty = document.getElementById("dish-empty");

  const filterDishes = () => {
    const q = (dishSearch?.value || "").trim().toLowerCase();
    let shown = 0;
    for (const li of dishItems) {
      const cats = (li.getAttribute("data-cat") || "").split(/\s+/);
      const hay = (li.getAttribute("data-search") || "") + " " + (li.textContent || "").toLowerCase();
      const matchCat = dishFilter === "all" || cats.includes(dishFilter);
      const matchQ = !q || hay.includes(q);
      const visible = matchCat && matchQ;
      li.hidden = !visible;
      if (visible) shown += 1;
    }
    if (dishEmpty) dishEmpty.hidden = shown > 0;
  };

  document.querySelectorAll("[data-dish-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dishFilter = btn.getAttribute("data-dish-filter") || "all";
      document.querySelectorAll("[data-dish-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      filterDishes();
    });
  });
  dishSearch?.addEventListener("input", filterDishes);

  // --- 9. Signpost Field Guide Tabs & Strict PC vs Mobile Toggle ---
  document.querySelectorAll(".guide-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-guide-tab") || "controls";
      document.querySelectorAll(".guide-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      ["controls", "wildlife", "tips"].forEach((id) => {
        const pane = document.getElementById(`guide-pane-${id}`);
        if (pane) pane.hidden = target !== id;
      });
    });
  });

  document.querySelectorAll(".ctrl-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-ctrl") || "pc";
      document.querySelectorAll(".ctrl-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      const pcPane = document.getElementById("pane-pc");
      const mobPane = document.getElementById("pane-mobile");
      if (pcPane) pcPane.hidden = mode !== "pc";
      if (mobPane) mobPane.hidden = mode !== "mobile";
    });
  });
  // Auto-select Mobile controls tab on Android/touch phones
  if (isAndroid) {
    document.querySelector('.ctrl-btn[data-ctrl="mobile"]')?.click();
  }

  // --- 10. Checksum Copy Buttons ---
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      if (!val) return;
      const prev = btn.textContent;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = "Copied!";
      } catch {
        btn.textContent = val.slice(0, 12) + "...";
      }
      setTimeout(() => { btn.textContent = prev; }, 1800);
    });
  });

  // --- 11. Filterable Gallery & Touch-Swipe Lightbox ---
  const allGalleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  let visibleGalleryItems = allGalleryItems.slice();

  document.querySelectorAll("[data-gal-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-gal-filter") || "all";
      document.querySelectorAll("[data-gal-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      visibleGalleryItems = [];
      for (const item of allGalleryItems) {
        const cats = (item.getAttribute("data-gcat") || "").split(/\s+/);
        const show = f === "all" || cats.includes(f);
        item.hidden = !show;
        if (show) visibleGalleryItems.push(item);
      }
    });
  });

  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeIdx = 0;
  let singleMode = false;

  const openSingleLightbox = (src, caption, altText) => {
    if (!lb || !lbImg || !lbCap) return;
    singleMode = true;
    lbImg.src = src;
    lbImg.alt = altText || "";
    lbCap.textContent = caption || "";
    if (lbPrev) lbPrev.style.display = "none";
    if (lbNext) lbNext.style.display = "none";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const showShot = (idx) => {
    if (!visibleGalleryItems.length || !lb || !lbImg || !lbCap) return;
    singleMode = false;
    if (lbPrev) lbPrev.style.display = "";
    if (lbNext) lbNext.style.display = "";
    activeIdx = (idx + visibleGalleryItems.length) % visibleGalleryItems.length;
    const el = visibleGalleryItems[activeIdx];
    lbImg.src = el.getAttribute("data-full") || "";
    lbImg.alt = el.querySelector("img")?.alt || "";
    lbCap.textContent = el.getAttribute("data-caption") || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLb = () => {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  };

  allGalleryItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = visibleGalleryItems.indexOf(btn);
      showShot(idx >= 0 ? idx : 0);
    });
  });
  postcardBtn?.addEventListener("click", () => {
    openSingleLightbox(postcardBtn.getAttribute("data-full") || "", postcardBtn.getAttribute("data-caption") || "", biomeImg?.alt || "");
  });
  spotZoomBtn?.addEventListener("click", () => {
    openSingleLightbox(spotZoomBtn.getAttribute("data-full") || "", spotZoomBtn.getAttribute("data-caption") || "", spotImg?.alt || "");
  });
  document.getElementById("lightbox-close")?.addEventListener("click", closeLb);
  lbPrev?.addEventListener("click", () => { if (!singleMode) showShot(activeIdx - 1); });
  lbNext?.addEventListener("click", () => { if (!singleMode) showShot(activeIdx + 1); });
  lb?.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  let touchStartX = 0;
  lb?.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0]?.clientX || 0; }, { passive: true });
  lb?.addEventListener("touchend", (e) => {
    if (singleMode) return;
    const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) > 48) showShot(activeIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb && !lb.hidden) closeLb();
      if (mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false);
    }
    if (!lb || lb.hidden || singleMode) return;
    if (e.key === "ArrowLeft") showShot(activeIdx - 1);
    if (e.key === "ArrowRight") showShot(activeIdx + 1);
  });

  // --- 12. Live GitHub Release Sync ---
  const syncReleaseData = async () => {
    let manifest = null;
    try {
      const res = await fetch(`${MANIFEST_URL}?cb=${Date.now()}`, { cache: "no-store" });
      if (res.ok) manifest = await res.json();
    } catch {
      manifest = null;
    }

    if (manifest && manifest.version) {
      const ver = String(manifest.version);
      ["nav-version-pill", "hero-version-label", "changelog-version", "footer-version", "dock-version"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = ver;
      });
      const codeEl = document.getElementById("build-code-text");
      if (codeEl && manifest.version_code) codeEl.textContent = `Code ${manifest.version_code}`;

      const apkMeta = document.getElementById("apk-meta-text");
      if (apkCard && manifest.apk_url) {
        apkCard.href = manifest.apk_url;
        if (isAndroid && dockDlLink) dockDlLink.href = manifest.apk_url;
      }
      if (apkMeta) {
        const sz = formatBytes(manifest.apk_bytes);
        apkMeta.textContent = sz ? `Direct Installer (.apk) • ${sz}` : `Direct Installer (.apk) • ${ver}`;
      }

      const pckLink = document.getElementById("link-pc-patch");
      if (pckLink && manifest.pck_url) {
        pckLink.href = manifest.pck_url;
        const pckSz = formatBytes(manifest.pck_bytes);
        if (pckSz) pckLink.textContent = `Existing PC Player? Update Pack (${pckSz})`;
      }

      const apkCopy = document.getElementById("copy-apk-sha");
      if (apkCopy && manifest.apk_sha256) {
        apkCopy.setAttribute("data-copy", String(manifest.apk_sha256));
        apkCopy.hidden = false;
      }
      const pckCopy = document.getElementById("copy-pck-sha");
      if (pckCopy && manifest.pck_sha256) {
        pckCopy.setAttribute("data-copy", String(manifest.pck_sha256));
        pckCopy.hidden = false;
      }

      const items = splitChangelog(manifest.changelog);
      const clList = document.getElementById("changelog-list");
      const clStatus = document.getElementById("changelog-status");
      if (clList && items.length > 0) {
        clList.innerHTML = items.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
        if (clStatus) clStatus.textContent = `Live release notes for ${ver} from GitHub.`;
      }
    }

    try {
      const rRes = await fetch(RELEASES_URL, { headers: { Accept: "application/vnd.github+json" } });
      if (!rRes.ok) return;
      const releases = await rRes.json();
      if (!Array.isArray(releases) || releases.length === 0) return;

      const winMeta = document.getElementById("win-meta-text");
      for (const rel of releases) {
        const wa = (rel.assets || []).find((a) => /windows.*\.zip$/i.test(String(a.name || "")));
        if (wa && winCard) {
          winCard.href = wa.browser_download_url;
          const wsz = formatBytes(wa.size);
          if (winMeta) winMeta.textContent = wsz ? `Full PC Package (.zip) • ${wsz}` : "Full PC Package (.zip) • Unzip & Play";
          break;
        }
      }

      const histEl = document.getElementById("release-history");
      if (histEl) {
        histEl.innerHTML = releases
          .slice(0, 6)
          .map((rel, idx) => {
            const label = String(rel.name || rel.tag_name || "").replace(/^Whispering Valley\s+/i, "");
            const dateStr = rel.published_at ? new Date(rel.published_at).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "";
            const badge = idx === 0 ? `<span class="rel-tag current">Latest</span>` : `<span class="rel-tag">${escapeHtml(dateStr || "Release")}</span>`;
            return `<a class="release-row" href="${escapeHtml(rel.html_url)}" target="_blank" rel="noopener"><span class="rel-name">${escapeHtml(label)}</span>${badge}</a>`;
          })
          .join("");
      }
    } catch {
      // Keep baked-in Beta 0.63 fallback
    }
  };
  syncReleaseData();

  // --- 13. Hero-Visibility-Gated Ultra-Lightweight Weather Canvas ---
  const canvas = document.getElementById("weather-canvas");
  const heroEl = document.getElementById("top");
  let heroVisible = true;
  let rafId = 0;

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (ctx) {
      let w = 0;
      let h = 0;
      const isCompact = window.innerWidth < 680;
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
        w = canvas.offsetWidth || window.innerWidth;
        h = canvas.offsetHeight || 700;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize, { passive: true });

      const fireflies = Array.from({ length: isCompact ? 12 : 20 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1.2 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.22, vy: -0.08 - Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2
      }));
      const raindrops = Array.from({ length: isCompact ? 42 : 68 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        len: 12 + Math.random() * 12, speed: 9 + Math.random() * 6
      }));
      const flakes = Array.from({ length: isCompact ? 28 : 48 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1.4 + Math.random() * 2.2, speed: 0.7 + Math.random() * 1.0,
        phase: Math.random() * Math.PI * 2
      }));

      let lastFrame = 0;
      const draw = (t) => {
        rafId = 0;
        if (perfMode === "lite" || !heroVisible || document.hidden) return;
        // Gentle 30fps cap for low GPU/battery draw on older laptops & phones
        if (t - lastFrame >= 32) {
          lastFrame = t;
          ctx.clearRect(0, 0, w, h);
          if (weather === "clear") {
            for (const m of fireflies) {
              m.x += m.vx + Math.sin(t * 0.0007 + m.phase) * 0.14;
              m.y += m.vy;
              if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
              if (m.x < -10) m.x = w + 10;
              if (m.x > w + 10) m.x = -10;
              const alpha = 0.24 + 0.44 * (0.5 + 0.5 * Math.sin(t * 0.0018 + m.phase));
              ctx.fillStyle = `rgba(248, 214, 126, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (weather === "rain") {
            ctx.strokeStyle = "rgba(182, 216, 240, 0.34)";
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            for (const r of raindrops) {
              ctx.moveTo(r.x, r.y);
              ctx.lineTo(r.x - r.len * 0.22, r.y + r.len);
              r.x -= r.speed * 0.22;
              r.y += r.speed;
              if (r.y > h + 14 || r.x < -16) { r.y = -14; r.x = Math.random() * (w + 60); }
            }
            ctx.stroke();
          } else {
            ctx.fillStyle = "rgba(236, 246, 255, 0.72)";
            for (const f of flakes) {
              f.x += Math.sin(t * 0.0009 + f.phase) * 0.42 - 0.16;
              f.y += f.speed;
              if (f.y > h + 10) { f.y = -10; f.x = Math.random() * (w + 30); }
              if (f.x < -10) f.x = w + 10;
              ctx.beginPath();
              ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        rafId = requestAnimationFrame(draw);
      };

      syncCanvasRunState = () => {
        if (perfMode === "lite" || !heroVisible || document.hidden) {
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          ctx.clearRect(0, 0, w, h);
        } else if (!rafId) {
          rafId = requestAnimationFrame(draw);
        }
      };

      if (heroEl && "IntersectionObserver" in window) {
        const heroIO = new IntersectionObserver((entries) => {
          heroVisible = Boolean(entries[0]?.isIntersecting);
          syncCanvasRunState();
        }, { threshold: 0.02 });
        heroIO.observe(heroEl);
      }
      document.addEventListener("visibilitychange", syncCanvasRunState);
    }
  }

  applyPerfMode(perfMode, false);
})();
