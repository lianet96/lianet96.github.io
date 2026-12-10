// ---------- helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const tilt = () => (Math.random() * 2 - 1).toFixed(1) + "deg";
const W = (name, small) => /\.(jpe?g|png|gif|webp)$/i.test(name)
  ? `images/work/${name}`
  : `images/work/${name}${small ? "-sm" : ""}.webp`;

function placeholder(label) {
  const d = document.createElement("div");
  d.className = "ph";
  d.textContent = label;
  return d;
}
// loads the small version, falls back to the big one, then to a placeholder
function img(name, alt, small = true) {
  const i = new Image();
  i.alt = alt || "";
  i.loading = "lazy";
  i.decoding = "async";
  i.src = W(name, small);
  i.onerror = () => {
    if (small && !/\.\w+$/.test(name)) { small = false; i.src = W(name, false); }
    else i.replaceWith(placeholder("add images/work/" + name + ".webp"));
  };
  return i;
}
function pinCard(item, list, idx) {
  const fig = document.createElement("figure");
  fig.className = "pin-card";
  fig.style.setProperty("--tilt", tilt());
  if (item.group) fig.dataset.group = item.group;
  fig.dataset.file = item.file;
  fig.appendChild(img(item.file, item.title));
  const cap = document.createElement("figcaption");
  cap.textContent = item.title + (item.year ? ` (${item.year})` : "");
  fig.appendChild(cap);
  if (item.ar) {
    fig.classList.add("ar-card");
    fig.insertAdjacentHTML("beforeend", `
      <span class="ar-badge">✦ AR</span>
      <div class="ar-note" role="note">
        <b>This pin comes to life!</b>
        <ol>
          <li>Download the free <a href="https://artivive.com/" target="_blank" rel="noopener">Artivive</a> app (iOS or Android).</li>
          <li>Open it and point your camera at the pin (or at this picture).</li>
          <li>Hold steady and watch the heart animate.</li>
        </ol>
      </div>`);
    $(".ar-note a", fig).addEventListener("click", (e) => e.stopPropagation());
  }
  fig.tabIndex = 0;
  const open = () => openLightbox(list, idx);
  fig.addEventListener("click", open);
  fig.addEventListener("keydown", (e) => e.key === "Enter" && open());
  return fig;
}

// ---------- galleries ----------
$$("[data-gallery]").forEach((g) => {
  const list = CONTENT[g.dataset.gallery] || [];
  list.forEach((item, i) => g.appendChild(pinCard(item, list, i)));
});

// lay gallery cards out in columns, left-to-right, so the first pieces
// listed appear across the top row (CSS columns would read top-to-bottom)
// ---------- icons (stars, hearts, curls) placed like on my Readymag site ----------
const PAL = { pink: "#f08bd0", lilac: "#c69af0", blue: "#7cc3ef", yellow: "#f3d36b", green: "#9ccc6a", rose: "#ff9db8", red: "#e0566f" };
// icon(shape, css position, size, color, rotation, extra classes)
function icon(shape, pos, size, color, rot = 0, cls = "") {
  size = Math.round(size * (0.6 + Math.random() * 0.85)); // vary sizes: some tiny, some big
  const i = document.createElement("span");
  i.className = `ic ${shape} ${cls}`;
  i.setAttribute("aria-hidden", "true");
  i.style.cssText = pos + `;--s:${size}px;--c:${PAL[color] || color};--r:${rot}deg`;
  return i;
}
function addIcons(el, list) { list.forEach((a) => el.appendChild(icon(...a))); }

// a small, loose scatter for the rare gap at the end of a gallery column
let _gf = 0;
const GAP_SETS = [
  [["curl", "left:14%;top:18%", 26, "blue", -10], ["star", "left:64%;top:10%", 26, "yellow", 12, "twinkle"], ["heart", "left:44%;top:62%", 24, "pink", -8]],
  [["star", "left:20%;top:20%", 30, "lilac", -6, "twinkle"], ["heart", "left:66%;top:34%", 22, "rose", 10], ["curl", "left:30%;top:64%", 24, "green", 6]],
  [["heart", "left:22%;top:16%", 26, "red", -12], ["curl", "left:46%;top:40%", 26, "pink", 4], ["star", "left:18%;top:66%", 22, "blue", 18, "twinkle"]],
];
function doodles() {
  const box = document.createElement("div");
  box.className = "gap-fill";
  box.setAttribute("aria-hidden", "true");
  addIcons(box, GAP_SETS[_gf++ % GAP_SETS.length]);
  return box;
}
function stickerImg(name) {
  const im = new Image();
  im.src = W(name, false);
  im.alt = "";
  im.className = "filler sticker-bounce";
  im.setAttribute("aria-hidden", "true");
  return im;
}
const ratio = (name) => (typeof DIMS !== "undefined" && DIMS[String(name).replace(/\.\w+$/, "")]) || 0.8;

