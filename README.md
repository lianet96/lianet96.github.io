# Lianet R. — Portfolio

Scrapbook-style portfolio for Lianet Rodriguez (Pastel Prizm), hosted free on GitHub Pages at **https://lianet96.github.io**.

## Adding new work

1. Open `images/work/` on GitHub → **Add file → Upload files** → drop your image in (JPG, PNG or WebP all work).
2. Open `content.js` → click the ✏️ pencil → copy a line in the right section and change it, e.g.

   ```js
   { file: "moth-girl", title: "Moth Girl", group: "originals" },
   ```

   Use the full file name, e.g. `file: "moth-girl.jpg"`. (The built-in pieces are listed without `.webp` because they also have a small `-sm` copy for faster loading.)
3. **Commit changes.** The site updates in about a minute.

| Section | Where to edit in `content.js` |
|---|---|
| About page highlights | `highlights` |
| Character Design | `characterDesign` |
| Storyboards | `storyboards` — one entry per board set, with its pages |
| Backgrounds & 3D | `backgrounds` |
| Illustration (with filter chips) | `illustrations` — `group` is `originals`, `merboys` or `fanart` |
| Comics | `comics` — cover, extras and the page list |
| Animation & Film | `films` (YouTube ID or link), `animations` (mp4 loops in `images/anim/`), `filmStills` |
| Fine Art | `installations` and `paintings` |
| Resume | replace `resume.pdf` |

## Previous site

The older version of this site is saved in the git history (commit `3b55ba0`).
