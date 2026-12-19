{
const $ = s => document.querySelector(s);
const app = $('#app');
const PRICE = {el: 25, rg: 18, wl: 24, gp: 22};
const VNAME = {el: 'Elite', rg: 'Regular', wl: 'Wool', gp: 'Grip'};
const VDESC = {el: 'Cushioned, full pattern, block stripes down the back.', rg: 'Solid ribbed crew with one bold graphic and the mark on the foot.', wl: 'Merino-blend knit in patterned bands, same colors.', gp: 'Our regular sock with silicone grip dots on the sole so you don\'t slide when you\'re dancing.'};
SOCKS.forEach(s => { const b = s.img.rg || s.img.el; s.img.gp = /-(rg|el)\.svg$/.test(b) ? b.replace(/-(rg|el)\.svg$/, '-gp.svg') : b.replace(/\.svg$/, '-gp.svg'); });
// Photoreal renders (s/real/*.jpg, listed in real.js) replace the flat drawings wherever one exists.
const RL = new Set(typeof REAL !== 'undefined' ? REAL : []);
const R = p => { const n = p && p.split('/').pop().replace('.svg', ''); return n && RL.has(n) ? 's/real/' + n + '.webp?v=' + (typeof REAL_V !== 'undefined' ? REAL_V : 1) : p; };
SOCKS.forEach(s => {
  for (const v in s.img) s.img[v] = R(s.img[v]);
  if (s.altImg) s.altImg = R(s.altImg);
});
const LINES = {
  wfs: {title: 'Wetfendisock', href: 'wetfendisock', bg: '#EC1C2B', blurb: 'The founder\'s own line. The Signature plus the six that started Drop 001.'},
  era: {title: 'Eras & Moments', href: 'eras', bg: '#1F4ED2', blurb: 'Moments in underground history. No names, no faces, just the date on the cuff.'},
  artist: {title: 'Artists', href: 'artists', bg: '#0d0d0d', blurb: 'One sock per artist, carrying their aesthetic, history and aura.'},
  genre: {title: 'Genres', href: 'genres', bg: '#FF74BD', blurb: 'Eleven sounds of the underground, from Dark Plugg to Nerdcore.'}
};
const ACC = ['#EC1C2B', '#1F4ED2', '#F5C000', '#FF74BD', '#0d0d0d'];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const drop = id => DROPS.find(d => d.id === id);
const day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d, 12); };
// On the real domain the site runs in drop-list mode: upcoming drops blurred, no prices or bag, email signup instead.
// Anywhere else (the Claude preview, localhost) every sock shows unblurred for designing.
// The real domain and the claude.ai preview both look like the live store (no prices, notify forms).
// Only the real domain blurs upcoming drops; the preview shows every sock. ?shop brings back prices + bag for testing.
const ON_DOMAIN = /(^|\.)whysmysockwet\.com$/.test(location.hostname) || new URLSearchParams(location.search).has('live');
const LIVE_SITE = !new URLSearchParams(location.search).has('shop');
// Kit (kit.com) form id for the drop list. Paste it here once the free Kit account exists.
const KIT_FORM = '10354765';
const PREVIEW = !LIVE_SITE;
if (LIVE_SITE) document.documentElement.classList.add('livesite');
// Artists shown unblurred (his pick 12/18); every other artist stays a blurred teaser, preview included.
const SHOW_ARTISTS = ['playboi-carti', 'lil-uzi-vert', 'nettspend', 'osamason', 'che', 'nine-vicious', 'tezzus', 'diamond', 'pz'];
// shrink long artist names so they never break mid-word (sized by the longest word)
const nameSize = n => Math.min(34, Math.floor(270 / Math.max(...n.split(' ').map(w => w.length))));
// eras and genres always show (his call 12/18)
const SHOW_EXTRA = ['eskimo-bros'];
const isLive = s => !ON_DOMAIN || SHOW_EXTRA.includes(s.id) || (s.line === 'artist' ? SHOW_ARTISTS.includes(s.id) : (s.line === 'era' || s.line === 'genre' || PREVIEW || drop(s.drop).live));
const when = s => { const d = day(drop(s.drop).date); return d < new Date() ? 'soon' : d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}); };
const accent = s => ACC[hash(s.id) % ACC.length];
const liveFirst = a => [...a].sort((x, y) => (isLive(y) - isLive(x)) || (isLive(x) ? 0 : x.drop.localeCompare(y.drop)));
const byLine = l => liveFirst(SOCKS.filter(s => s.line === l));
const find = id => SOCKS.find(s => s.id === id);

