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
// doodle icons (stars, hearts, squiggles) like on my Readymag site
const DOODLE_COLORS = ["#f08bd0", "#c69af0", "#7cc3ef", "#f3d36b", "#9ccc6a", "#ff9db8"];
const DOODLE_SETS = [
  [["star", 18, 22, 40], ["heart", 58, 12, 30], ["squiggle", 30, 62, 0], ["star", 74, 58, 26], ["heart", 12, 74, 24]],
  [["heart", 22, 20, 34], ["star", 64, 30, 44], ["star", 18, 66, 24], ["squiggle", 46, 72, 0], ["heart", 78, 78, 22]],
  [["squiggle", 12, 18, 0], ["star", 66, 14, 30], ["heart", 40, 46, 38], ["star", 80, 70, 22], ["star", 16, 76, 30]],
];
let _dd = 0;
function doodles(cls = "") {
  const box = document.createElement("div");
  box.className = "doodles " + cls;
  box.setAttribute("aria-hidden", "true");
  const set = DOODLE_SETS[_dd % DOODLE_SETS.length];
  set.forEach(([shape, x, y, size], i) => {
    const d = document.createElement("span");
    d.className = "deco " + shape;
    d.style.cssText = `left:${x}%;top:${y}%;--c:${DOODLE_COLORS[(i + _dd) % DOODLE_COLORS.length]};` +
      (size ? `width:${size}px;height:${size}px;` : "") + `animation-delay:${(i * 0.4).toFixed(1)}s`;
    box.appendChild(d);
  });
  _dd++;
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
function layoutGallery(g) {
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
  $(".inst-side", a).appendChild(doodles("side"));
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

$$("[data-doodles]").forEach((el) => el.appendChild(doodles("fill")));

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
  layoutVisible();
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
