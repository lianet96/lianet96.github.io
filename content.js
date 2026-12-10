/* ============================================================
   EDIT YOUR WORK HERE  ✏️
   This is the only file you need to touch to add art or films.

   To add a piece:
   1. Upload the image into images/work/ on GitHub
   2. Copy a line in the right section and change file + title
      - built-in pieces are written without ".webp" (they also have a
        small "-sm" copy). Your new uploads: write the full name,
        e.g. file: "moth-girl.jpg"
   3. Commit — the site updates in about a minute.
   ============================================================ */

const CONTENT = {
  /* ---------- ABOUT PAGE HIGHLIGHTS (link to a tab) ---------- */
  highlights: [
    { file: "cd-john-white",   title: "Character Design", link: "#character" },
    { file: "sb-best-brush-1", title: "Storyboards",      link: "#storyboards" },
    { file: "bg-alley",        title: "Backgrounds",      link: "#backgrounds" },
    { file: "mer-trio",        title: "Illustration",     link: "#illustrations" },
  ],

  /* ---------- CHARACTER DESIGN ---------- */
  characterDesign: [
    { file: "cd-john-white",        title: "John White — turnaround, expressions & props (All Shook Up!)" },
    { file: "cd-laydis-turnaround", title: "Laydis — color turnaround (original pilot)" },
    { file: "cd-laydis-sketch",     title: "Laydis — rough turnaround" },
    { file: "fan-angel-devil",      title: "Angel & Devil — designs (Best Brush)" },
    { file: "asu-cast-sketches-1",  title: "All Shook Up! — cast exploration" },
    { file: "asu-cast-sketches-2",  title: "Rose, the Pink Ladies & friends — exploration" },
    { file: "asu-cast-sketches-3",  title: "John & the greaser — acting sketches" },
  ],

  /* ---------- STORYBOARDS ---------- */
  storyboards: [
    { title: "Best Brush", text: "An artist can't pick a brush — so the angel and devil on her shoulders weigh in.",
      pages: [
        { file: "sb-best-brush-1", title: "Best Brush — page 1" },
        { file: "sb-best-brush-2", title: "Best Brush — page 2" },
        { file: "sb-best-brush-3", title: "Best Brush — page 3" },
      ] },
    { title: "All Shook Up! — Scene 1", text: "Opening diner scene: pans, an ice-cream slurp and a first blink.",
      pages: [
        { file: "asu-storyboard-1", title: "All Shook Up! — scene 1, page 1" },
        { file: "asu-storyboard",   title: "All Shook Up! — scene 1, page 2" },
      ] },
    { title: "Music video concept", text: "Rough thumbnails for a psychedelic music video.",
      pages: [
        { file: "sb-music-video", title: "Music video — thumbnails" },
      ] },
  ],

  /* ---------- BACKGROUNDS & 3D ---------- */
  backgrounds: [
    { file: "bg-alley",           title: "Back Alley — background paint" },
    { file: "bg-diner-ext",       title: "Diner at Night — exterior" },
    { file: "bg-diner",           title: "Diner — interior (grayscale)" },
    { file: "asu-color-key",      title: "Diner — color key" },
    { file: "bg-diner-sketch",    title: "Diner — layout sketch" },
    { file: "bg-teal-interior",   title: "Teal Room — background" },
    { file: "bg-landscape-slime", title: "Slime Falls — background" },
    { file: "3d-crystals",        title: "Crystal Lake — 3D render (Blender)" },
    { file: "3d-kibby",           title: "Good Luck Kitty — 3D sculpt (Blender)" },
    { file: "3d-turtle-head",     title: "Turtle head — 3D sculpt" },
  ],

  /* ---------- ILLUSTRATION ----------
     group: "originals" | "merboys" | "fanart" */
  illustrations: [
    { file: "orig-covered",       title: "Covered",                 group: "originals" },
    { file: "orig-uncovered",     title: "Uncovered",               group: "originals" },
    { file: "orig-blue-mirror",   title: "Blue Hour",               group: "originals" },
    { file: "orig-pink-sketch",   title: "Pink Study",              group: "originals" },
    { file: "orig-human-stew",    title: "Human Stew",              group: "originals" },
    { file: "orig-curled",        title: "Curled",                  group: "originals" },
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
  ],

  /* ---------- COMICS ---------- */
  comics: [
    {
      title: "All Shook Up!",
      blurb: "A 1950s rom-com comic about John White, a bookish boy in a bow tie, and the greaser who sweeps him off his feet. I wrote it and did everything else too: character design, environments, storyboards, thumbnails and final pages.",
      cover: "asu-cover",
      extras: [
        { file: "cd-john-white",   title: "John White — character sheet" },
        { file: "asu-stickers",    title: "Sticker sheet" },
        { file: "asu-color-key",   title: "Diner — color key" },
        { file: "bg-diner-ext",    title: "Diner — exterior" },
      ],
      pages: ["asu-page-09", "asu-page-10", "asu-page-11", "asu-page-12", "asu-page-13", "asu-page-14", "asu-page-15"],
    },
  ],

  /* ---------- FILMS ----------
     youtube: the ID after "v=" in a YouTube link (or a full YouTube / Vimeo link) */
  films: [
    { title: "Acceptance", year: 2025, youtube: "r12gYlTEO1Y",
      text: "Short film. A surreal look at self-image and emotional honesty." },
    { title: "Pena Íntima", year: 2024, youtube: "adlFV3cI6DU",
      text: "Installation film. Screened at the Chroma Art Film Festival." },
    { title: "Behind the Scenes", year: "", youtube: "BMqsjLgR6Yc",
      text: "Process, experiments and tiny obsessions behind bigger projects." },
  ],
  filmStills: [
    { file: "film-acceptance-1", title: "Acceptance — still" },
    { file: "film-acceptance-2", title: "Acceptance — still" },
    { file: "film-anxiety",      title: "Anxiety — still" },
  ],

  /* hand-drawn animation loops (mp4 in images/anim/) */
  animations: [
    { file: "anim-eyes",  title: "Blink — hand-drawn loop" },
    { file: "anim-hands", title: "Hands — hand-drawn loop" },
    { file: "anim-arm",   title: "Reach — hand-drawn loop" },
  ],

  /* ---------- FINE ART: INSTALLATIONS ---------- */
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
      text: "A walk-through room of hanging synthetic hair lit by projected light — soft, uncanny and intimate. Shown here as the concept render and the built installation.",
      images: ["3d-bfa-hair-room", "inst-hair-1", "inst-hair-2"],
    },
  ],

  /* ---------- FINE ART: PAINTING & PRINT ---------- */
  paintings: [
    { file: "trad-7490",           title: "Winter Night — acrylic" },
    { file: "trad-caged-fairy",    title: "Caged Fairy — acrylic" },
    { file: "trad-tree-swirl",     title: "Night Blossom — acrylic" },
    { file: "trad-7493",           title: "Paris — acrylic" },
    { file: "trad-sunset-palms",   title: "Sunset Palms — acrylic" },
    { file: "trad-poinsettia",     title: "Poinsettia — acrylic" },
    { file: "trad-leo-painting",   title: "Leo — acrylic (fan art)" },
    { file: "trad-print-halftone", title: "Halftone print" },
    { file: "design-heart-pin",    title: "Heart — enamel pin design" },
  ],
};