/* ---------- sound: a short placeholder beat per sock ---------- */
let ctx = null, soundOn = false, cur = null;
const SOUND_ENABLED = false; // muted site-wide for now (his call 12/19); flip to true to bring the beats back
const sndBtn = $('#snd');
function unlock() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; } }
  if (ctx.state === 'suspended') ctx.resume();
  return true;
}
function setSound(on) {
  if (!SOUND_ENABLED) on = false;
  soundOn = on && unlock();
  sndBtn.setAttribute('aria-pressed', soundOn);
  sndBtn.querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
  if (!soundOn) stop();
}
sndBtn.addEventListener('click', () => setSound(!soundOn));
function voice(t, f, dur, type, vol, dest, bend) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + dur * .8);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + .02);
}
let noiseBuf = null;
function hat(t, vol, dest) {
  if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * .1, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  n.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = 7000;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .05);
  n.connect(f).connect(g).connect(dest); n.start(t);
}
function play(id, el) {
  if (!soundOn || !ctx) return;
  if (cur && cur.id === id) return;
  stop();
  const h = hash(id), bpm = 132 + h % 34, step = 60 / bpm / 4, root = 110 * 2 ** ((h >> 3) % 7 / 12);
  const scale = [0, 3, 5, 7, 10, 12, 15], mel = [0, 1, 2, 3].map(i => scale[(h >> (i * 3 + 5)) % scale.length]);
  const kick = [0, 3, 6, 10, 11].filter((_, i) => (h >> i) & 1 || i === 0);
  const out = ctx.createGain(); out.gain.value = .0001; out.connect(ctx.destination);
  out.gain.exponentialRampToValueAtTime(.55, ctx.currentTime + .15);
  let bar = 0, t0 = ctx.currentTime + .05;
  const sched = () => {
    const tb = t0 + bar * step * 16;
    for (let i = 0; i < 16; i++) {
      const t = tb + i * step;
      if (kick.includes(i)) voice(t, root * 1.0, .45, 'sine', .9, out, root * .5);
      hat(t, i % 4 === 2 ? .25 : .12, out);
      if ((h >> 9) & 1 && i % 8 === 7) { hat(t + step / 3, .1, out); hat(t + 2 * step / 3, .1, out); }
      if (i % 4 === 0) voice(t, root * 4 * 2 ** (mel[(i / 4 + bar) % 4] / 12), .5, (h & 1) ? 'triangle' : 'sine', .22, out);
      if (i === 8) voice(t, 180, .12, 'square', .06, out, 90);
    }
    bar++;
  };
  sched(); sched();
  const timer = setInterval(sched, step * 16 * 1000);
  cur = {id, out, timer, el};
  el?.classList.add('playing');
}
function stop() {
  if (!cur) return;
  const {out, timer, el} = cur; clearInterval(timer);
  try { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(.0001, ctx.currentTime, .08); setTimeout(() => out.disconnect(), 600); } catch (e) {}
  el?.classList.remove('playing'); cur = null;
}

