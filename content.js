/* ============================================================
   EDIT YOUR WORK HERE  ✏️
   This is the only file you need to touch to add art or films.

   To add a piece:
   1. Upload the image into images/work/ on GitHub
   2. Copy one of the lines below, change the file name + title
   (Optional: also upload a smaller copy named  name-sm.webp  for
    faster loading — if you don't, the big one is used.)
   ============================================================ */

const CONTENT = {
  /* ---------- ILLUSTRATIONS ----------
     group: "originals" | "merboys" | "fanart" | "backgrounds" */
  illustrations: [
    { file: "orig-covered",       title: "Covered",                 group: "originals" },
    { file: "orig-uncovered",     title: "Uncovered",               group: "originals" },
    { file: "orig-blue-mirror",   title: "Blue Hour",               group: "originals" },
    { file: "orig-pink-sketch",   title: "Pink Study",              group: "originals" },
    { file: "orig-curled",        title: "Curled",                  group: "originals" },
    { file: "orig-human-stew",    title: "Human Stew",              group: "originals" },
    { file: "orig-popart-panels", title: "Pop Panels",              group: "originals" },
    { file: "orig-couple",        title: "Couple",                  group: "originals" },
    { file: "design-collage-1970",title: "1970 Collage",            group: "originals" },

    { file: "mer-trio",           title: "Merboys",                 group: "merboys" },
    { file: "mer-crying",         title: "Merboys — Tears",         group: "merboys" },
    { file: "mer-portrait",       title: "Merboys — Family Portrait", group: "merboys" },
    { file: "mer-sunset",         title: "Merboys — Sunset",        group: "merboys" },
    { file: "mer-comic-panels",   title: "Merboys — Comic",         group: "merboys" },
    { file: "mer-comic-end",      title: "Merboys — The End",       group: "merboys" },

    { file: "fan-alastor",        title: "Alastor (fan art)",       group: "fanart" },
    { file: "fan-charlie",        title: "Charlie (fan art)",       group: "fanart" },
    { file: "fan-loona",          title: "Loona (fan art)",         group: "fanart" },
    { file: "fan-run-barbie",     title: "Run! Barbie (fan art)",   group: "fanart" },
    { file: "fan-mitsuri-sticker",title: "Mitsuri sticker (fan art)", group: "fanart" },
    { file: "fan-tanktop",        title: "Tank Top (fan art)",      group: "fanart" },
    { file: "fan-angel-devil",    title: "Angel & Devil",           group: "fanart" },

    { file: "bg-landscape-slime", title: "Slime Falls — background", group: "backgrounds" },
    { file: "bg-diner",           title: "Diner — background",      group: "backgrounds" },
    { file: "3d-turtle-head",     title: "Leo — 3D sculpt",         group: "backgrounds" },
  ],

  /* ---------- COMICS ---------- */
  comics: [
    {
      title: "All Shook Up!",
      blurb: "A 1950s rom-com BL comic about John White, a bookish boy with a bow tie, and the greaser who sweeps him off his feet. I wrote, designed and drew the whole thing — characters, environments, storyboards and pages.",
      cover: "asu-cover",
      extras: [
        { file: "asu-stickers",   title: "Sticker sheet" },
        { file: "asu-sketches",   title: "Character sketches" },
        { file: "asu-storyboard", title: "Storyboard — Scene 1" },
        { file: "bg-diner",       title: "Diner background" },
      ],
      pages: ["asu-page-09", "asu-page-10", "asu-page-11", "asu-page-12"],
    },
  ],

  /* ---------- FILMS ----------
     youtube: the ID after "v=" in a YouTube link (or a full YouTube / Vimeo link) */
  films: [
    { title: "Acceptance", year: 2025, youtube: "r12gYlTEO1Y",
      text: "A short film exploring self-image and emotional honesty through surreal storytelling." },
    { title: "Pena Íntima", year: 2024, youtube: "adlFV3cI6DU",
      text: "Screened at the Chroma Art Film Festival. A poetic installation film merging art and vulnerability." },
    { title: "Behind the Scenes", year: "", youtube: "BMqsjLgR6Yc",
      text: "Process, experiments, and tiny obsessions feeding bigger projects." },
  ],
  filmStills: [
    { file: "film-acceptance-1", title: "Acceptance — still" },
    { file: "film-acceptance-2", title: "Acceptance — still" },
    { file: "film-anxiety",      title: "Anxiety — still" },
  ],

  /* hand-drawn animation loops (mp4 in images/anim/) */
  animations: [
    { file: "anim-eyes",  title: "Blink" },
    { file: "anim-hands", title: "Hands" },
    { file: "anim-arm",   title: "Reach" },
  ],

  /* ---------- INSTALLATIONS ---------- */
  installations: [
    {
      title: "Pena Íntima",
      subtitle: "Projection on tulle · 2024",
      text: "Pena Íntima explores the quiet emotional landscape of womanhood through the symbolism of menstruation. Blending organic forms with ornamental imagery, the work reflects on the tension between the natural body and the cultural expectations imposed upon it. Blood — often hidden or treated with shame — becomes a visual language for vulnerability, resilience, and cyclical transformation.",
      images: ["inst-pena-02", "inst-pena-03"],
    },
    {
      title: "BFA Installation",
      subtitle: "Hair curtain + projection",
      text: "A walk-through room of hanging synthetic hair lit by projected light — soft, uncanny and intimate. Shown here as the concept painting and the built installation.",
      images: ["3d-bfa-hair-room", "inst-hair-1", "inst-hair-2"],
    },
  ],

  /* ---------- PAINTINGS & PRINT ---------- */
  paintings: [
    { file: "trad-7490",           title: "Winter Night — acrylic" },
    { file: "trad-7493",           title: "Paris — acrylic" },
    { file: "trad-print-halftone", title: "Halftone print" },
  ],
};
