(() => {
  const REPO = "swlegacygroup/Mutiplayer";
  const MANIFEST_URL = `https://raw.githubusercontent.com/${REPO}/main/apk_release.json`;
  const RELEASES_URL = `https://api.github.com/repos/${REPO}/releases?per_page=6`;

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
      cap: "Wildflower Meadow — sunlit plains where your homestead begins.",
    },
    woods: {
      kicker: "Deep Canopy",
      title: "Whispering Woods & Jungle",
      desc: "Shaded pine canopies and lush emerald clearings rich in sturdy timber, roaming wildlife, and overgrown abandoned buildings waiting far from your homestead clearing.",
      tags: ["Rich Timber", "Wild Herbs", "Abandoned Homesteads", "Wildlife Trails"],
      prep: [
        "Sturdy axe for dense forest and jungle timber",
        "Trail rations or berry packs for long walks",
        "Lit torch for shaded canopies and ruins"
      ],
      track: "“Forest”",
      rawTrack: "Forest",
      artist: "by symphony • Public Domain",
      note: "Pairs with “Snowfall” by Kistol in birch groves as the leaves turn gold.",
      img: "images/biomes/woods.jpg",
      audio: "audio/forest.mp3",
      cap: "Whispering Woods & Emerald Jungle — rich timberland and wild clearings.",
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
      cap: "Sakura Grove — quiet pink blossom sanctuary beyond the homeland.",
    },
    highlands: {
      kicker: "Elevated Stone",
      title: "Crystal Highlands",
      desc: "Windswept ridges, gleaming mineral outcrops, and Stonepeak Quarry ruins. Bring sturdy tools and hearty trail rations for long hauls back to your workshop.",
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
      cap: "Crystal Highlands — rocky ridges, mineral veins, and faraway ruins.",
    },
    coast: {
      kicker: "Open Waters",
      title: "Azure Coast & Sea",
      desc: "Turquoise shallows, sandy coves, and wide sailing waters linking outer islands and faraway sea vaults. Cast a fishing line from shore or launch a wooden boat with friends.",
      tags: ["Fishing Coves", "Co-op Boating", "Coastal Ruins", "Sea Vaults"],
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
      cap: "Azure Coast & Sea — turquoise shallows and wide sailing waters.",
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
      cap: "Frostpeak Tundra — snowy forests and brisk hearth-side survival.",
    },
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

  // Sticky topbar tint
  const topbar = document.getElementById("topbar");
  const syncTopbar = () => topbar?.classList.toggle("scrolled", window.scrollY > 36);
  window.addEventListener("scroll", syncTopbar, { passive: true });
  syncTopbar();

  // On-demand calm soundtrack sampler (never auto-plays!)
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

  const pauseTrack = () => {
    audio.pause();
    updateAudioUI();
  };

  listenBtn?.addEventListener("click", () => {
    if (!audio.paused && playingBiomeKey === activeBiomeKey) pauseTrack();
    else playBiomeTrack(activeBiomeKey);
  });
  miniStopBtn?.addEventListener("click", pauseTrack);
  audio.addEventListener("timeupdate", () => {
    if (!progressFill) return;
    const pct = audio.duration > 0 && playingBiomeKey === activeBiomeKey
      ? Math.min(100, (audio.currentTime / audio.duration) * 100)
      : 0;
    progressFill.style.width = `${pct.toFixed(1)}%`;
  });
  audio.addEventListener("pause", updateAudioUI);
  audio.addEventListener("play", updateAudioUI);

  // Interactive Biome Atlas with Real In-Game Postcards
  const atlasCard = document.getElementById("atlas-card");
  const biomeImg = document.getElementById("biome-img");
  const postcardBtn = document.getElementById("biome-postcard-btn");

  document.querySelectorAll(".atlas-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-biome") || "meadow";
      const info = BIOMES[key];
      if (!info || !atlasCard) return;
      activeBiomeKey = key;
      document.querySelectorAll(".atlas-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      atlasCard.setAttribute("data-tone", key);
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      set("biome-kicker", info.kicker);
      set("biome-title", info.title);
      set("biome-desc", info.desc);
      set("biome-track", info.track);
      set("biome-artist", info.artist);
      set("biome-note", info.note);
      const tagsEl = document.getElementById("biome-tags");
      if (tagsEl) tagsEl.innerHTML = info.tags.map((tg) => `<span>${escapeHtml(tg)}</span>`).join("");
      const prepEl = document.getElementById("biome-prep");
      if (prepEl && Array.isArray(info.prep)) {
        prepEl.innerHTML = info.prep.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
      }

      if (biomeImg) {
        biomeImg.style.opacity = "0.25";
        biomeImg.src = info.img;
        biomeImg.alt = `${info.title} in-game view`;
        biomeImg.onload = () => { biomeImg.style.opacity = "1"; };
      }
      if (postcardBtn) {
        postcardBtn.setAttribute("data-full", info.img);
        postcardBtn.setAttribute("data-caption", info.cap);
      }
      if (progressFill) progressFill.style.width = "0%";
      if (!audio.paused && playingBiomeKey && playingBiomeKey !== key) {
        playBiomeTrack(key);
      } else {
        updateAudioUI();
      }
    });
  });

  // Field Guide Signpost: Controls vs Cozy Tips tabs + strict PC vs Mobile toggle
  document.querySelectorAll(".guide-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-guide-tab") || "controls";
      document.querySelectorAll(".guide-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      const ctrlPane = document.getElementById("guide-pane-controls");
      const tipsPane = document.getElementById("guide-pane-tips");
      if (ctrlPane) ctrlPane.hidden = target !== "controls";
      if (tipsPane) tipsPane.hidden = target !== "tips";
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

  // Checksum copy buttons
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

  // Live GitHub Release Sync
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
      ["nav-version-pill", "hero-version-label", "changelog-version", "footer-version"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = ver;
      });
      const codeEl = document.getElementById("build-code-text");
      if (codeEl && manifest.version_code) codeEl.textContent = `Code ${manifest.version_code}`;

      const apkBtn = document.getElementById("btn-dl-android");
      const apkMeta = document.getElementById("apk-meta-text");
      if (apkBtn && manifest.apk_url) apkBtn.href = manifest.apk_url;
      if (apkMeta) {
        const sz = formatBytes(manifest.apk_bytes);
        apkMeta.textContent = sz ? `Direct Installer (.apk) • ${sz}` : "Direct Installer (.apk) • Latest";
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

      const winBtn = document.getElementById("btn-dl-windows");
      const winMeta = document.getElementById("win-meta-text");
      for (const rel of releases) {
        const wa = (rel.assets || []).find((a) => /windows.*\.zip$/i.test(String(a.name || "")));
        if (wa && winBtn) {
          winBtn.href = wa.browser_download_url;
          const wsz = formatBytes(wa.size);
          if (winMeta) winMeta.textContent = wsz ? `Full PC Package (.zip) • ${wsz}` : "Full PC Package (.zip) • Unzip & Play";
          break;
        }
      }

      const histEl = document.getElementById("release-history");
      if (histEl) {
        histEl.innerHTML = releases
          .slice(0, 5)
          .map((rel, idx) => {
            const label = String(rel.name || rel.tag_name || "").replace(/^Whispering Valley\s+/i, "");
            const dateStr = rel.published_at ? new Date(rel.published_at).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "";
            const badge = idx === 0 ? `<span class="rel-tag current">Latest</span>` : `<span class="rel-tag">${escapeHtml(dateStr || "Release")}</span>`;
            return `<a class="release-row" href="${escapeHtml(rel.html_url)}" target="_blank" rel="noopener"><span class="rel-name">${escapeHtml(label)}</span>${badge}</a>`;
          })
          .join("");
      }
    } catch {
      // Keep graceful static fallback
    }
  };
  syncReleaseData();

  // Screenshot Lightbox (works on gallery items AND Atlas biome postcard!)
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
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
    if (!galleryItems.length || !lb || !lbImg || !lbCap) return;
    singleMode = false;
    if (lbPrev) lbPrev.style.display = "";
    if (lbNext) lbNext.style.display = "";
    activeIdx = (idx + galleryItems.length) % galleryItems.length;
    const el = galleryItems[activeIdx];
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

  galleryItems.forEach((btn, i) => btn.addEventListener("click", () => showShot(i)));
  postcardBtn?.addEventListener("click", () => {
    openSingleLightbox(
      postcardBtn.getAttribute("data-full") || "",
      postcardBtn.getAttribute("data-caption") || "",
      biomeImg?.alt || ""
    );
  });
  document.getElementById("lightbox-close")?.addEventListener("click", closeLb);
  lbPrev?.addEventListener("click", () => { if (!singleMode) showShot(activeIdx - 1); });
  lbNext?.addEventListener("click", () => { if (!singleMode) showShot(activeIdx + 1); });
  lb?.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  window.addEventListener("keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (!singleMode && e.key === "ArrowLeft") showShot(activeIdx - 1);
    if (!singleMode && e.key === "ArrowRight") showShot(activeIdx + 1);
  });

  // Subtle scroll-reveal entrance (respects reduced-motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revTargets = document.querySelectorAll(".feature-card, .step-card, .atlas-card, .parchment-card, .signpost-wrap, .faq-item, .gallery-item, .roadmap-step");
    revTargets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revTargets.forEach((el) => io.observe(el));
  }

  // Living Hero Weather Particles (Clear fireflies | Gentle rain | Soft snow)
  const canvas = document.getElementById("weather-canvas");
  let weather = "clear";

  document.querySelectorAll(".weather-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      weather = btn.getAttribute("data-weather-pick") || "clear";
      document.body.setAttribute("data-weather", weather);
      document.querySelectorAll(".weather-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let w = 0, h = 0;
      const resize = () => {
        w = canvas.width = canvas.offsetWidth || window.innerWidth;
        h = canvas.height = canvas.offsetHeight || 720;
      };
      resize();
      window.addEventListener("resize", resize, { passive: true });

      const fireflies = Array.from({ length: 24 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1.2 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.24, vy: -0.08 - Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
      const raindrops = Array.from({ length: 90 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        len: 12 + Math.random() * 14, speed: 9 + Math.random() * 7,
      }));
      const flakes = Array.from({ length: 65 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1.4 + Math.random() * 2.6, speed: 0.7 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      }));

      let rafId = 0;
      const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        if (weather === "clear") {
          for (const m of fireflies) {
            m.x += m.vx + Math.sin(t * 0.0007 + m.phase) * 0.14;
            m.y += m.vy;
            if (m.y < -12) { m.y = h + 10; m.x = Math.random() * w; }
            if (m.x < -12) m.x = w + 10;
            if (m.x > w + 12) m.x = -10;
            const alpha = 0.24 + 0.44 * (0.5 + 0.5 * Math.sin(t * 0.0018 + m.phase));
            ctx.beginPath();
            ctx.fillStyle = `rgba(248, 214, 126, ${alpha.toFixed(3)})`;
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (weather === "rain") {
          ctx.strokeStyle = "rgba(182, 216, 240, 0.34)";
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          for (const r of raindrops) {
            ctx.moveTo(r.x, r.y);
            ctx.lineTo(r.x - r.len * 0.22, r.y + r.len);
            r.x -= r.speed * 0.22;
            r.y += r.speed;
            if (r.y > h + 16 || r.x < -20) { r.y = -20; r.x = Math.random() * (w + 80); }
          }
          ctx.stroke();
        } else {
          for (const f of flakes) {
            f.x += Math.sin(t * 0.0009 + f.phase) * 0.45 - 0.18;
            f.y += f.speed;
            if (f.y > h + 10) { f.y = -10; f.x = Math.random() * (w + 40); }
            if (f.x < -10) f.x = w + 10;
            ctx.beginPath();
            ctx.fillStyle = "rgba(236, 246, 255, 0.72)";
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        rafId = requestAnimationFrame(draw);
      };
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) cancelAnimationFrame(rafId);
        else rafId = requestAnimationFrame(draw);
      });
      rafId = requestAnimationFrame(draw);
    }
  }
})();
