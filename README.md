# hubbo — LORDTONY portfolio site

Static personal portfolio for a low-level programmer / ROM-hacker / CTF player
("LORDTONY"). Deliberately over-the-top 90s/vaporwave "Web 1.0" aesthetic:
neon sunset grid, CRT scanlines, marquees, a Windows-95 window chrome, a fake
WinAmp player, a hit counter, and a Konami-code rave-mode easter egg. This is
someone's unhinged personal portfolio, not a corporate site — when asked to
change or add things, lean into the theme rather than sanding it down.

Live at vapeanddab.com (see `CNAME`), served as a GitHub Pages static site
from this repo (`itchy-squid/hubbo`).

## Stack

Plain HTML + CSS + vanilla JS. No framework, no build step, no bundler, no
npm dependencies. Open `index.html` in a browser (or serve the folder with
any static file server) and it just works.

```
python3 -m http.server 8000   # from the repo root, then visit localhost:8000
```

**Do not reintroduce a framework or a CDN-loaded runtime.** This site used to
run on a proprietary "Design Component" runtime (`support.js` /
`image-slot.js`) that dynamically fetched React from `unpkg.com` at page
load. That's gone now — it was a real reliability risk (blank page if the
CDN fetch fails, blocked, or changes) and made every edit go through a
bespoke templating DSL instead of plain HTML. `support.js` and
`image-slot.js` are no longer referenced by anything; they may still be
sitting in this folder untracked (left in place because the environment this
was cleaned up from couldn't delete files) — safe to delete.

## File map

- `index.html` — all markup. Structural only; no inline `style=` attributes
  for anything reusable (see `style.css`).
- `style.css` — every visual rule. Design tokens (colors, fonts) are CSS
  custom properties in `:root` at the top — change the palette there, not by
  hunting for hex codes. Reusable component classes: `.btn-win95`,
  `.win-card` / `.win-titlebar` / `.win-body` (the Windows-95 window chrome
  used by project cards and both popups), `.badge`, `.tag-chip`,
  `.marquee-*`, `.media-*` (the video archive player), `.tape-*` (the
  "Caught on Tape" clips popup), `.rave-*` (rave mode).
- `script.js` — all data and behavior. Content lives in three arrays at the
  top of the file: `FEATURED_PROJECTS`, `MORE_PROJECTS`, `VIDEO_ARCHIVE`.
  **To add a project or video, edit these arrays — nothing else needs to
  change.** Cards, tabs, filters, and counts are all derived from them at
  render time. Below the data: render functions, then event wiring at the
  bottom in the `DOMContentLoaded` handler.
- `assets/` — real images (avatar is currently an external GitHub avatar
  URL, not local; `gigachad.jpg` is the rave-mode easter-egg image).
- `CNAME`, `favicon.ico` — GitHub Pages custom domain + site icon.

Project screenshots for the two featured cards were never supplied. Rather
than fake a "drop an image here" placeholder UI (which read as a modern,
overly-helpful affordance out of place on this site), the `<img>` tags just
point at `assets/<slug>.png` paths that don't exist yet — the browser's
native broken-image icon on a plain gray box is the placeholder, and it's
period-accurate jank rather than a design compromise. Drop a real
`assets/<slug>.png` matching a project's slugified name (see `slug()` in
`script.js`) and it'll just start working, no markup changes needed.

## Behavior reference (all in `script.js`)

- **Hit counter** — `localStorage['lt_hits']`, increments on every load,
  displayed as `1337000 + n` zero-padded to 8 digits. Resets if the visitor
  clears site data; that's expected, matches the original joke.
- **Video archive filter tabs** — click sets `state.vidFilter`, re-renders
  the list + tab styling + status bar. `ALL` plus one tab per tag in
  `TAG_ORDER`.
- **Caught on Tape popup** — `.open-tape` buttons carry
  `data-project="<name>"`; click looks the project up in
  `PROJECTS_BY_NAME` and opens `#tape-popup` at a randomized position.
- **Now Playing / equalizer** — `#play-btn` toggles `state.playing`; the 22
  equalizer bars each get a randomized animation duration/delay generated
  once on load.
- **Rave mode** — triggered by the footer `[ if u dare ]` link or the
  Konami code (↑↑↓↓←→←→ B A, tracked via a `keydown` listener on `window`).
  Toggles the `.rave` class on `#lt-root` (which drives the page-wide
  hue-rotate animation) and un-hides `#rave-overlay`.
- **Cursor sparkle trail** — `mousemove` listener, throttled to ~30ms,
  spawns a short-lived glyph at the cursor.

## Gotchas learned the hard way (read before touching layout/JS)

**Fixed-position elements must not live inside anything with a CSS
`filter`.** `#tape-popup` and `#rave-overlay` are deliberately siblings of
`#lt-root`, not children of it, even though visually they belong with the
rest of the page. Rave mode applies `filter: hue-rotate(...)` to `#lt-root`
via the `ravehue` animation, and per spec, an element with a non-`none`
filter becomes a new containing block for any `position: fixed`
descendants — their "fixed to the viewport" positioning silently becomes
"fixed to that ancestor's box" instead, which for a full-page element means
the popup can render hundreds of pixels off-screen. This bit the rave-mode
GIGACHAD popup during the rewrite; don't move those two overlays back
inside `#lt-root`.

**If you're an agent working through a device file-bridge (stage/commit
tools rather than direct filesystem access) and you overwrite an existing
file with shorter content, verify the byte count/checksum afterward.**
During this rewrite, replacing the old 32KB `index.html` with the new ~8.5KB
version left ~24KB of trailing NUL-byte padding on disk — the write
replaced the first N bytes but didn't truncate the file to the new length.
It was silent: the tool reported success, and a plain `head`/`grep` of the
file looked fine because the corruption was only in the untouched tail.
Caught by comparing `md5sum` of the local source against the remote file. If
you don't have a way to checksum, at minimum compare `wc -c` against the
source file's known size after any overwrite that shrinks a file.

**Google Fonts and the GitHub avatar URL are live network dependencies.**
Previewing in a network-sandboxed environment will show the page with
fallback fonts and a broken avatar image — that's the sandbox, not a bug.
Don't chase it.

## Deploying

Commit and push to `main`; GitHub Pages serves it directly (no build step,
no Actions workflow needed). This repo's git identity historically hasn't
been configured inside the automation environments used to edit it, so
commits have generally been made by the human via their own git client
rather than by an agent — check before assuming you can commit.