/* ---------- pieces ---------- */
// which option/colorway a card was swiped to, so opening the sock keeps it
const PICK = {};
const VORDER = ['el', 'rg', 'wl', 'gp'];
function variantLook(s, v, alt) {
  const altImg = s.altImg, ownAlt = alt && altImg && v === 'el';
  return {src: ownAlt ? altImg : s.img[v],
          filter: alt && !ownAlt ? (s.altFilter || `hue-rotate(${s.alt || 0}deg) saturate(1.1)`) : ''};
}
// Swipe on a card's picture: left/right = Elite, Regular, Wool, Grip; up/down = alt colorway.
// Trackpad two-finger swipes on desktop; finger swipes on phones (up/down there stays page scroll, so the Alt chip flips it).
function hookSwipe(c) {
  const pic = c.querySelector('.pic'), img = pic && pic.querySelector('img'), s = find(c.dataset.id);
  if (!img || !s || c.classList.contains('locked')) return;
  const vs = VORDER.filter(v => s.img[v]);
  const st = PICK[s.id] || {v: 'el', alt: false};
  const ui = document.createElement('div'); ui.className = 'swipeui';
  ui.innerHTML = `<span class="vname"></span><span class="dots">${vs.map(() => '<i></i>').join('')}</span><button type="button" class="altchip">Alt</button>`;
  pic.appendChild(ui);
  const show = (mark = true) => {
    const L = variantLook(s, st.v, st.alt); img.src = L.src; img.style.filter = L.filter;
    ui.querySelector('.vname').textContent = VNAME[st.v] + (st.alt ? ' · Alt' : '');
    ui.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('on', vs[i] === st.v));
    ui.querySelector('.altchip').classList.toggle('on', st.alt);
    if (mark) { PICK[s.id] = {...st}; c.classList.add('swiped'); }
  };
  const step = d => { st.v = vs[(vs.indexOf(st.v) + d + vs.length) % vs.length]; show(); };
  const flip = () => { st.alt = !st.alt; show(); };
  PICK[s.id] ? show() : show(false);
  ui.querySelector('.altchip').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); flip(); });
  // trackpad
  let ax = 0, ay = 0, cool = 0, since = 0;
  c.addEventListener('pointerenter', () => { since = Date.now(); });
  pic.addEventListener('wheel', e => {
    const now = Date.now();
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault(); if (now < cool) return;
      ax += e.deltaX; if (Math.abs(ax) > 40) { step(ax > 0 ? 1 : -1); ax = 0; cool = now + 380; }
    } else {
      // only take over up/down once the pointer has rested on this card and the page isn't mid-scroll
      if (now - since < 450 || now - lastScroll < 450) return;
      e.preventDefault(); if (now < cool) return;
      ay += e.deltaY; if (Math.abs(ay) > 40) { flip(); ay = 0; cool = now + 450; }
    }
  }, {passive: false});
  // finger
  let x0 = null, y0 = 0, moved = false;
  pic.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; moved = false; }, {passive: true});
  pic.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) { step(dx < 0 ? 1 : -1); moved = true; }
  });
  c.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);
}
let lastScroll = 0;
addEventListener('scroll', () => { lastScroll = Date.now(); }, {passive: true});