// balanced masonry: each card goes into the shortest column (keeps rough
// left-to-right order), then any leftover gap at the bottom of a column is
// filled with one of my character stickers
// justified rows: every row spans the full width, so there are no gaps at the bottom
function layoutRows(g) {
  const cards = g._cards || (g._cards = [...g.querySelectorAll(".pin-card")]);
  const W = g.clientWidth, gap = 22, target = W < 700 ? 150 : 300;
  const ar = (c) => 1 / ratio(c.dataset.file);
  const rows = []; let row = [], sum = 0;
  cards.forEach((c) => {
    row.push(c); sum += ar(c);
    if (sum * target + gap * (row.length - 1) >= W) { rows.push(row); row = []; sum = 0; }
  });
  if (row.length) {
    // avoid a lonely last piece: borrow one from the previous row
    if (row.length === 1 && rows.length && rows[rows.length - 1].length > 2) row.unshift(rows[rows.length - 1].pop());
    rows.push(row);
  }
  const els = rows.map((r) => {
    const d = document.createElement("div");
    d.className = "jrow";
    r.forEach((c) => { c.style.setProperty("--ar", ar(c).toFixed(3)); d.appendChild(c); });
    return d;
  });
  g.replaceChildren(...els);
}
function layoutGallery(g) {
  if (g.classList.contains("gallery--rows")) return layoutRows(g);
  const cards = g._cards || (g._cards = [...g.querySelectorAll(".pin-card")]);
  const min = g.classList.contains("gallery--wide") ? 380 : 250;
  const gap = 24;
  const n = Math.max(1, Math.min(cards.filter((c) => !c.hidden).length || 1, Math.floor((g.clientWidth + gap) / (min + gap))));
  const colW = (g.clientWidth - gap * (n - 1)) / n;
  const cols = Array.from({ length: n }, () => {
    const d = document.createElement("div");
    d.className = "gcol";
    return d;
  });
  const hgt = new Array(n).fill(0);
  cards.forEach((c) => {
    if (c.hidden) return;
    let k = 0;
    for (let i = 1; i < n; i++) if (hgt[i] < hgt[k] - 40) k = i;
    cols[k].appendChild(c);
    hgt[k] += (colW - 20) * ratio(c.dataset.file) + 90;
  });
  cards.forEach((c) => { if (c.hidden) cols[0].appendChild(c); });
  const tallest = Math.max(...hgt);
  if (n > 1) hgt.forEach((h, i) => { if (tallest - h > 220) cols[i].appendChild(g._filler ? g._filler() : doodles("in-col")); });
  g.replaceChildren(...cols);
}
function layoutVisible() {
  $$(".page:not([hidden]) .gallery").forEach(layoutGallery);
}
let _rt;
window.addEventListener("resize", () => { clearTimeout(_rt); _rt = setTimeout(layoutVisible, 150); });

// filter chips (illustrations)
$$("[data-filter-for]").forEach((bar) => {
  const gallery = $(`[data-gallery="${bar.dataset.filterFor}"]`);
  bar.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    $$(".chip", bar).forEach((c) => c.classList.toggle("active", c === b));
    const g = b.dataset.group;
    (gallery._cards || $$(".pin-card", gallery)).forEach((card) => (card.hidden = g !== "all" && card.dataset.group !== g));
    layoutGallery(gallery);
  });
});

// ---------- highlights (about page) ----------
const hl = $("[data-highlights]");
(CONTENT.highlights || []).forEach((it) => {
  const a = document.createElement("a");
  a.className = "highlight-card";
  a.href = it.link;
  a.appendChild(img(it.file, it.title));
  a.insertAdjacentHTML("beforeend", `<span>${it.title} →</span>`);
  hl && hl.appendChild(a);
});

