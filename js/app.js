/* ============================================================
   Nongice — app.js  (one-page "about me")
   vanilla JS · no dependencies · runs fully local
   sections: profile render · presence · links · about modal
             background video · votes/views · music dock
   ============================================================ */
(() => {
  "use strict";

  const P = window.PROFILE || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));

  const externalAttrs = (url) =>
    /^https?:/i.test(String(url || "")) ? ' target="_blank" rel="noopener noreferrer"' : "";

  const readStore = (key) => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const writeStore = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) { /* storage blocked */ }
  };

  /* ---------- icons ---------- */
  const svg = (inner) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const ICONS = {
    tiktok: svg(`<path d="M14 4v9.2a4.3 4.3 0 1 1-4.3-4.3"/><path d="M14 4a5 5 0 0 0 5 5"/>`),
    youtube: svg(`<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M11 9.6 15 12l-4 2.4z" fill="currentColor" stroke="none"/>`),
    discord: svg(`<path d="M8.2 17.2c-2.6-.8-4.4-2.9-4-5.8.5-3.4 2.6-6 4.2-6.9l.5 1.1a13.5 13.5 0 0 1 6.2 0l.5-1.1c1.6.9 3.7 3.5 4.2 6.9.4 2.9-1.4 5-4 5.8l-.9-1.7c-.9.3-1.9.5-2.9.5s-2-.2-2.9-.5z"/><circle cx="9.3" cy="12.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.7" cy="12.3" r="1.1" fill="currentColor" stroke="none"/>`),
    github: svg(`<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5.2v-3.4a3 3 0 0 0-.9-2.3c3-.3 6.2-1.5 6.2-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.4 0C6.3.8 5.2 1.1 5.2 1.1a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.7 8.3c0 5.1 3.2 6.3 6.2 6.6a3 3 0 0 0-.9 2.3V21"/>`),
    mail: svg(`<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/>`),
    instagram: svg(`<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.4"/><circle cx="16.9" cy="7.1" r=".7" fill="currentColor" stroke="none"/>`),
    x: svg(`<path d="M5 5l14 14M19 5 5 19"/>`),
    link: svg(`<path d="M10 13a5 5 0 0 0 7.1 0l1.8-1.8a5 5 0 0 0-7.1-7.1L11 4.9"/><path d="M14 11a5 5 0 0 0-7.1 0l-1.8 1.8a5 5 0 0 0 7.1 7.1L13 19.1"/>`),
    arrow: svg(`<path d="M7 17 17 7M9 7h8v8"/>`),
    play: svg(`<path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>`),
    pause: svg(`<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>`),
    prev: svg(`<path d="M6.5 5.5v13" stroke-width="2.2"/><path d="M18.5 6.2v11.6L9.6 12z" fill="currentColor" stroke="none"/>`),
    next: svg(`<path d="M17.5 5.5v13" stroke-width="2.2"/><path d="M5.5 6.2v11.6L14.4 12z" fill="currentColor" stroke="none"/>`),
    copy: svg(`<rect x="9" y="9" width="10" height="10" rx="2.5"/><path d="M5.5 15V6.5A2 2 0 0 1 7.5 4.5H15"/>`),
    check: svg(`<path d="m5 12.5 4.5 4.5L20 7"/>`),
    close: svg(`<path d="M6 6l12 12M18 6 6 18"/>`),
    sparkles: svg(`<path d="M12 3.5v3.8M12 16.7v3.8M3.5 12h3.8M16.7 12h3.8M6.2 6.2l2.7 2.7M15.1 15.1l2.7 2.7M17.8 6.2l-2.7 2.7M8.9 15.1l-2.7 2.7"/>`),
    headset: svg(`<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="3" y="13" width="4.2" height="6.2" rx="2.1"/><rect x="16.8" y="13" width="4.2" height="6.2" rx="2.1"/>`),
    shield: svg(`<path d="M12 3.5 19 6v5.6c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6z"/><path d="m9 12 2 2 4-4"/>`),
    bolt: svg(`<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>`),
    gem: svg(`<path d="M7.2 4.5h9.6L21 9.6 12 20 3 9.6z"/><path d="M3 9.6h18M9.4 4.5 8.2 9.6 12 20l3.8-10.4-1.2-5.1"/>`),
    alert: svg(`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.6v5.2M12 16.2h.01" stroke-width="2"/>`),
    moon: svg(`<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"/>`),
    eye: svg(`<path d="M2.6 12S6.2 5.8 12 5.8 21.4 12 21.4 12 17.8 18.2 12 18.2 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>`),
    pin: svg(`<path d="M12 21s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10z"/><circle cx="12" cy="11" r="2"/>`),
    thumbUp: svg(`<path d="M7.5 10.5v8.8H5a1.2 1.2 0 0 1-1.2-1.2v-6.4a1.2 1.2 0 0 1 1.2-1.2z"/><path d="M7.5 10.5 11 4.4a1.8 1.8 0 0 1 2.1 2.5l-1.2 2.9h5.3a2 2 0 0 1 2 2.4l-1.2 5.8a2 2 0 0 1-2 1.6H7.5"/>`),
    thumbDown: svg(`<path d="M16.5 13.5V4.7H19a1.2 1.2 0 0 1 1.2 1.2v6.4a1.2 1.2 0 0 1-1.2 1.2z"/><path d="M16.5 13.5 13 19.6a1.8 1.8 0 0 1-2.1-2.5l1.2-2.9H6.8a2 2 0 0 1-2-2.4l1.2-5.8a2 2 0 0 1 2-1.6h8.5"/>`),
    layers: svg(`<path d="m12 3.5 8.5 4.7L12 12.9 3.5 8.2z"/><path d="m3.5 12.2 8.5 4.7 8.5-4.7"/><path d="m3.5 16.2 8.5 4.7 8.5-4.7"/>`),
    music: svg(`<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>`)
  };

  const iconMarkup = (name) =>
    `<span class="icon" aria-hidden="true">${ICONS[name] || ICONS.link}</span>`;

  const hydrateIcons = () => {
    $$("[data-icon]").forEach((el) => {
      el.innerHTML = ICONS[el.dataset.icon] || ICONS.link;
    });
  };

  /* ---------- toast ---------- */
  let toastTimer = 0;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("show"), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      /* fall through to the old-school path */
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
    ta.remove();
    return ok;
  }

  /* ---------- profile render ---------- */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null && value !== "") el.textContent = value;
  }

  function renderPresence(item) {
    if (!item) return "";
    const icon = ICONS[item.icon] || ICONS.link;
    const meta = Array.isArray(item.meta) ? item.meta.filter(Boolean).join(" · ") : (item.meta || "");

    if (item.kind === "profile") {
      return `<div class="presence-card" data-kind="profile">
        <span class="presence-icon dark" aria-hidden="true">${icon}</span>
        <span class="presence-body">
          <span class="presence-title">${esc(item.title || "")}</span>
          ${meta ? `<span class="presence-meta">${esc(meta)}</span>` : ""}
        </span>
        <button class="presence-cta" type="button" data-open-about aria-haspopup="dialog">${esc(item.cta || "View Profile")} <span class="icon" aria-hidden="true">${ICONS.arrow}</span></button>
      </div>`;
    }

    const tag = item.href ? "a" : "div";
    const attrs = item.href ? ` href="${esc(item.href)}"${externalAttrs(item.href)}` : "";
    const tone = item.kind === "discord" ? "red" : "dark";
    return `<${tag} class="presence-card" data-kind="${esc(item.kind || "card")}"${attrs}>
      <span class="presence-icon ${tone}" aria-hidden="true">${icon}</span>
      <span class="presence-body">
        ${item.overline ? `<span class="presence-overline">${esc(item.overline)}</span>` : ""}
        <span class="presence-title">${esc(item.title || "")}</span>
        ${meta ? `<span class="presence-meta">${esc(meta)}</span>` : ""}
      </span>
      ${item.thumb ? `<span class="presence-thumb"><img src="${esc(item.thumb)}" alt="" width="54" height="54"></span>` : ""}
    </${tag}>`;
  }

  function renderProfile() {
    document.title = `${P.name || "Profile"} — about me`;
    setText("name", P.name || "Nongice");
    setText("roleLead", P.roleLead || "");
    setText("roleName", P.roleName || "");
    setText("location", P.location || "");
    setText("metaLocation", P.stats?.location || P.location || "");
    setText("statusText", P.status || "ONLINE");
    setText("aboutTitle", P.name || "About me");
    setText("aboutBio", P.about?.bio || "");
    setText("aboutFoot", P.about?.foot || [P.roleName, P.location].filter(Boolean).join(" · "));
    hydrateIcons();

    const avatar = $("#avatar");
    if (avatar && P.avatar) {
      avatar.src = P.avatar;
      avatar.alt = `ภาพโปรไฟล์ของ ${P.name || "เจ้าของเว็บ"}`;
    }

    const status = $("#avatarStatus");
    if (status) {
      const statusText = String(P.status || "").toUpperCase();
      const icon = P.statusIcon || (statusText === "ONLINE" ? "check" : statusText === "SLEEPING" ? "moon" : "alert");
      status.innerHTML = ICONS[icon] || ICONS.alert;
      status.title = P.status || "";
      status.setAttribute("aria-label", `สถานะ: ${P.status || ""}`);
      status.classList.toggle("is-online", icon === "check");
    }

    const badges = $("#badges");
    if (badges) {
      badges.innerHTML = (P.badges || [])
        .map((b) => {
          const icon = typeof b === "string" ? "sparkles" : (b.icon || "sparkles");
          const label = typeof b === "string" ? b : (b.label || "");
          return `<li title="${esc(label)}" aria-label="${esc(label)}">${ICONS[icon] || ICONS.sparkles}</li>`;
        })
        .join("");
    }

    const presenceRow = $("#presenceRow");
    if (presenceRow) {
      presenceRow.innerHTML = (P.presence || []).map(renderPresence).join("");
    }

    const glyphRow = $("#glyphRow");
    if (glyphRow) {
      glyphRow.innerHTML = (P.glyphs || [])
        .filter((g) => g && g.url)
        .map((g) => `<a class="glyph" href="${esc(g.url)}"${externalAttrs(g.url)} aria-label="${esc(g.label || "link")}" title="${esc(g.label || "link")}">${ICONS[g.icon] || ICONS.link}</a>`)
        .join("");
    }

    const tags = $("#aboutTags");
    if (tags) {
      tags.innerHTML = (P.about?.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");
    }

    const links = $("#aboutLinks");
    if (links) {
      links.innerHTML = (P.about?.links || [])
        .filter((l) => l && l.url)
        .map((l) => `<a class="about-link" href="${esc(l.url)}"${externalAttrs(l.url)}>
          <span class="about-link-icon" aria-hidden="true">${ICONS[l.icon] || ICONS.link}</span>
          <span class="about-link-body">
            <span class="about-link-label">${esc(l.label || "")}</span>
            ${l.note ? `<span class="about-link-note">${esc(l.note)}</span>` : ""}
          </span>
          <span class="about-link-arrow" aria-hidden="true">${ICONS.arrow}</span>
        </a>`)
        .join("");
    }
  }

  /* ---------- clock ---------- */
  function startClock() {
    const el = $("#clock");
    if (!el) return;
    const zone = P.timezone || "Asia/Bangkok";
    let formatter;
    try {
      formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
    } catch (_) {
      formatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
    }
    const tick = () => { el.textContent = formatter.format(new Date()); };
    tick();
    window.setInterval(tick, 20000);
  }

  /* ---------- background (video / image) ---------- */
  function initBackground() {
    const bg = P.background || {};
    const layer = $(".bg");
    const video = $("#bgVideo");
    const image = $("#bgImage");
    if (!layer) return;
    if (bg.grayscale === false) layer.classList.add("is-color");
    if (bg.image) {
      if (image) {
        image.hidden = false;
        image.addEventListener("error", () => {
          image.hidden = true;
          layer.classList.add("no-image");
        }, { once: true });
        image.src = bg.image;
      } else {
        layer.style.backgroundImage = `url("${bg.image}")`;
        layer.style.backgroundSize = "cover";
        layer.style.backgroundPosition = "center";
      }
    }
    if (video && bg.video) {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.hidden = false;
      video.addEventListener("error", () => {
        video.hidden = true;
        if (image) image.hidden = false;
        layer.classList.add("no-video");
      }, { once: true });
      video.addEventListener("playing", () => {
        if (image) image.hidden = true;
      }, { once: true });
      video.src = bg.video;
      const tryPlay = () => video.play().catch(() => {});
      video.addEventListener("loadeddata", tryPlay, { once: true });
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !video.hidden) tryPlay();
      });
    }
  }

  /* ---------- theme (accent presets / custom hex) ---------- */
  // ใช้ค่าจาก PROFILE.theme — ไม่ระบุก็เป็น "mono" (ดำ-ขาว)
  const THEME_PRESETS = {
    mono: {
      accent: "#f4f5f7", rgb: "244, 245, 247",
      tint: "#d6dae3", hover: "#ffffff",
      grad1: "#ffffff", grad2: "#a6abb6",
      bright: "#ffffff", deep: "#555a64",
      onAccent: "#0b0b0e", cool: "160, 170, 190",
      bgGlow: "#1a1b21",
      art: "grayscale(1) brightness(1.16) contrast(1.04)"
    },
    red: {
      accent: "#ff2d3f", rgb: "255, 45, 63",
      tint: "#ffc2c8", hover: "#ffd2d6",
      grad1: "#ff4655", grad2: "#cf1424",
      bright: "#ffb9c0", deep: "#520d15",
      onAccent: "#ffffff", cool: "140, 152, 186",
      bgGlow: "#37101a",
      art: "none"
    },
    ice: {
      accent: "#38bdf8", rgb: "56, 189, 248",
      tint: "#bae6fd", hover: "#d8f3ff",
      grad1: "#5cc9fb", grad2: "#0b78c2",
      bright: "#d4f1ff", deep: "#0a3556",
      onAccent: "#ffffff", cool: "138, 160, 196",
      bgGlow: "#0c2234",
      art: "hue-rotate(203deg) saturate(1.05) brightness(1.08)"
    },
    violet: {
      accent: "#a78bfa", rgb: "167, 139, 250",
      tint: "#d9ccff", hover: "#e7ddff",
      grad1: "#bda6ff", grad2: "#6a3ee0",
      bright: "#ece4ff", deep: "#2e176e",
      onAccent: "#ffffff", cool: "148, 154, 200",
      bgGlow: "#1a1334",
      art: "hue-rotate(260deg) saturate(0.95) brightness(1.08)"
    },
    emerald: {
      accent: "#34d399", rgb: "52, 211, 153",
      tint: "#a7f3d4", hover: "#c9ffe6",
      grad1: "#59e0ae", grad2: "#0a8a61",
      bright: "#d4fff0", deep: "#064734",
      onAccent: "#03140f", cool: "140, 172, 176",
      bgGlow: "#0b231c",
      art: "hue-rotate(163deg) saturate(0.95) brightness(1.02)"
    },
    amber: {
      accent: "#fbbf24", rgb: "251, 191, 36",
      tint: "#ffe3a6", hover: "#ffeecb",
      grad1: "#ffd15c", grad2: "#b06a06",
      bright: "#fff0c2", deep: "#4d2c04",
      onAccent: "#1a1002", cool: "170, 164, 150",
      bgGlow: "#2a2010",
      art: "hue-rotate(48deg) saturate(1.05) brightness(1.06)"
    }
  };

  const HEX_COLOR_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

  const parseHexColor = (value) => {
    const raw = String(value || "").trim();
    if (!HEX_COLOR_RE.test(raw)) return null;
    let hex = raw.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map((ch) => ch + ch).join("");
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  };
  const rgbToHex = (rgb) =>
    "#" + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const mixRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const relativeLuminance = (rgb) => {
    const lin = rgb.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  };
  const hueDegrees = (rgb) => {
    const [r, g, b] = rgb.map((v) => v / 255);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    if (!d) return 0;
    let h;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  };

  const customThemeFromRgb = (rgb) => {
    const max = Math.max(...rgb);
    const min = Math.min(...rgb);
    const sat = max === 0 ? 0 : (max - min) / max;
    const rotate = Math.round(hueDegrees(rgb) - hueDegrees([255, 45, 63]));
    return {
      accent: rgbToHex(rgb),
      rgb: rgb.join(", "),
      tint: rgbToHex(mixRgb(rgb, [255, 255, 255], 0.62)),
      hover: rgbToHex(mixRgb(rgb, [255, 255, 255], 0.78)),
      grad1: rgbToHex(mixRgb(rgb, [255, 255, 255], 0.16)),
      grad2: rgbToHex(mixRgb(rgb, [0, 0, 0], 0.24)),
      bright: rgbToHex(mixRgb(rgb, [255, 255, 255], 0.58)),
      deep: rgbToHex(mixRgb(rgb, [0, 0, 0], 0.62)),
      onAccent: relativeLuminance(rgb) > 0.45 ? "#0b0b0e" : "#ffffff",
      cool: "160, 170, 190",
      bgGlow: rgbToHex(mixRgb(rgb, [7, 7, 9], 0.84)),
      art: sat < 0.12
        ? "grayscale(1) brightness(1.16) contrast(1.04)"
        : `hue-rotate(${rotate}deg) saturate(${Math.max(0.8, Math.min(1.15, 0.8 + sat * 0.35)).toFixed(2)}) brightness(1.06)`
    };
  };

  function applyTheme() {
    const theme = P.theme || {};
    const requested = String(theme.preset || "mono").trim().toLowerCase();
    const customRgb = parseHexColor(theme.accent);
    const tokens = customRgb ? customThemeFromRgb(customRgb) : (THEME_PRESETS[requested] || THEME_PRESETS.mono);
    const root = document.documentElement;
    root.dataset.theme = customRgb ? "custom" : (THEME_PRESETS[requested] ? requested : "mono");
    const vars = {
      "--accent": tokens.accent,
      "--accent-rgb": tokens.rgb,
      "--accent-tint": tokens.tint,
      "--accent-hover": tokens.hover,
      "--accent-grad-1": tokens.grad1,
      "--accent-grad-2": tokens.grad2,
      "--accent-bright": tokens.bright,
      "--accent-deep": tokens.deep,
      "--on-accent": tokens.onAccent,
      "--cool-rgb": tokens.cool,
      "--bg-glow": tokens.bgGlow,
      "--art-filter": tokens.art
    };
    Object.keys(vars).forEach((key) => root.style.setProperty(key, vars[key]));
  }

  /* ---------- background effects (aura / dust particles / scanlines) ---------- */
  function initBackgroundFx() {
    const fx = P.background?.effects || {};
    const aura = $(".bg-aura");
    const scan = $(".bg-scanlines");
    const canvas = $("#bgFx");
    if (fx.enabled === false) {
      if (aura) aura.hidden = true;
      if (scan) scan.hidden = true;
      if (canvas) canvas.hidden = true;
      return;
    }
    const intensity = Math.max(0, Math.min(2, Number(fx.intensity ?? 1) || 1));
    if (aura) aura.hidden = fx.aura === false;
    if (scan) scan.hidden = fx.scanlines !== true;
    if (canvas) canvas.hidden = fx.particles === false;
    if (!canvas || fx.particles === false) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let particles = [];
    let raf = 0;
    let last = 0;
    let running = false;

    const makeSprite = (rgb) => {
      const c = document.createElement("canvas");
      c.width = c.height = 48;
      const g = c.getContext("2d");
      const grd = g.createRadialGradient(24, 24, 0, 24, 24, 24);
      grd.addColorStop(0, `rgba(${rgb}, 1)`);
      grd.addColorStop(0.28, `rgba(${rgb}, 0.55)`);
      grd.addColorStop(1, `rgba(${rgb}, 0)`);
      g.fillStyle = grd;
      g.fillRect(0, 0, 48, 48);
      return c;
    };
    // particle colors follow the active theme (read from CSS tokens set by applyTheme)
    const rootStyles = getComputedStyle(document.documentElement);
    const readRgbList = (name, fallback) => {
      const parts = rootStyles.getPropertyValue(name).trim().split(/[,\s]+/).map(Number);
      return parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? parts : fallback;
    };
    const particleAccent = readRgbList("--accent-rgb", [244, 245, 247]);
    const particleCool = readRgbList("--cool-rgb", [160, 170, 190]);
    const sprites = {
      accent: makeSprite(particleAccent.join(", ")),
      soft: makeSprite(mixRgb(particleAccent, [255, 255, 255], 0.42).join(", ")),
      cool: makeSprite(particleCool.join(", "))
    };

    const spawn = (initial) => {
      const roll = Math.random();
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + Math.random() * 30,
        r: (0.8 + Math.random() * 2.6) * (0.8 + intensity * 0.35),
        vy: -(6 + Math.random() * 20) * (0.7 + intensity * 0.3),
        vx: (Math.random() - 0.5) * 8,
        phase: Math.random() * Math.PI * 2,
        sway: 4 + Math.random() * 14,
        swaySpeed: 0.3 + Math.random() * 0.9,
        alpha: 0.2 + Math.random() * 0.6,
        twinkle: 0.6 + Math.random() * 1.8,
        sprite: roll < 0.34 ? sprites.accent : (roll < 0.68 ? sprites.cool : sprites.soft)
      };
    };

    const countFor = () =>
      Math.round(Math.max(26, Math.min(110, (w * h) / 19000)) * (0.55 + intensity * 0.65));

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      const target = countFor();
      while (particles.length < target) particles.push(spawn(true));
      if (particles.length > target) particles.length = target;
    };

    const drawParticle = (p, alphaMul) => {
      const pulse = 0.72 + 0.28 * Math.sin(p.phase + p.twinkle);
      const a = p.alpha * pulse * alphaMul * (0.65 + intensity * 0.35);
      const size = p.r * 9;
      ctx.globalAlpha = Math.max(0, Math.min(1, a));
      ctx.drawImage(p.sprite, p.x - size / 2, p.y - size / 2, size, size);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => drawParticle(p, 0.9));
      ctx.globalAlpha = 1;
    };

    const step = (now) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const t = now / 1000;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.phase + p.swaySpeed * t) * p.sway) * dt;
        if (p.y < -28 || p.x < -36 || p.x > w + 36) Object.assign(p, spawn(false));
        drawParticle(p, 1);
      }
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduceQuery.matches || document.hidden) return;
      running = true;
      last = performance.now();
      raf = window.requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };
    const applyMode = () => {
      stop();
      resize();
      if (reduceQuery.matches) drawStatic();
      else start();
    };

    applyMode();

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        stop();
        resize();
        if (reduceQuery.matches) drawStatic();
        else start();
      }, 150);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
    if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", applyMode);
  }

  /* ---------- views + votes ---------- */
  function initMeta() {
    const views = P.stats?.views ?? 0;
    let current = Number(views) || 0;
    const saved = readStore("ice-views");
    if (saved != null && isFinite(Number(saved))) current = Number(saved) + 1;
    writeStore("ice-views", String(current));
    const viewsEl = $("#views");
    if (viewsEl) viewsEl.textContent = current.toLocaleString("en-US");

    const likeBtn = $("#likeBtn");
    const dislikeBtn = $("#dislikeBtn");
    const likeCount = $("#likeCount");
    const base = Number(P.stats?.likes ?? 0) || 0;
    let vote = readStore("ice-vote") || "";
    if (vote !== "up" && vote !== "down") vote = "";

    const sync = () => {
      if (likeBtn) {
        likeBtn.classList.toggle("is-active", vote === "up");
        likeBtn.setAttribute("aria-pressed", String(vote === "up"));
      }
      if (dislikeBtn) {
        dislikeBtn.classList.toggle("is-active", vote === "down");
        dislikeBtn.setAttribute("aria-pressed", String(vote === "down"));
      }
      if (likeCount) likeCount.textContent = String(base + (vote === "up" ? 1 : 0));
    };

    likeBtn?.addEventListener("click", () => {
      vote = vote === "up" ? "" : "up";
      writeStore("ice-vote", vote);
      sync();
      if (vote === "up") toast("ขอบคุณที่กดถูกใจ");
    });
    dislikeBtn?.addEventListener("click", () => {
      vote = vote === "down" ? "" : "down";
      writeStore("ice-vote", vote);
      sync();
    });
    sync();
  }

  /* ---------- about modal ---------- */
  let lastFocus = null;
  function initModal() {
    const modal = $("#aboutModal");
    if (!modal) return;
    const card = $(".about-card", modal);

    const open = (trigger) => {
      lastFocus = trigger || document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      $$("[data-open-about]").forEach((b) => b.setAttribute("aria-expanded", "true"));
      const focusClose = () => {
        const closeBtn = $(".modal-close", modal);
        if (closeBtn) closeBtn.focus();
      };
      focusClose();
      window.requestAnimationFrame(focusClose);
    };

    const close = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      $$("[data-open-about]").forEach((b) => b.setAttribute("aria-expanded", "false"));
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      lastFocus = null;
    };

    document.addEventListener("click", (event) => {
      const opener = event.target.closest("[data-open-about]");
      if (opener) {
        event.preventDefault();
        open(opener);
        return;
      }
      if (event.target.closest("[data-close-about]")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "Tab" && card) {
        const focusables = $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', card)
          .filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- copy page link ---------- */
  function initCopy() {
    const copyBtn = $("#copyBtn");
    if (!copyBtn) return;
    const label = copyBtn.querySelector(".pill-label");

    copyBtn.addEventListener("click", async () => {
      const ok = await copyText(window.location.href);
      if (ok) {
        copyBtn.classList.add("is-copied");
        if (label) label.textContent = "คัดลอกแล้ว";
        const icon = copyBtn.querySelector(".icon");
        if (icon) icon.innerHTML = ICONS.check;
        window.setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (label) label.textContent = "Copy link";
          if (icon) icon.innerHTML = ICONS.copy;
        }, 1800);
      }
      toast(ok ? "คัดลอกลิงก์หน้าเว็บแล้ว" : "คัดลอกไม่สำเร็จ — คัดลอกจากแถบที่อยู่แทน");
    });
  }

  /* ---------- generative ambience (fallback when a track has no src) ---------- */
  const ambience = {
    ctx: null,
    master: null,
    filter: null,
    oscs: [],
    timer: 0,
    playing: false,
    volume: 0.62,

    ensure() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) throw new Error("Web Audio not supported");
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume * 0.32;
      this.master.connect(this.ctx.destination);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 900;
      this.filter.Q.value = 0.6;
      this.filter.connect(this.master);
    },

    pad() {
      const freqs = [110, 164.81, 220, 277.18];
      freqs.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.value = freq;
        osc.detune.value = (i - 1.5) * 5;
        gain.gain.value = i === 0 ? 0.045 : 0.026;
        osc.connect(gain);
        gain.connect(this.filter);
        osc.start();
        this.oscs.push({ osc, gain });
      });

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.05;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(this.filter.frequency);
      lfo.start();
      this.oscs.push({ osc: lfo, gain: lfoGain });
    },

    pluck() {
      if (!this.playing || !this.ctx || !this.master) return;
      const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      const t = this.ctx.currentTime + 0.02;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.05, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 2);
    },

    start() {
      this.ensure();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      this.playing = true;
      this.pad();
      this.pluck();
      clearInterval(this.timer);
      this.timer = window.setInterval(() => this.pluck(), 1900);
    },

    stop() {
      this.playing = false;
      clearInterval(this.timer);
      this.timer = 0;

      const ctx = this.ctx;
      const oscs = this.oscs;
      this.oscs = [];
      this.ctx = null;
      this.master = null;
      this.filter = null;
      if (!ctx) return;
      oscs.forEach(({ osc }) => {
        try { osc.stop(ctx.currentTime + 0.35); } catch (_) { /* already stopped */ }
      });
      window.setTimeout(() => { ctx.close().catch(() => {}); }, 450);
    }
  };

  /* ---------- music dock / player ---------- */
  const FALLBACK_TRACK = {
    title: "Midnight Signal",
    artist: "generated live",
    src: "",
    cover: "assets/cover.svg",
    duration: 180,
    lyrics: ["Lights down, the city hums along"]
  };

  function createPlayer() {
    const dock = $("#dock");
    if (!dock) return null;
    const el = {
      title: $("#trackTitle"),
      artist: $("#trackArtist"),
      cover: $("#cover"),
      curTime: $("#curTime"),
      durTime: $("#durTime"),
      seek: $("#seek"),
      lyric: $("#lyric"),
      play: $("#playBtn"),
      prev: $("#prevBtn"),
      next: $("#nextBtn")
    };

    const tracks = (Array.isArray(P.music?.tracks) && P.music.tracks.length)
      ? P.music.tracks
      : [FALLBACK_TRACK];

    const state = {
      idx: 0,
      playing: false,
      pos: 0,
      dur: 180,
      audio: null,
      timer: 0,
      last: 0,
      genActive: false
    };

    const fmt = (sec) => {
      const s = Math.max(0, Math.floor(Number(sec) || 0));
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };
    const track = () => tracks[state.idx] || tracks[0];
    const lyricLines = (t) => (Array.isArray(t.lyrics) && t.lyrics.length ? t.lyrics : (t.lyric ? [t.lyric] : []));

    let lyricText = null;
    function updateLyric(force = false) {
      const lines = lyricLines(track());
      if (!lines.length) {
        el.lyric.textContent = "";
        lyricText = null;
        return;
      }
      const pct = state.dur > 0 ? Math.min(0.9999, Math.max(0, state.pos / state.dur)) : 0;
      const nextText = lines[Math.min(lines.length - 1, Math.floor(pct * lines.length))];
      if (!force && nextText === lyricText) return;
      lyricText = nextText;
      el.lyric.textContent = nextText;
      el.lyric.classList.remove("is-changing");
      void el.lyric.offsetWidth;
      el.lyric.classList.add("is-changing");
    }

    function setProgress() {
      const pct = state.dur > 0 ? Math.min(1, Math.max(0, state.pos / state.dur)) : 0;
      if (el.seek) {
        el.seek.value = String(Math.round(pct * 1000));
        el.seek.style.setProperty("--p", `${(pct * 100).toFixed(2)}%`);
        el.seek.setAttribute("aria-valuetext", `${fmt(state.pos)} / ${fmt(state.dur)}`);
      }
      if (el.curTime) el.curTime.textContent = fmt(state.pos);
      if (el.durTime) el.durTime.textContent = fmt(state.dur);
    }

    function syncPlay() {
      dock.classList.toggle("is-playing", state.playing);
      if (el.play) {
        el.play.innerHTML = iconMarkup(state.playing ? "pause" : "play");
        el.play.setAttribute("aria-pressed", String(state.playing));
        el.play.setAttribute("aria-label", state.playing ? "หยุดเพลง" : "เล่นเพลง");
      }
    }

    function clearTimer() {
      if (state.timer) {
        clearInterval(state.timer);
        state.timer = 0;
      }
    }
    function startTimer() {
      clearTimer();
      state.last = performance.now();
      state.timer = window.setInterval(tick, 200);
    }

    function disposeAudio() {
      if (!state.audio) return;
      try {
        state.audio.pause();
        state.audio.removeAttribute("src");
        state.audio.load();
      } catch (_) { /* ignore */ }
      state.audio = null;
    }

    function startGenerative() {
      try {
        ambience.start();
        state.genActive = true;
        return true;
      } catch (err) {
        console.warn("ambience failed:", err);
        state.genActive = false;
        toast("เบราว์เซอร์นี้เล่นเสียงไม่ได้");
        return false;
      }
    }
    function stopGenerative() {
      if (state.genActive) {
        ambience.stop();
        state.genActive = false;
      }
    }

    function startPlayback() {
      const a = state.audio;
      if (a) {
        try { if (state.pos > 0.05) a.currentTime = state.pos; } catch (_) { /* not seekable yet */ }
        let result;
        try {
          result = a.play();
        } catch (err) {
          result = Promise.reject(err);
        }
        if (result && typeof result.then === "function") {
          result
            .then(() => {
              if (state.audio !== a) return;
              state.playing = true;
              state.last = performance.now();
              startTimer();
              syncPlay();
            })
            .catch((err) => {
              if (state.audio !== a) return;
              console.warn("audio play failed:", err);
              state.playing = false;
              clearTimer();
              syncPlay();
              toast("เล่นไฟล์เสียงไม่ได้ — ตรวจสอบ path ของไฟล์");
            });
        } else {
          state.playing = true;
          startTimer();
          syncPlay();
        }
        return;
      }
      if (!startGenerative()) return;
      state.playing = true;
      state.last = performance.now();
      startTimer();
      syncPlay();
    }

    function pausePlayback() {
      state.playing = false;
      if (state.audio) {
        try { state.audio.pause(); } catch (_) { /* ignore */ }
        state.pos = state.audio.currentTime || state.pos;
      }
      stopGenerative();
      clearTimer();
      syncPlay();
      setProgress();
    }

    function loadTrack(idx, autoplay = false) {
      clearTimer();
      stopGenerative();
      disposeAudio();
      state.playing = false;
      state.idx = ((idx % tracks.length) + tracks.length) % tracks.length;

      const t = track();
      const baseDur = Number(t.duration) > 0 ? Number(t.duration) : 180;
      state.pos = 0;
      state.dur = baseDur;
      state.last = 0;
      lyricText = null;

      if (el.title) {
        el.title.textContent = t.title || "Untitled";
        const sourceUrl = /^https?:\/\//i.test(String(t.url || "")) ? String(t.url) : "";
        if (sourceUrl) {
          el.title.href = sourceUrl;
          el.title.target = "_blank";
          el.title.rel = "noopener noreferrer";
          el.title.title = "เปิดลิงก์ต้นทางของเพลง";
        } else {
          el.title.removeAttribute("href");
          el.title.removeAttribute("target");
          el.title.removeAttribute("rel");
          el.title.removeAttribute("title");
        }
      }
      if (el.artist) el.artist.textContent = t.artist || "";
      if (el.cover) {
        el.cover.src = t.cover || "assets/cover.svg";
        el.cover.alt = t.title ? `ปกเพลง ${t.title}` : "";
      }
      dock.dataset.track = String(state.idx);

      if (t.src) {
        const a = new Audio();
        a.preload = "metadata";
        a.volume = 0.85;
        a.addEventListener("loadedmetadata", () => {
          if (state.audio !== a) return;
          if (isFinite(a.duration) && a.duration > 0) {
            state.dur = a.duration;
            setProgress();
          }
        });
        a.addEventListener("ended", () => {
          if (state.audio === a) nextTrack(true);
        });
        a.addEventListener("error", () => {
          if (state.audio !== a) return;
          console.warn("audio load failed:", t.src);
          state.audio = null;
          try { a.pause(); } catch (_) { /* ignore */ }
          toast("โหลดไฟล์เสียงไม่สำเร็จ — เล่นเสียงสังเคราะห์แทน");
          state.playing = false;
          clearTimer();
          state.pos = 0;
          state.dur = baseDur;
          lyricText = null;
          setProgress();
          updateLyric(true);
          startPlayback();
        });
        a.src = t.src;
        state.audio = a;
      }

      setProgress();
      updateLyric(true);
      syncPlay();
      if (autoplay) startPlayback();
    }

    function nextTrack(auto = false) {
      const shouldPlay = state.playing || auto;
      loadTrack(state.idx + 1, shouldPlay);
    }

    function prevTrack() {
      if (state.pos > 3) {
        state.pos = 0;
        if (state.audio) {
          try { state.audio.currentTime = 0; } catch (_) { /* ignore */ }
        }
        lyricText = null;
        setProgress();
        updateLyric(true);
        return;
      }
      loadTrack(state.idx - 1, state.playing);
    }

    function tick() {
      const now = performance.now();
      const dt = Math.min(1.2, Math.max(0, (now - state.last) / 1000));
      state.last = now;

      if (state.audio) {
        if (isFinite(state.audio.duration) && state.audio.duration > 0) state.dur = state.audio.duration;
        state.pos = state.audio.currentTime || 0;
        setProgress();
        updateLyric();
        return;
      }

      state.dur = Number(track().duration) > 0 ? Number(track().duration) : 180;
      state.pos += dt;
      if (state.pos >= state.dur) {
        state.pos = state.dur;
        setProgress();
        updateLyric(true);
        nextTrack(true);
        return;
      }
      setProgress();
      updateLyric();
    }

    el.play?.addEventListener("click", () => {
      if (state.playing) pausePlayback();
      else startPlayback();
    });
    el.prev?.addEventListener("click", prevTrack);
    el.next?.addEventListener("click", () => nextTrack(false));

    el.seek?.addEventListener("input", () => {
      const pct = Math.max(0, Math.min(1, Number(el.seek.value) / 1000));
      const target = pct * (state.dur || 0);
      state.pos = target;
      if (state.audio) {
        try { state.audio.currentTime = target; } catch (_) { /* not seekable yet */ }
      }
      el.seek.style.setProperty("--p", `${(pct * 100).toFixed(2)}%`);
      if (el.curTime) el.curTime.textContent = fmt(target);
      updateLyric(true);
    });

    loadTrack(0, false);

    return {
      toggle() {
        if (state.playing) pausePlayback();
        else startPlayback();
      },
      state
    };
  }

  /* ---------- boot ---------- */
  function boot() {
    applyTheme();
    hydrateIcons();
    renderProfile();
    initBackground();
    initBackgroundFx();
    initMeta();
    initModal();
    initCopy();
    startClock();

    const player = createPlayer();

    // keyboard shortcut: "m" toggles music (when not typing)
    document.addEventListener("keydown", (event) => {
      if (event.key !== "m" && event.key !== "M") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!player) return;
      event.preventDefault();
      player.toggle();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
