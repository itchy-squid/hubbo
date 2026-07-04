// ==========================================================================
// LORDTONY portfolio — data + behavior
// No framework, no CDN dependency. Just DOM APIs.
// ==========================================================================

// ---- Content -------------------------------------------------------------
// Edit these arrays to add/remove projects and video-archive entries.
// Everything downstream (cards, tabs, filtering, popups) is derived from them.

const FEATURED_PROJECTS = [
  {
    name: 'MMBN3-PERFECT',
    lang: 'ASSEMBLY',
    badge: 'GBA ROM HACK',
    jp: '完全版',
    desc: 'A ROM hack for Mega Man Battle Network 3: Blue that ports EVERYTHING from the White version and files down the game’s sharpest frustrations. Hand-patched ARM/THUMB, one byte at a time.',
    url: 'https://github.com/LordTony/MMBN3-Perfect',
    videos: [
      { title: 'MistMan, uninvited guest', url: 'https://youtu.be/C9ZjnbVjECc' },
      { title: 'Illegal chips + NeoGutsMan(?!)', url: 'https://youtu.be/SAw3_mt4iCM' },
      { title: 'Shops, custom chips & NavRcycl', url: 'https://youtu.be/rTv-X7h4QZ0' },
      { title: 'Big Megaman — baby’s first hack', url: 'https://youtu.be/Zw-sMR6Bc14' },
      { title: 'Style changes & hand-size knobs', url: 'https://youtu.be/8wbcg4qi31Q' },
      { title: 'Zenny, Bug Frags & Press', url: 'https://youtu.be/MPSlhuP-AJg' }
    ]
  },
  {
    name: 'LAGLESS-METROID',
    lang: 'ASSEMBLY',
    badge: 'NES / 6502',
    jp: '低遅延',
    desc: 'Getting NES Metroid to run with as little lag as humanly possible — no mapper swap, no extra banks. Just brutal 6502 hand-tuning inside the original cartridge budget.',
    url: 'https://github.com/LordTony/LaglessMetroidProject',
    videos: []
  }
];

const MORE_PROJECTS = [
  {
    name: 'AnniFarm',
    lang: 'PYTHON',
    desc: 'Auto-logs into D2R the instant an Annihilus charm is about to spawn. Botting, but make it patient.',
    url: 'https://github.com/LordTony/AnniFarm',
    videos: []
  },
  {
    name: 'MegaManXRandomizer',
    lang: 'PYTHON',
    desc: 'Randomizes which weapon each Maverick hands you in Mega Man X. Chaos-certified runs only.',
    url: 'https://github.com/LordTony/MegaManXRandomizer',
    videos: [
      { title: 'Randomizer devlog (loses on cam)', url: 'https://youtu.be/sccfTn8Eg5M' },
      { title: 'Ride Armor hack, zero profit', url: 'https://youtu.be/LtrfQOFnOOc' }
    ]
  }
];