// ---------- storyboards ----------
const boardsEl = $("[data-boards]");
(CONTENT.storyboards || []).forEach((b) => {
  const sec = document.createElement("article");
  sec.className = "board-set";
  sec.innerHTML = `<div class="board-head"><h3>${b.title}</h3><p>${b.text || ""}</p></div><div class="board-pages"></div>`;
  const wrap = $(".board-pages", sec);
  wrap.style.setProperty("--n", Math.min(b.pages.length, 3));
  b.pages.forEach((p, i) => {
    const f = document.createElement("figure");
    f.className = "board-page";
    f.appendChild(img(p.file, p.title));
    f.addEventListener("click", () => openLightbox(b.pages, i));
    wrap.appendChild(f);
  });
  boardsEl && boardsEl.appendChild(sec);
});

// ---------- comics ----------
const comicsEl = $("[data-comics]");
(CONTENT.comics || []).forEach((c) => {
  const a = document.createElement("article");
  a.className = "comic";
  a.innerHTML = `
    <div class="comic-top">
      <figure class="polaroid comic-cover"></figure>
      <div class="card notebook">
        <h3 class="comic-title">${c.title}</h3>
        <p>${c.blurb}</p>
        <button class="button read">Read the pages</button>
      </div>
      <div class="comic-stickers"></div>
    </div>
    <div class="gallery gallery--wide extras"></div>
    <div class="reader" hidden><div class="strip"></div></div>`;
  $(".comic-cover", a).appendChild(img(c.cover, c.title, false));
  $(".comic-cover", a).addEventListener("click", () => openLightbox([{ file: c.cover, title: c.title }], 0));
  const cs = $(".comic-stickers", a);
  ["stk-logo", "stk-greaser", "stk-john", "stk-rose"].forEach((n) => {
    cs.appendChild(stickerImg(n));
  });
  const ex = $(".extras", a);
  ex._filler = () => stickerImg("stk-grass");
  c.extras.forEach((it, i) => ex.appendChild(pinCard(it, c.extras, i)));
  const strip = $(".strip", a);
  c.pages.forEach((p, i) => {
    const pi = img(p, `${c.title} — page ${i + 1}`, false);
    pi.loading = "lazy";
    strip.appendChild(pi);
  });
  $(".read", a).addEventListener("click", (e) => {
    const r = $(".reader", a);
    r.hidden = !r.hidden;
    e.target.textContent = r.hidden ? "Read the pages" : "Close the pages";
    if (!r.hidden) r.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  comicsEl.appendChild(a);
});

// ---------- films ----------
function videoEmbed(v, title) {
  if (!v) return null;
  let id = v.trim();
  const yt = id.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  if (yt) id = yt[1];
  const vimeo = v.match(/vimeo\.com\/(\d+)/);
  const f = document.createElement("iframe");
  f.src = vimeo ? `https://player.vimeo.com/video/${vimeo[1]}` : `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
  f.title = title || "Film";
  f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  f.loading = "lazy";
  return f;
}
const reelEl = $("[data-reel]");
if (reelEl && CONTENT.reel) {
  const r = CONTENT.reel;
  reelEl.innerHTML = `<p class="reel-title">${r.title}</p>`;
  const box = document.createElement("div");
  box.className = "filmstrip reel-frame";
  box.appendChild(videoEmbed(r.youtube, r.title));
  reelEl.appendChild(box);
  if (r.text) reelEl.insertAdjacentHTML("beforeend", `<p class="film-text">${r.text}</p>`);
}
const filmsEl = $("[data-films]");
CONTENT.films.forEach((film) => {
  const card = document.createElement("article");
  card.className = "film";
  card.innerHTML = `<p class="film-title">${film.title}${film.year ? ` <span>${film.year}</span>` : ""}</p>`;
  const strip = document.createElement("div");
  strip.className = "filmstrip";
  strip.appendChild(videoEmbed(film.youtube, film.title) || img(film.poster, film.title));
  card.appendChild(strip);
  if (film.text) card.insertAdjacentHTML("beforeend", `<p class="film-text">${film.text}</p>`);
  filmsEl.appendChild(card);
});

// animation loops
const loopsEl = $("[data-animations]");
(CONTENT.animations || []).forEach((a) => {
  const f = document.createElement("figure");
  f.className = "loop taped";
  f.style.setProperty("--tilt", tilt());
  f.innerHTML = `<video src="images/anim/${a.file}.mp4" poster="images/anim/${a.file}.jpg" autoplay loop muted playsinline preload="metadata"></video><figcaption>${a.title}</figcaption>`;
  loopsEl.appendChild(f);
});

// ---------- Pena Íntima: process story ----------
const penaEl = $("[data-pena]");
if (penaEl && CONTENT.pena) {
  const P = CONTENT.pena;
  const list = (arr, t) => arr.map((f) => ({ file: f, title: t }));
  const photo = (f, t, arr, i, cls = "") => {
    const fig = document.createElement("figure");
    fig.className = "taped " + cls;
    fig.style.setProperty("--tilt", tilt());
    fig.appendChild(img(f, t));
    fig.addEventListener("click", () => openLightbox(arr, i));
    return fig;
  };
  penaEl.innerHTML = `
    <div class="pena-head"><p class="tape-label big">${P.title}<br><small>Process</small></p><p class="pena-sub">${P.subtitle}</p></div>
    <div class="pena-row pena-concept"><div class="pena-hero"></div>
      <div class="note-card"><h3 class="label blue">Concept</h3><p>${P.concept}</p></div></div>

    <p class="step-label">Birth of idea</p>
    <div class="pena-row pena-birth"><div class="pena-pics"></div>
      <div class="note-card lined"><h3 class="nb-title">${P.birth.title}</h3><p class="nb-sub">${P.birth.subtitle}</p><p>${P.birth.text}</p></div></div>

    <p class="step-label">Development</p>
    <div class="pena-dev">
      <div class="sticky s-a">${P.development.notes[0]}</div>
      <div class="pena-strip"></div>
      <div class="sticky s-b">${P.development.notes[1]}</div>
      <div class="sticky s-c">${P.development.notes[2]}</div>
    </div>

    <p class="step-label">Building it</p>
    <div class="pena-row pena-build"><div class="pena-pics three"></div><div class="sticky s-d">${P.build.text}</div></div>

    <p class="step-label">Final installation</p>
    <div class="pena-final"></div>`;
  const heroList = list([P.hero], P.title);
  $(".pena-hero", penaEl).appendChild(photo(P.hero, P.title, heroList, 0, "big"));
  const bl = list(P.birth.images, "“My body is wrong” — process");
  P.birth.images.forEach((f, i) => $(".pena-birth .pena-pics", penaEl).appendChild(photo(f, bl[i].title, bl, i)));
  const dl = list(P.development.images, "Pena Íntima — sketches");
  P.development.images.forEach((f, i) => $(".pena-strip", penaEl).appendChild(photo(f, dl[i].title, dl, i)));
  const ul = list(P.build.images, "Pena Íntima — building the installation");
  P.build.images.forEach((f, i) => $(".pena-build .pena-pics", penaEl).appendChild(photo(f, ul[i].title, ul, i)));
  const fl = list(P.final, "Pena Íntima — final installation");
  P.final.forEach((f, i) => $(".pena-final", penaEl).appendChild(photo(f, fl[i].title, fl, i)));
}

// ---------- installations ----------
const instEl = $("[data-installations]");
CONTENT.installations.forEach((p) => {
  const a = document.createElement("article");
  a.className = "installation";
  a.innerHTML = `
    <p class="tape-label big">${p.title}<br><small>${p.subtitle || ""}</small></p>
    <div class="inst-grid">
      <div class="inst-photos"></div>
      <div class="inst-side"><div class="card notebook"><h3 class="label blue">Concept</h3><p>${p.text}</p></div></div>
    </div>`;
  const photos = $(".inst-photos", a);
  const list = p.images.map((f) => ({ file: f, title: p.title }));
  list.forEach((it, i) => {
    const f = document.createElement("figure");
    f.className = "taped";
    f.style.setProperty("--tilt", tilt());
    f.appendChild(img(it.file, p.title));
    f.addEventListener("click", () => openLightbox(list, i));
    photos.appendChild(f);
  });
  
  instEl.appendChild(a);
});

// ---------- lightbox (with prev / next) ----------
const lb = $("#lightbox");
let lbList = [], lbIdx = 0;
function showLb() {
  const it = lbList[lbIdx];
  const im = $("img", lb);
  im.src = W(it.file, false);
  im.alt = it.title || "";
  $(".caption", lb).textContent = it.title || "";
  $(".prev", lb).hidden = $(".next", lb).hidden = lbList.length < 2;
}
function openLightbox(list, idx) {
  lbList = list; lbIdx = idx; showLb();
  if (!lb.open) lb.showModal();
}
const step = (d) => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); };
$(".close", lb).onclick = () => lb.close();
$(".prev", lb).onclick = (e) => { e.stopPropagation(); step(-1); };
$(".next", lb).onclick = (e) => { e.stopPropagation(); step(1); };
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
document.addEventListener("keydown", (e) => {
  if (!lb.open) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

// ---- accents, mirroring the Readymag layout ----
// page titles: a star tucked on the top-left corner, a curl trailing off the right
$$(".page .torn").forEach((t, i) => addIcons(t, [
  ["star", "left:-14px;top:-14px", 30, ["yellow", "lilac", "pink", "blue", "green"][i % 5], -12, "twinkle"],
  ["curl", "right:-74px;top:30%", 22, ["blue", "pink", "green", "lilac", "rose"][i % 5], i % 2 ? 8 : -8],
]));
// about polaroid: stars sprinkled over the photo corners (like the photo on page 2)
const pol = $("#about .polaroid");
pol && addIcons(pol, [
  ["star", "right:-12px;top:20px", 34, "pink", 10, "twinkle"], ["star", "right:20px;top:-14px", 22, "lilac", -8],
  ["star", "left:-14px;bottom:70px", 26, "green", 14], ["curl", "left:-30px;bottom:-22px", 22, "green", -14],
]);
// small heads-up icons beside sub-headings
$$(".label.center").forEach((l, i) => addIcons(l, [
  i % 2 ? ["heart", "right:-34px;top:-8px", 22, "red", 12] : ["curl", "left:-66px;top:-6px", 18, "blue", -16],
]));
// a few icons peeking over the left/right edges of each panel
const EDGE = {
  about:        [["heart", "left:-16px;top:6%", 30, "blue", -10], ["star", "right:-16px;top:34%", 30, "lilac", 12, "twinkle"], ["curl", "left:-40px;top:62%", 24, "blue", 70], ["heart", "right:-14px;top:82%", 24, "rose", 8]],
  character:    [["star", "left:-16px;top:18%", 30, "yellow", -8, "twinkle"], ["heart", "right:-14px;top:44%", 26, "pink", 10], ["curl", "left:-42px;top:78%", 22, "lilac", 70]],
  storyboards:  [["heart", "right:-14px;top:12%", 26, "red", 12], ["star", "left:-16px;top:46%", 30, "blue", -10, "twinkle"], ["star", "right:-14px;top:80%", 24, "yellow", 6]],
  backgrounds:  [["curl", "right:-44px;top:20%", 24, "green", -70], ["star", "left:-16px;top:52%", 28, "pink", 10, "twinkle"], ["heart", "right:-14px;top:84%", 24, "lilac", -8]],
  illustrations:[["star", "left:-16px;top:10%", 30, "lilac", -6, "twinkle"], ["heart", "right:-14px;top:30%", 26, "pink", 10], ["curl", "left:-42px;top:58%", 22, "blue", 70], ["star", "right:-16px;top:84%", 28, "yellow", 12]],
  comics:       [["heart", "left:-14px;top:22%", 28, "red", -10], ["star", "right:-16px;top:58%", 30, "lilac", 8, "twinkle"], ["curl", "left:-44px;top:80%", 22, "blue", 70]],
  films:        [["star", "left:-16px;top:14%", 30, "yellow", 10, "twinkle"], ["curl", "right:-44px;top:42%", 22, "pink", -70], ["heart", "left:-14px;top:78%", 26, "lilac", 8]],
  fineart:      [["heart", "left:-14px;top:12%", 28, "rose", 8], ["star", "left:-16px;top:40%", 28, "blue", -10, "twinkle"], ["curl", "right:-42px;top:70%", 22, "green", -70]],
  resume:       [["star", "left:-16px;top:20%", 30, "pink", -8, "twinkle"], ["heart", "right:-14px;top:60%", 26, "blue", 10], ["star", "left:-12px;top:78%", 20, "green", 14]],
};
Object.entries(EDGE).forEach(([id, list]) => {
  const p = document.getElementById(id);
  p && addIcons(p, list.map((a) => { const b = [...a]; b[5] = ((b[5] || "") + " edge").trim(); return b; }));
});
// the occasional star or heart on the corner of a piece (not every card)
function cornerIcons(root) {
  $$(".pin-card", root).forEach((c, i) => {
    if (i % 5 !== 2 || c._ic) return;
    c._ic = 1;
    addIcons(c, [[i % 2 ? "heart" : "star", "right:-12px;bottom:34px", 24, ["pink", "lilac", "blue", "yellow"][i % 4], 12]]);
  });
}
$$(".gallery").forEach(cornerIcons);
// reel: a star and a curl framing the video
const reel = $(".reel");
reel && addIcons(reel, [["star", "left:-26px;top:30px", 34, "yellow", -10, "twinkle"], ["curl", "right:-60px;bottom:40px", 24, "pink", -20], ["heart", "right:-18px;top:-14px", 26, "red", 14]]);
// installation concept notes: a heart pinned to the corner
// Pena Íntima: a few icons around the process steps
$$(".pena .step-label").forEach((l, i) => addIcons(l, [[["star", "heart", "curl", "star"][i % 4], i % 2 ? "right:-40px;top:-6px" : "left:-46px;top:-4px", 24, ["yellow", "pink", "blue", "lilac"][i % 4], i % 2 ? 10 : -12, "twinkle"]]));
$$(".installation .inst-side .card").forEach((c, i) => addIcons(c, [["star", "right:-12px;top:-12px", 26, i ? "yellow" : "lilac", 10, "twinkle"]]));
// fill the space under each concept note so the right column doesn't end abruptly
function fillInstallations() { $$(".installation").forEach((inst) => {
  const side = $(".inst-side", inst), photos = $(".inst-photos", inst);
  if (!side || !photos) return;
  requestAnimationFrame(() => setTimeout(() => {
    const spare = photos.offsetHeight - side.offsetHeight;
    if (spare > 160 && !side._filled) { side._filled = 1; const g = doodles(); g.style.height = Math.min(spare - 20, 260) + "px"; g.style.width = "100%"; side.appendChild(g); }
  }, 400));
}); }
window.addEventListener("fineart-shown", () => setTimeout(fillInstallations, 300));
window.addEventListener("load", () => { if (location.hash === "#fineart") fillInstallations(); });

// phone cover: a few icons in clear spots (desktop keeps its own scatter)
const coverBody = $(".folder--cover .folder__body");
coverBody && addIcons(coverBody, [
  ["heart", "left:10%;top:52%", 24, "lilac", -10, "m-only twinkle"], ["star", "right:9%;top:50%", 28, "yellow", 12, "m-only twinkle"],
  ["curl", "left:36%;bottom:4%", 20, "blue", 0, "m-only"], ["heart", "right:30%;bottom:22%", 18, "red", 8, "m-only"],
  ["star", "left:8%;top:6%", 20, "pink", -8, "m-only"],
]);

// ---------- phone menu ----------
const mMenu = $(".m-menu"), mBurger = $(".m-burger");
if (mMenu) {
  $$(".tabs .tab").forEach((t) => {
    const a = document.createElement("a");
    a.href = t.getAttribute("href");
    a.textContent = t.textContent;
    a.style.setProperty("--tab", t.style.getPropertyValue("--tab"));
    a.addEventListener("click", () => toggleMenu(false));
    mMenu.appendChild(a);
  });
  const toggleMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    mBurger.setAttribute("aria-expanded", open);
  };
  window.toggleMenu = toggleMenu;
  mBurger.addEventListener("click", () => toggleMenu(!document.body.classList.contains("menu-open")));
  document.addEventListener("click", (e) => { if (!e.target.closest(".m-head")) toggleMenu(false); });
}

// ---------- cover <-> folder + tab routing ----------
const cover = $("#cover");
const portfolio = $("#portfolio");
const pages = $$(".page");
const tabs = $$(".tabs .tab");

function show(id) {
  if (!id) { cover.hidden = false; portfolio.hidden = true; return; }
  cover.hidden = true;
  portfolio.hidden = false;
  pages.forEach((p) => (p.hidden = p.id !== id));
  tabs.forEach((t) => t.classList.toggle("active", t.getAttribute("href") === "#" + id));
  $$(".m-menu a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  const act = tabs.find((t) => t.classList.contains("active"));
  act && act.scrollIntoView({ inline: "center", block: "nearest" });
  layoutVisible();
  if (id === "fineart") window.dispatchEvent(new Event("fineart-shown"));
  requestAnimationFrame(() => window.scrollTo(0, 0));
}
function route() {
  const id = location.hash.slice(1);
  show(pages.some((p) => p.id === id) ? id : null);
}
$("#openFolder").onclick = () => {
  cover.classList.add("opening");
  setTimeout(() => { cover.classList.remove("opening"); location.hash = "about"; }, 350);
};
window.addEventListener("hashchange", route);
route();
// browsers jump to #section on first load, which hides the tabs — undo that
window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, 0), 0));

$("#year").textContent = new Date().getFullYear();