const lowest = s => s.img.rg ? PRICE.rg : PRICE.el;
function card(s, opts = {}) {
  const live = isLive(s);
  const label = live ? esc(s.name) : (s.artist ? esc(s.artist) : 'Unreleased');
  const sub = live ? esc(s.artist || s.date || s.sub) : 'Drop ' + s.drop + ' · ' + when(s);
  return `<a class="card ${live ? '' : 'locked'}" href="#sock-${s.id}" data-id="${s.id}">
    <div class="pic" data-when="${live ? '' : 'Drop ' + s.drop + '\n' + when(s)}">${opts.year ? '' : ''}<img src="${s.img.el}" alt="${live ? esc(s.name) + ' sock' : 'Hidden sock'}" loading="lazy"></div>
    <span class="wave"><i class="eq"><s></s><s></s><s></s></i>Playing</span><span class="hint">Tap again to open</span>
    <div class="meta"><div><b>${label}</b><small>${sub}</small></div><span class="price">${live ? (LIVE_SITE ? 'Drop ' + s.drop : 'from $' + lowest(s)) : '<span class="badge soon">Soon</span>'}</span></div></a>`;
}
function hookCards(root) {
  root.querySelectorAll('.card[data-id]').forEach(hookSwipe);
  root.querySelectorAll('[data-id]').forEach(c => {
    c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') play(c.dataset.id, c); });
    c.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') stop(); });
    c.addEventListener('click', e => {
      if (!matchMedia('(hover: none)').matches || !soundOn) return;
      if (!c.classList.contains('armed')) {
        e.preventDefault();
        document.querySelectorAll('.armed').forEach(x => x.classList.remove('armed'));
        c.classList.add('armed'); play(c.dataset.id, c);
      }
    });
  });
}
function countdown(iso) {
  const ms = Math.max(0, day(iso).getTime() - 12 * 3600e3 - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
  return `<div class="count"><div><b>${d}</b><span>days</span></div><div><b>${h}</b><span>hours</span></div><div><b>${m}</b><span>min</span></div></div>`;
}
const next = () => DROPS.find(d => !d.live);
const sh = (kick, title, lede, extra = '') => `<div class="sh"><div><p class="kick">${kick}</p><h2>${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}</div>${extra}</div>`;

/* ---------- views ---------- */
function home() {
  const sig = find('signature'), n = next(), tease = SOCKS.filter(s => s.drop === n.id);
  const lineCard = l => { const L = LINES[l], s = byLine(l).find(isLive); return `<a class="line" href="#${L.href}" style="background:${L.bg}"><div><h3>${L.title}</h3><p>${L.blurb}</p></div><span class="go">${byLine(l).length} socks</span><img src="${s.img.el}" alt=""></a>`; };
  const words = ['Why\'s my sock wet?', 'Knit not printed', 'Elite · Regular · Wool · Grip', 'Underground history', 'Drop 002 loading', 'Hover to hear it'];
  return `<section class="hero band"><div class="title"><p class="kick">${LIVE_SITE ? 'Drop 001 · Coming soon' : 'Drop 001 is live'}</p><h1>Why's my sock <em>wet?</em></h1>
      <p>Socks for people who know, and want to know, where the sound came from. Every pair tells a story from the underground.</p>
      <div class="cta"><a class="btn red" id="herobtn" href="#sock-signature">Shop the Signature</a><a class="btn ghost" href="#artists">Browse artists</a></div></div>
    <a class="stage" href="#sock-signature" data-id="signature" aria-label="The Signature sock"><div class="frame"></div><div class="hero-sock"><img src="${sig.img.el}" alt="The Signature elite sock"></div><span class="tag" id="herotag">The Signature${LIVE_SITE ? '' : ' · from $' + PRICE.rg}</span><span class="hdots" id="hdots"></span></a>
    <div class="side"><div class="panel"><h4>${n.name} drops ${day(n.date).toLocaleDateString('en-US', {month: 'long', day: 'numeric'})}</h4>${countdown(n.date)}
      <div class="tease"><img src="${tease[0].img.el}" alt=""><i>${tease.length} new socks</i></div><p class="mut" style="margin:10px 0 0;font-size:14px">${tease.filter(s => s.artist).map(s => esc(s.artist)).join(', ')} and more. You'll see them when they drop.</p></div>
      <div class="panel"><h4>Swipe a sock</h4><p class="mut" style="margin:0;font-size:14px">Swipe a sock sideways to flip through Elite, Regular, Wool and Grip. Swipe up for the alt colorway.</p></div></div></section>
  <div class="ticker" aria-hidden="true"><div>${[...words, ...words].map(w => `<span>${w}</span>`).join('')}</div></div>
  <section class="band"><div class="wrap">${sh('Four ways in', 'Pick your lane')}<div class="lines">${['wfs', 'era', 'artist', 'genre'].map(lineCard).join('')}</div></div></section>
  <section class="band" style="background:var(--soft)"><div class="wrap">${sh('Drop 001', LIVE_SITE ? 'First up' : 'Out now', '', '<a class="btn" href="#drops">Drop calendar</a>')}<div class="grid">${SOCKS.filter(s => s.drop === '001' && s.line !== 'genre').slice(0, 8).map(s => card(s)).join('')}</div></div></section>`;
}
function lineView(l, kick, lede) {
  const L = LINES[l], list = byLine(l);
  if (l === 'artist') return `<section class="band"><div class="wrap">${sh(kick, 'Artists', lede)}<div class="artists">${list.map(s => { const live = isLive(s); return `<a class="art ${live ? '' : 'locked'}" href="#artist-${s.id}" data-id="${s.id}">${live ? '' : `<span class="badge soon">Drop ${s.drop} · ${when(s)}</span>`}<div><h3 style="font-size:${nameSize(s.artist)}px">${esc(s.artist)}</h3><p>${esc(s.from || '')}${live ? ' · ' + esc(s.name) : ''}</p></div><img src="${s.img.el}" alt="" loading="lazy"></a>`; }).join('')}</div></div></section>`;
  if (l === 'era') {
    const yr = s => parseInt(s.date.match(/\d{4}/)[0]);
    const sorted = liveFirst([...list].sort((a, b) => yr(a) - yr(b)));
    return `<section class="band"><div class="wrap">${sh(kick, 'Eras & Moments', lede, '<div class="scrollbtns"><button class="pill" id="prev" aria-label="Earlier">←</button><button class="pill" id="nextb" aria-label="Later">→</button></div>')}
      <div class="timeline" id="tl">${sorted.map(s => `<div class="tlitem"><div class="yr">${esc(s.date)}</div>${card(s)}</div>`).join('')}</div></div></section>`;
  }
  return `<section class="band"><div class="wrap">${sh(kick, L.title, lede)}<div class="grid">${list.map(s => card(s)).join('')}</div></div></section>`;
}
function sockView(id) {
  const s = find(id); if (!s) return home();
  if (s.line === 'artist' && !location.hash.startsWith('#sock-')) return artistView(s);
  const live = isLive(s), vs = Object.keys(s.img), L = LINES[s.line];
  const st = PICK[s.id] ? {...PICK[s.id]} : {v: 'el', alt: false};
  const altImg = s.altImg, altF = s.altFilter || `hue-rotate(${s.alt || 0}deg) saturate(1.1)`;
  const crumbs = `<div class="crumbs"><a href="#">Home</a> / <a href="#${L.href}">${L.title}</a>${s.artist ? ` / <a href="#artist-${s.id}">${esc(s.artist)}</a>` : ''}</div>`;
  const html = `<section class="band"><div class="wrap pp">
    <div class="view ${live ? '' : 'locked'}" id="view" data-id="${s.id}" style="--accent:${accent(s)}"><span class="wave"><i class="eq"><s></s><s></s><s></s></i>Playing</span><img id="vimg" src="${s.img.el}" alt="${live ? esc(s.name) : 'Hidden sock'}"></div>
    <div>${crumbs}<p class="kick">${s.artist ? esc(s.artist) + ' · ' : ''}Drop ${s.drop}${s.date ? ' · ' + esc(s.date) : ''}</p>
      <h1 style="font-size:clamp(48px,6vw,88px)">${live ? esc(s.name) : 'Coming ' + when(s)}</h1>
      ${live ? `<p class="sub">${esc(s.sub)}</p>
      ${vs.length > 1 ? `<div class="opts" id="vopts">${vs.map(v => `<button class="opt" data-v="${v}" aria-pressed="${v === 'el'}">${VNAME[v]}</button>`).join('')}</div>` : ''}
      <div class="opts"><button class="opt" id="mainbtn" aria-pressed="true">Main colorway</button><button class="opt" id="altbtn" aria-pressed="false">Alt colorway · 2-pack</button></div>
      <p id="vdesc" class="mut">${VDESC.el}</p>
      <div class="buy">${LIVE_SITE ? '' : `<span class="p" id="price">$${PRICE.el}</span><button class="btn red" id="add">Add to bag</button>`}<button class="pill" id="listen"><i class="eq"><s></s><s></s><s></s></i>Play the song</button></div>
      <div class="storycard"><h4>${esc(s.name)}</h4><p>${esc(s.story)}</p>${(typeof MORE !== 'undefined' && MORE[s.id]) ? `<div class="more" id="more" hidden>${MORE[s.id].map(([h, t]) => `<h5>${esc(h)}</h5><p>${esc(t)}</p>`).join('')}</div><button class="readmore" id="rm" aria-expanded="false">Read more</button>` : ''}<span class="sig">WHY'S MY SOCK WET?</span></div>${LIVE_SITE ? `<p class="kick" style="margin-top:22px">Not on sale yet. Get first dibs when Drop ${s.drop} opens.</p>${notifyForm()}` : ''}`
      : `<p class="sub">${s.artist ? esc(s.artist) + ' gets a sock in Drop ' + s.drop + '.' : 'Something new from the underground.'} No peeking.</p>${countdown(drop(s.drop).date)}
      ${notifyForm()}`}
    </div></div></section>
    <section class="band" style="background:var(--soft)"><div class="wrap">${sh('More from ' + L.title, 'Keep going')}<div class="grid">${byLine(s.line).filter(x => x.id !== s.id).slice(0, 4).map(x => card(x)).join('')}</div></div></section>`;
  return {html, after() {
    const img = $('#vimg'), view = $('#view');
    const upd = () => {
      if (!live) return;
      // eras have hand-made alt art for elite (and its grip); every other option gets the alt as a color shift
      const ownAlt = st.alt && altImg && st.v === 'el';
      img.src = ownAlt ? altImg : s.img[st.v];
      img.style.filter = st.alt && !ownAlt ? altF + ' drop-shadow(0 26px 26px rgba(0,0,0,.25))' : '';
      if ($('#price')) $('#price').textContent = st.alt ? '$' + (PRICE[st.v] * 2 - 10) + ' for 2' : '$' + PRICE[st.v];
      $('#vdesc').textContent = VDESC[st.v] + (st.alt ? ' The alt is only sold as a 2-pack with the main.' : '');
      document.querySelectorAll('#vopts .opt').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.v));
      $('#mainbtn').setAttribute('aria-pressed', !st.alt); $('#altbtn').setAttribute('aria-pressed', st.alt);
    };
    document.querySelectorAll('#vopts .opt').forEach(b => b.onclick = () => { st.v = b.dataset.v; upd(); });
    if (live) {
      $('#mainbtn').onclick = () => { st.alt = false; upd(); };
      $('#altbtn').onclick = () => { st.alt = true; upd(); };
      const rm = $('#rm'); if (rm) rm.onclick = () => { const m = $('#more'), open = m.hidden; m.hidden = !open; rm.textContent = open ? 'Show less' : 'Read more'; rm.setAttribute('aria-expanded', open); };
      if ($('#add')) $('#add').onclick = () => { bag++; $('#bagn').textContent = bag; toast(`${s.name} ${VNAME[st.v]}${st.alt ? ' 2-pack' : ''} added`); };
      $('#listen').onclick = () => { if (!soundOn) setSound(true); cur?.id === s.id ? stop() : play(s.id, view); };
      view.addEventListener('pointerenter', e => e.pointerType === 'mouse' && play(s.id, view));
      view.addEventListener('pointerleave', e => e.pointerType === 'mouse' && stop());
    }
  }};
}
function artistView(s) {
  const live = isLive(s);
  const rels = [
    {t: s.name, d: 'Elite, regular, wool and grip', when: 'Drop ' + s.drop, img: s.img.el, live, f: ''},
    {t: s.name + ' alt 2-pack', d: 'Main + alt colorway, sold together only', when: 'Drop ' + s.drop, img: s.img.el, live, f: s.altFilter || `hue-rotate(${s.alt}deg)`},
    {t: 'Next release', d: 'Unannounced', when: 'Later', img: s.img.rg, live: false, f: ''}
  ];
  return `<section class="band"><div class="wrap"><div class="crumbs"><a href="#">Home</a> / <a href="#artists">Artists</a></div>
    <div class="ahero"><div><p class="kick">${esc(s.from || 'Artist')}</p><h1>${esc(s.artist)}</h1><p class="lede">${esc(s.story)}</p></div>
    ${live ? `<a class="btn red" href="#sock-${s.id}">Shop ${esc(s.name)}</a>` : `<span class="badge soon" style="font-size:15px;padding:8px 14px">Drop ${s.drop} · ${when(s)}</span>`}</div>
    <h2 style="margin-top:36px">Releases</h2>
    <div class="releases">${rels.map(r => `<a class="rel ${r.live ? '' : 'locked'}" href="#sock-${s.id}" data-id="${s.id}"><div class="pic" style="background:${accent(s)}"><img src="${r.img}" alt="" style="${r.live && r.f ? 'filter:' + r.f : ''}"></div><div><p class="kick">${r.when}${r.live ? '' : ' · locked'}</p><h3>${r.live ? esc(r.t) : r.t === 'Next release' ? 'Next release' : 'Coming ' + when(s)}</h3><p class="mut">${r.live ? esc(r.d) : 'Blurred until it drops.'}</p></div><span class="price">${r.live && !LIVE_SITE ? (r.t.includes('2-pack') ? '$' + (PRICE.rg * 2 - 10) + '+' : 'from $' + PRICE.rg) : ''}</span></a>`).join('')}</div></div></section>`;
}
function dropsView() {
  return `<section class="band"><div class="wrap">${sh('Calendar', 'Drops', 'Everything new lands on a drop day. Upcoming socks stay blurred until then.')}
    <div class="drops">${DROPS.map(d => { const list = SOCKS.filter(s => s.drop === d.id); return `<div class="drop"><div><p class="kick">${d.live && !LIVE_SITE ? 'Out now' : 'Coming'}</p><div class="when">${day(d.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</div><p><b>${d.name}</b> · ${list.length} socks</p>${d.live ? '' : countdown(d.date)}</div><div class="row">${list.map(s => card(s)).join('')}</div></div>`; }).join('')}</div>
    <p class="mut" style="font-size:13px;margin-top:16px">Sample dates for the mock-up.</p></div></section>`;
}

/* ---------- drop list signup ---------- */
const notifyForm = () => `<form class="notify"><input type="email" name="email_address" required placeholder="Your email" aria-label="Email"><button class="btn">Notify me</button></form>`;
document.addEventListener('submit', async e => {
  const f = e.target; if (!f.classList.contains('notify')) return;
  e.preventDefault();
  const email = f.querySelector('input[type=email]').value.trim();
  if (!KIT_FORM) { toast(LIVE_SITE ? 'Signups open very soon. Check back!' : 'You\'re on the list (preview: nothing was sent)'); f.reset(); return; }
  const btn = f.querySelector('button'); btn.disabled = true;
  const url = `https://app.kit.com/forms/${KIT_FORM}/subscriptions`, body = new URLSearchParams({email_address: email});
  try {
    const r = await fetch(url, {method: 'POST', body, headers: {Accept: 'application/json'}});
    const j = await r.json().catch(() => ({}));
    if (j.status === 'failed') toast((j.errors && j.errors.messages && j.errors.messages[0]) || 'That email didn\'t work. Check it and try again.');
    else { toast('You\'re on the list. Check your email to confirm.'); f.reset(); }
  } catch {
    // some ad blockers stop the request above; send it the old-fashioned way through a hidden frame instead
    let fr = document.getElementById('kitframe');
    if (!fr) { fr = document.createElement('iframe'); fr.name = fr.id = 'kitframe'; fr.hidden = true; document.body.appendChild(fr); }
    const hf = document.createElement('form'); hf.method = 'POST'; hf.action = url; hf.target = 'kitframe'; hf.hidden = true;
    hf.innerHTML = `<input name="email_address">`; hf.firstChild.value = email; document.body.appendChild(hf); hf.submit(); hf.remove();
    toast('You\'re on the list. Check your email to confirm.'); f.reset();
  }
  btn.disabled = false;
});