const VIDEO_ARCHIVE = [
  { title: 'AmateursCTF: byte-smuggling a flag', tag: 'CTF', desc: 'No letters, no braces, no quotes — just spite until a flag falls out.', url: 'https://youtu.be/CW8zqmxoEv4' },
  { title: 'picoCTF: a shell with no letters', tag: 'CTF', desc: 'Running commands on Linux when letters are banned. Like this.', url: 'https://youtu.be/fyRw0JmmggY' },
  { title: 'AngstromCTF: SecureVault ×3', tag: 'CTF', desc: 'Solved three separate ways, because once was never enough.', url: 'https://youtu.be/7wnh4iCIK6E' },
  { title: 'Halls of Torment save heist', tag: 'SAVE HACK', desc: 'Hacking the crap out of Halls of Torment’s save file.', url: 'https://youtu.be/sx-oHRbPFbE' },
  { title: 'HoloCure save hacking', tag: 'SAVE HACK', desc: 'Hacking Vampire Survivors — I mean HoloCure. Notice him, Kronii.', url: 'https://youtu.be/knD5x30y_20' },
  { title: 'Wordle, submitted illegally fast', tag: 'GAME HACK', desc: 'The daily puzzle wasn’t submitting fast enough, so.', url: 'https://youtu.be/s1M0JZFM9yI' },
  { title: 'Cookie Clicker, thoroughly cheated', tag: 'GAME HACK', desc: 'Grandmas were never going to keep up anyway.', url: 'https://youtu.be/E6VL2KVURjM' },
  { title: 'Automating Cookie Clicker fully', tag: 'GAME HACK', desc: 'The honest way to cheat: let the bot do it.', url: 'https://youtu.be/DGULJuTU1Ag' },
  { title: 'Wordle Peaks solver: code review', tag: 'CODE', desc: 'Walking through how the auto-solver actually works.', url: 'https://youtu.be/u-eNOSqOrSk' },
  { title: 'Wordle Peaks solver in action', tag: 'CODE', desc: 'Doing the puzzle so you don’t have to.', url: 'https://youtu.be/o7ssqz94j7g' },
  { title: 'LTRAC: C# RNG seeds deep-dive', tag: 'CODE', desc: 'Why random seeds matter more than you think.', url: 'https://youtu.be/XZD1W5VayN0' },
  { title: 'Bad Apple in ASCII, pt.1', tag: 'ASCII', desc: 'Bad Apple in ASCII on a console — a deeply unnecessary journey.', url: 'https://youtu.be/FkNkOVj7suo' },
  { title: 'Bad Apple on a Kali terminal', tag: 'ASCII', desc: 'ASCII Bad Apple on a Kali Terminator console. Why not.', url: 'https://youtu.be/rGJQDc-sFmY' }
];

const TAG_ORDER = ['CTF', 'GAME HACK', 'SAVE HACK', 'CODE', 'ASCII'];
const TAG_COLORS = { 'CTF': '#29fff5', 'GAME HACK': '#ffe74c', 'SAVE HACK': '#ff4fd8', 'CODE': '#6bff9e', 'ASCII': '#b06bff' };

const PROJECTS_BY_NAME = {};
FEATURED_PROJECTS.concat(MORE_PROJECTS).forEach(p => { PROJECTS_BY_NAME[p.name] = p; });

// ---- State -----------------------------------------------------------------
const state = {
  vidFilter: 'ALL',
  playing: true,
  rave: false
};

