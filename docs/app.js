(() => {
  const REPO = "swlegacygroup/Mutiplayer";
  const MANIFEST_URL = `https://raw.githubusercontent.com/${REPO}/main/apk_release.json`;
  const RELEASES_URL = `https://api.github.com/repos/${REPO}/releases?per_page=6`;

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
    const parts = cleaned
      .split(/;\s+|(?<=[.!])\s+/)
      .map((p) => p.replace(/^and\s+/i, "").trim())
      .filter((p) => p.length > 8);
    return parts.map((p) => {
      const cap = p.charAt(0).toUpperCase() + p.slice(1);
      return /[.!]$/.test(cap) ? cap : `${cap}.`;
    });
  };

  // Sticky topbar tint
  const topbar = document.getElementById("topbar");
  const syncTopbar = () => {
    if (!topbar) return;
    topbar.classList.toggle("scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", syncTopbar, { passive: true });
  syncTopbar();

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
      setTimeout(() => {
        btn.textContent = prev;
      }, 1800);
    });
  });

  // Live GitHub release sync (gracefully keeps static Beta 0.44 fallback if offline)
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
      const navPill = document.getElementById("nav-version-pill");
      const heroVer = document.getElementById("hero-version-label");
      const clVer = document.getElementById("changelog-version");
      const footVer = document.getElementById("footer-version");
      const codeEl = document.getElementById("build-code-text");
      if (navPill) navPill.textContent = ver;
      if (heroVer) heroVer.textContent = ver;
      if (clVer) clVer.textContent = ver;
      if (footVer) footVer.textContent = ver;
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

      const clList = document.getElementById("changelog-list");
      const clStatus = document.getElementById("changelog-status");
      const items = splitChangelog(manifest.changelog);
      if (clList && items.length > 0) {
        clList.innerHTML = items.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
        if (clStatus) clStatus.textContent = `Live release notes for ${ver} from GitHub.`;
      }
    }

    // Fetch recent releases to keep Windows full .zip URL and release archive fresh
    try {
      const rRes = await fetch(RELEASES_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!rRes.ok) return;
      const releases = await rRes.json();
      if (!Array.isArray(releases) || releases.length === 0) return;

      const latest = releases[0];
      const assets = Array.isArray(latest.assets) ? latest.assets : [];
      const winAsset = assets.find((a) => /windows.*\.zip$/i.test(String(a.name || "")));
      const apkAsset = assets.find((a) => /\.apk$/i.test(String(a.name || "")));

      const winBtn = document.getElementById("btn-dl-windows");
      const winMeta = document.getElementById("win-meta-text");
      if (winBtn && winAsset && winAsset.browser_download_url) {
        winBtn.href = winAsset.browser_download_url;
        const wsz = formatBytes(winAsset.size);
        if (winMeta) winMeta.textContent = wsz ? `Full PC Package (.zip) • ${wsz}` : "Full PC Package (.zip) • Unzip & Play";
      } else {
        // Fallback: look for the newest release that includes a Windows .zip
        for (const rel of releases) {
          const wa = (rel.assets || []).find((a) => /windows.*\.zip$/i.test(String(a.name || "")));
          if (wa && winBtn) {
            winBtn.href = wa.browser_download_url;
            const wsz = formatBytes(wa.size);
            if (winMeta) winMeta.textContent = wsz ? `Full PC Package (.zip) • ${wsz} (auto-updates)` : "Full PC Package (.zip) • Auto-updates";
            break;
          }
        }
      }

      const apkBtn = document.getElementById("btn-dl-android");
      const apkMeta = document.getElementById("apk-meta-text");
      if (apkBtn && apkAsset && apkAsset.browser_download_url) {
        apkBtn.href = apkAsset.browser_download_url;
        const asz = formatBytes(apkAsset.size);
        if (apkMeta && asz) apkMeta.textContent = `Direct Installer (.apk) • ${asz}`;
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
      // Keep clean fallback cards
    }
  };
  syncReleaseData();

  // Screenshot Lightbox
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeIdx = 0;

  const showShot = (idx) => {
    if (!items.length || !lb || !lbImg || !lbCap) return;
    activeIdx = (idx + items.length) % items.length;
    const el = items[activeIdx];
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

  items.forEach((btn, i) => btn.addEventListener("click", () => showShot(i)));
  lbClose?.addEventListener("click", closeLb);
  lbPrev?.addEventListener("click", () => showShot(activeIdx - 1));
  lbNext?.addEventListener("click", () => showShot(activeIdx + 1));
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  window.addEventListener("keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showShot(activeIdx - 1);
    if (e.key === "ArrowRight") showShot(activeIdx + 1);
  });

  // Gentle floating dusk fireflies (lightweight, disabled under reduced-motion)
  const canvas = document.getElementById("firefly-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let w = 0;
      let h = 0;
      const resize = () => {
        w = canvas.width = canvas.offsetWidth || window.innerWidth;
        h = canvas.height = canvas.offsetHeight || 680;
      };
      resize();
      window.addEventListener("resize", resize, { passive: true });

      const count = 24;
      const motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -0.08 - Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
      }));

      let rafId = 0;
      const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        for (const m of motes) {
          m.x += m.vx + Math.sin(t * 0.0007 + m.phase) * 0.12;
          m.y += m.vy;
          if (m.y < -12) {
            m.y = h + 10;
            m.x = Math.random() * w;
          }
          if (m.x < -12) m.x = w + 10;
          if (m.x > w + 12) m.x = -10;
          const alpha = 0.22 + 0.42 * (0.5 + 0.5 * Math.sin(t * 0.0018 + m.phase));
          ctx.beginPath();
          ctx.fillStyle = `rgba(248, 214, 126, ${alpha.toFixed(3)})`;
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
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