/* ---------- router ---------- */
let bag = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }
/* hero slideshow: cycles through every live sock that has a photo */
var heroTimer;
function heroSlides() {
  clearInterval(heroTimer);
  const st = document.querySelector('.hero .stage'); if (!st) return;
  const img = st.querySelector('.hero-sock img'), tag = document.getElementById('herotag'), btn = document.getElementById('herobtn'), dots = document.getElementById('hdots');
  // one from each line: Signature, an Eras & Moments sock, an artist sock, a genre sock
  const list = ['signature', 'blown-speaker', 'pz', 'dark-plugg'].map(find).filter(Boolean);
  const HERO_IMG = {'blown-speaker': 's/real/moment-blown-speaker-gp.webp?v=' + (typeof REAL_V !== 'undefined' ? REAL_V : 1)};   // its grip photo until the regular one is rendered
  const pic = s => HERO_IMG[s.id] || s.img.el;
  if (list.length < 2) return;
  list.forEach(s => { const i = new Image(); i.src = pic(s); });
  dots.innerHTML = list.map(() => '<i></i>').join('');
  let k = 0;
  const show = n => {
    k = (n + list.length) % list.length; const s = list[k];
    img.classList.add('out');
    setTimeout(() => {
      img.src = pic(s); img.alt = s.name; st.href = '#sock-' + s.id; st.dataset.id = s.id;
      tag.textContent = s.artist ? s.artist + ' · ' + s.name : s.name; btn.textContent = 'Shop ' + (s.artist || s.name); btn.href = '#sock-' + s.id;
      [...dots.children].forEach((d, j) => d.classList.toggle('on', j === k));
      img.classList.remove('out');
    }, 350);
  };
  show(0);
  const go = () => { clearInterval(heroTimer); heroTimer = setInterval(() => show(k + 1), 3200); };
  go();
  let x0 = null;
  st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
  st.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { show(k + (dx < 0 ? 1 : -1)); go(); } });
  st.addEventListener('click', e => { if (st._swiped) e.preventDefault(); });
}