// ---- Helpers -----------------------------------------------------------------
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Filename-safe slug for a project's screenshot, e.g. 'MMBN3-PERFECT' -> 'mmbn3-perfect'.
// No screenshots ship with the site yet, so these intentionally 404 — see README.
function slug(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ---- Project cards -----------------------------------------------------------
function projectCardHTML(p, featured) {
  const hasVids = p.videos && p.videos.length > 0;
  const size = featured ? 'lg' : 'sm';
  const watchLabel = featured ? 'WATCH CLIPS' : 'CLIPS';
  const watchBtn = hasVids
    ? `<a href="#" class="btn-win95 ${size} open-tape" data-project="${esc(p.name)}"><span class="play-icon">▶</span> ${watchLabel} (${p.videos.length})</a>`
    : '';

  if (featured) {
    return `
      <div class="win-card featured">
        <div class="win-titlebar featured">
          <span class="win-titlebar-text featured">C:\\HACKS\\${esc(p.name)}.asm</span>
          <span class="win-btns">
            <span class="win-btn-icon lg">_</span>
            <span class="win-btn-icon lg">□</span>
            <span class="win-btn-icon lg">×</span>
          </span>
        </div>
        <div class="win-body featured">
          <div class="card-content-row">
            <img class="card-shot" src="assets/${esc(slug(p.name))}.png" alt="${esc(p.name)} screenshot">
            <div class="card-info">
              <div class="card-title-row">
                <h3 class="card-title">${esc(p.name)}</h3>
                <span class="card-title-jp">${p.jp}</span>
              </div>
              <div class="card-tags">
                <span class="tag-chip lang">${esc(p.lang)}</span>
                <span class="tag-chip badge">${esc(p.badge)}</span>
              </div>
              <p class="card-desc">${esc(p.desc)}</p>
              <div class="card-actions">
                <a href="${p.url}" target="_blank" rel="noopener" class="btn-win95 lg">&gt; VIEW SOURCE</a>
                ${watchBtn}
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="win-card more more-card">
      <div class="win-titlebar more">
        <span class="win-titlebar-text more">${esc(p.name)}.exe</span>
        <span class="win-btn-icon sm">×</span>
      </div>
      <div class="win-body more">
        <span class="tag-chip lang">${esc(p.lang)}</span>
        <p class="card-desc">${esc(p.desc)}</p>
        <div class="card-actions">
          <a href="${p.url}" target="_blank" rel="noopener" class="btn-win95 sm">&gt; SRC</a>
          ${watchBtn}
        </div>
      </div>
    </div>`;
}

function renderProjects() {
  document.getElementById('featured-list').innerHTML =
    FEATURED_PROJECTS.map(p => projectCardHTML(p, true)).join('');
  document.getElementById('more-list').innerHTML =
    MORE_PROJECTS.map(p => projectCardHTML(p, false)).join('');
}

// ---- Media player (video archive) -------------------------------------------
function renderMediaPlayer() {
  const shown = state.vidFilter === 'ALL'
    ? VIDEO_ARCHIVE
    : VIDEO_ARCHIVE.filter(v => v.tag === state.vidFilter);

  const tabsEl = document.getElementById('media-tabs');
  tabsEl.innerHTML = ['ALL'].concat(TAG_ORDER).map(key => {
    const count = key === 'ALL' ? VIDEO_ARCHIVE.length : VIDEO_ARCHIVE.filter(v => v.tag === key).length;
    const active = state.vidFilter === key ? ' active' : '';
    return `<a href="#" class="media-tab${active}" data-filter="${key}">${esc(key)} ${count}</a>`;
  }).join('');

  const listEl = document.getElementById('media-list');
  listEl.innerHTML = shown.map((v, i) => `
    <a href="${v.url}" target="_blank" rel="noopener" class="media-row">
      <span class="media-row-n">${String(i + 1).padStart(2, '0')}</span>
      <span class="media-row-play">▶</span>
      <span class="media-row-text">
        <span class="media-row-title">${esc(v.title)}</span>
        <span class="media-row-desc">${esc(v.desc)}</span>
      </span>
      <span class="media-row-tag" style="background:${TAG_COLORS[v.tag] || '#29fff5'}">${esc(v.tag)}</span>
      <span class="media-row-link">↗</span>
    </a>`).join('');

  document.getElementById('media-count').textContent = `${shown.length} / ${VIDEO_ARCHIVE.length} CLIPS`;
  document.getElementById('media-status-label').textContent = state.vidFilter === 'ALL' ? 'ALL CLIPS' : state.vidFilter;
}

// ---- Caught On Tape popup -----------------------------------------------------
function openTape(name) {
  const p = PROJECTS_BY_NAME[name];
  if (!p) return;
  const x = 50 + (Math.random() * 24 - 12);
  const y = 46 + (Math.random() * 20 - 10);
  const popup = document.getElementById('tape-popup');
  popup.style.left = x + '%';
  popup.style.top = y + '%';
  document.getElementById('tape-title').textContent = `▶ CAUGHT ON TAPE — ${p.name}`;
  document.getElementById('tape-body').innerHTML = p.videos.map(v => `
    <a href="${v.url}" target="_blank" rel="noopener" class="tape-row">
      <span class="tape-row-play">▶</span>
      <span class="tape-row-title">${esc(v.title)}</span>
      <span class="tape-row-link">YT ↗</span>
    </a>`).join('');
  document.getElementById('tape-count').textContent = `▶ ${p.videos.length} clips · each opens on youtube`;
  popup.hidden = false;
}
function closeTape() {
  document.getElementById('tape-popup').hidden = true;
}

// ---- Now Playing / equalizer -----------------------------------------------
function renderEqualizer() {
  const el = document.getElementById('equalizer');
  const hues = ['#29fff5', '#ff4fd8', '#ffe74c', '#b06bff'];
  el.innerHTML = '';
  for (let i = 0; i < 22; i++) {
    const dur = (0.4 + (i % 5) * 0.12 + Math.random() * 0.25).toFixed(2);
    const delay = (Math.random() * 0.6).toFixed(2);
    const hue = hues[i % 4];
    const bar = document.createElement('div');
    bar.className = 'eq-bar';
    bar.style.background = `linear-gradient(180deg, ${hue}, #12008a)`;
    bar.style.boxShadow = `0 0 6px ${hue}`;
    const baseAnim = `eq ${dur}s ease-in-out ${delay}s infinite alternate`;
    bar.dataset.baseAnimation = baseAnim;
    bar.style.animation = baseAnim;
    el.appendChild(bar);
  }
}

function setPlaying(playing) {
  state.playing = playing;
  document.getElementById('play-btn').textContent = playing ? '❚❚' : '▶';
  document.querySelectorAll('.eq-bar').forEach(bar => {
    if (playing) {
      bar.style.animation = bar.dataset.baseAnimation;
      bar.style.height = '';
    } else {
      bar.style.animation = 'none';
      bar.style.height = '10%';
    }
  });
}

// ---- Hit counter -------------------------------------------------------------
function initHitCounter() {
  let n;
  try {
    n = parseInt(localStorage.getItem('lt_hits') || '0', 10);
    if (isNaN(n)) n = 0;
    n += 1;
    localStorage.setItem('lt_hits', String(n));
  } catch (e) {
    n = 42;
  }
  document.getElementById('visitor-count').textContent = String(1337000 + n).padStart(8, '0');
}

// ---- Rave mode -----------------------------------------------------------------
function setRave(on) {
  state.rave = on;
  document.getElementById('lt-root').classList.toggle('rave', on);
  document.getElementById('rave-overlay').hidden = !on;
}

function initKonamiCode() {
  const seq = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  let idx = 0;
  window.addEventListener('keydown', (e) => {
    const k = (e.key || '').toLowerCase();
    if (k === seq[idx]) {
      idx++;
      if (idx === seq.length) { idx = 0; setRave(!state.rave); }
    } else {
      idx = (k === seq[0]) ? 1 : 0;
    }
  });
}

// ---- Cursor sparkle trail -----------------------------------------------------
function initCursorTrail() {
  const glyphs = ['★', '✦', '◆', '✧', '☆', '▲', '●'];
  const colors = ['#ff4fd8', '#29fff5', '#ffe74c', '#b06bff'];
  let last = 0;
  window.addEventListener('mousemove', (e) => {
    const t = Date.now();
    if (t - last < 30) return;
    last = t;
    const s = document.createElement('div');
    s.textContent = glyphs[(Math.random() * glyphs.length) | 0];
    s.style.cssText = 'position:fixed;left:' + e.clientX + 'px;top:' + e.clientY + 'px;pointer-events:none;z-index:99998;font-size:' + (12 + Math.random() * 16) + 'px;color:' + colors[(Math.random() * colors.length) | 0] + ';transform:translate(-50%,-50%);text-shadow:0 0 8px currentColor;transition:opacity .7s ease, transform .7s ease;will-change:transform,opacity;';
    document.body.appendChild(s);
    const dx = (Math.random() * 40 - 20) | 0;
    const dy = (20 + Math.random() * 34) | 0;
    const rot = (Math.random() * 220 - 110) | 0;
    requestAnimationFrame(() => {
      s.style.opacity = '0';
      s.style.transform = 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) scale(.35) rotate(' + rot + 'deg)';
    });
    setTimeout(() => s.remove(), 760);
  });
}

// ---- Wire it all up ------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderMediaPlayer();
  renderEqualizer();
  initHitCounter();
  initKonamiCode();
  initCursorTrail();

  document.getElementById('media-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.media-tab');
    if (!tab) return;
    e.preventDefault();
    state.vidFilter = tab.dataset.filter;
    renderMediaPlayer();
  });

  document.body.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.open-tape');
    if (openBtn) { e.preventDefault(); openTape(openBtn.dataset.project); return; }
    if (e.target.closest('.tape-close')) { e.preventDefault(); closeTape(); return; }
    if (e.target.closest('#rave-toggle')) { e.preventDefault(); setRave(!state.rave); return; }
    if (e.target.closest('#rave-exit')) { e.preventDefault(); setRave(false); return; }
  });

  document.getElementById('play-btn').addEventListener('click', () => setPlaying(!state.playing));
});