function route() {
  stop();
  const h = location.hash.slice(1);
  let out;
  if (h === 'wetfendisock') out = lineView('wfs', 'The founder\'s line', 'I rate underground tapes live on Twitch, hand out 9.8s like candy and own more socks than any grown man should. This line is mine. Why the sock is wet? I\'m not telling.');
  else if (h === 'eras') out = lineView('era', 'Moments in underground history', 'Scroll the timeline. Every sock is a moment fans will recognize from the date on the cuff alone.');
  else if (h === 'artists') out = lineView('artist', 'Artist socks', 'Tap an artist to see their releases. Blurred ones drop soon.');
  else if (h === 'genres') out = lineView('genre', 'Genres of the underground', 'Eleven sounds, eleven socks.');
  else if (h === 'drops') out = dropsView();
  else if (h.startsWith('artist-')) out = artistView(find(h.slice(7)) || SOCKS[0]);
  else if (h.startsWith('sock-')) out = sockView(h.slice(5));
  else out = home();
  const o = typeof out === 'string' ? {html: out} : out;
  app.innerHTML = o.html; o.after?.(); hookCards(app); setTimeout(heroSlides);
  const tl = $('#tl');
  if (tl) { $('#prev').onclick = () => tl.scrollBy({left: -320, behavior: 'smooth'}); $('#nextb').onclick = () => tl.scrollBy({left: 320, behavior: 'smooth'}); }
  document.querySelectorAll('.links a').forEach(a => a.toggleAttribute('aria-current', '#' + h === a.getAttribute('href') || (h.startsWith('artist-') && a.getAttribute('href') === '#artists')));
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
addEventListener('keydown', e => { const tl = $('#tl'); if (!tl) return; if (e.key === 'ArrowRight') tl.scrollBy({left: 320, behavior: 'smooth'}); if (e.key === 'ArrowLeft') tl.scrollBy({left: -320, behavior: 'smooth'}); });

route();
if (new URLSearchParams(location.search).has('confirmed')) setTimeout(() => toast('You\'re confirmed. First dibs on every drop.'), 600);
}

// Logo: one click = home (default link), double click = show it big.
(() => {
  const a = document.querySelector('.brand'); if (!a) return;
  const big = document.createElement('div'); big.id = 'logo-big';
  big.innerHTML = '<img src="s/logo-oval.svg" alt="Why\'s my sock wet?"><small>Click anywhere to close</small>';
  document.body.appendChild(big);
  const close = () => big.classList.remove('on');
  big.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  let t = null;
  a.addEventListener('click', e => {
    e.preventDefault();
    if (t) return;                      // second click of a double click: let dblclick handle it
    t = setTimeout(() => { t = null; location.hash = ''; window.scrollTo(0, 0); }, 260);
  });
  a.addEventListener('dblclick', e => { e.preventDefault(); clearTimeout(t); t = null; big.classList.add('on'); });
})();
