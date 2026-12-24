// Halo Residences: fictional penthouse tower, an ApexDesk concept build.
// Content and overlays live here; the scroll engine is scroll-film.js and the
// temporary procedural visuals are placeholder.js.
//
// Real footage: export frames as described in docs/CINEMATIC_SCROLL.md, then set
// RISE_FRAMES.count. Room stills live in rooms/<id>.webp (penthouse rooms rendered from
// the explore.html 3D model: haloInterior.load().then(e => e.still({ ...halo.interiorParams(27), focus: id, w: 1600, h: 900 }))). Hotspots then use
// each room's `spot` (frame-space pixels, measured on the last frame).

import { createScrollFilm, fitFrame } from './scroll-film.js?v=1';
import { FRAME, PH_Y, drawRise, drawRoom, projectPlan } from './placeholder.js?v=2';
import { mountResidences } from './residences.js?v=4';

// Made by scripts/make-frames.sh: 1600 px frames, plus a 960 px set for phones.
const SMALL_SCREEN = window.matchMedia('(max-width: 760px)').matches;
const RISE_FRAMES = {
    count: 0, // set to the number of files in frames/rise/ (0001.webp ...)
    url: (i) => `frames/rise/${SMALL_SCREEN ? 'mobile/' : ''}${String(i + 1).padStart(4, '0')}.webp`,
};

// Floors shown by the counter, and the caption that goes with each stretch of the flight.
const CHAPTERS = [
    { at: 0, floor: 0, kicker: 'Street level', title: 'Arrive at Halo' },
    { at: 0.22, floor: 5, kicker: 'Floor 05', title: 'Spa & residents’ club' },
    { at: 0.45, floor: 21, kicker: 'Floor 21', title: 'Sky lounge' },
    { at: 0.66, floor: 25, kicker: 'Floor 25', title: 'Garden residences' },
    { at: 0.84, floor: 27, kicker: 'Floor 27', title: 'The Penthouse' },
];
const PLAN_FROM = 0.92; // floor plan + hotspots show from here to the end

const ROOMS = [
    {
        id: 'living', name: 'Living & dining', area: 117, world: [-3.5, PH_Y + 1, -5.5],
        blurb: 'Thirteen metres of glass facing the sound. The sun sets straight across the bridge, so the evening light reaches all the way to the dining table.',
        features: ['Floor-to-ceiling glazing, 3.1 m ceilings', 'Oak floors with underfloor heating', 'Gas fireplace and built-in shelving'],
    },
    {
        id: 'kitchen', name: 'Kitchen', area: 63, world: [6.5, PH_Y + 1, -5.5],
        blurb: 'A chef’s kitchen with a three-metre marble island, opening onto the terrace through a sliding glass wall.',
        features: ['Calacatta marble island', 'Gaggenau appliances, wine cabinet for 180 bottles', 'Sliding glass wall to the terrace'],
    },
    {
        id: 'suite', name: 'Main suite', area: 99, world: [-5.5, PH_Y + 1, 4.5],
        blurb: 'The quiet side of the floor, with a walk-in wardrobe and a view over the city lights instead of the water.',
        features: ['Walk-in wardrobe', 'Blackout and sheer curtains on one switch', 'Direct access to the bathroom'],
    },
    {
        id: 'bath', name: 'Bathroom', area: 35, world: [1.5, PH_Y + 1, 6.5],
        blurb: 'A freestanding tub set against the window, at a height where nobody can see in.',
        features: ['Freestanding stone tub', 'Heated limestone floor', 'Double vanity and walk-in shower'],
    },
    {
        id: 'terrace', name: 'Terrace & pool', area: 66, world: [7, PH_Y + 1, 4.5],
        blurb: 'Ninety metres up, with a heated plunge pool and glass railings that keep the view open.',
        features: ['Heated plunge pool', 'Glass railings, wind-sheltered corner', 'Outdoor kitchen'],
    },
];
// Frame-space hotspot for each room: from the placeholder model for now.
// With real frames, replace with measured pixels, e.g. spot: [612, 318].
ROOMS.forEach((r) => (r.spot ??= projectPlan(r.world)));

const $ = (s, el = document) => el.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- safe area per progress: tower column during the flight, whole plan at the end
const planCorners = [[-10.5, -10.5], [10.5, -10.5], [10.5, 10.5], [-10.5, 10.5]].map(([x, z]) => projectPlan([x, PH_Y + 3, z]));
const PLAN_SAFE = (() => {
    const xs = planCorners.map((p) => p[0]);
    const ys = planCorners.map((p) => p[1]);
    const pad = 30;
    return [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2];
})();
const TOWER_SAFE = [560, 60, 480, 780];
const safeAt = (p) => {
    const t = clamp((p - 0.72) / 0.18);
    return TOWER_SAFE.map((v, i) => lerp(v, PLAN_SAFE[i], t));
};

// ---------- overlays
const stage = $('[data-stage]');
const hero = $('[data-hero]');
const floorNum = $('[data-floor]');
const capKicker = $('[data-cap-kicker]');
const capTitle = $('[data-cap-title]');
const rail = $('[data-rail]');
const plan = $('[data-plan]');
const spots = $('[data-spots]');
const loader = $('[data-loader]');

ROOMS.forEach((r, i) => {
    const b = document.createElement('button');
    b.className = 'spot';
    b.type = 'button';
    b.dataset.index = String(i);
    b.setAttribute('aria-label', `${r.name}, ${r.area} square metres. Step inside`);
    b.innerHTML = `<span class="spot-dot" aria-hidden="true"></span><span class="spot-label"><strong></strong><small>${r.area} m²</small></span>`;
    b.querySelector('strong').textContent = r.name;
    spots.append(b);
});

let lastChapter = -1;
function syncOverlays(p, fit) {
    hero.style.opacity = String(1 - clamp(p / 0.07));
    hero.style.transform = `translateY(${-p * 600}px)`;
    hero.style.visibility = p > 0.08 ? 'hidden' : '';

    // Floor counter eases between chapter floors.
    let i = CHAPTERS.length - 1;
    while (i > 0 && p < CHAPTERS[i].at) i--;
    const a = CHAPTERS[i];
    const b = CHAPTERS[i + 1];
    const t = b ? clamp((p - a.at) / (b.at - a.at)) : 0;
    const floor = Math.round(lerp(a.floor, b ? b.floor : a.floor, t * t * (3 - 2 * t)));
    floorNum.textContent = floor === 0 ? 'G' : String(floor).padStart(2, '0');
    if (i !== lastChapter) {
        lastChapter = i;
        capKicker.textContent = a.kicker;
        capTitle.textContent = a.title;
        $('[data-caption]').classList.remove('swap');
        void $('[data-caption]').offsetWidth;
        $('[data-caption]').classList.add('swap');
    }
    rail.style.transform = `scaleY(${p})`;
    // Counter and caption take over once the hero has scrolled away.
    const intro = String(clamp((p - 0.05) / 0.04));
    floorNum.parentElement.style.setProperty('--intro', intro);
    $('[data-caption]').style.setProperty('--intro', intro);

    const planOn = p >= PLAN_FROM;
    stage.classList.toggle('is-plan', planOn);
    spots.querySelectorAll('.spot').forEach((el) => {
        el.tabIndex = planOn ? 0 : -1;
        const [x, y] = fit.toScreen(...ROOMS[+el.dataset.index].spot);
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
    });
    plan.setAttribute('aria-hidden', String(!planOn));
    lastFit = fit;
}
let lastFit = null;

const film = createScrollFilm({
    track: $('#film'),
    canvas: $('[data-film-canvas]'),
    frame: FRAME,
    frames: RISE_FRAMES,
    safe: safeAt,
    fallback: drawRise,
    onRender: syncOverlays,
    onLoadProgress: (f) => {
        loader.hidden = f >= 1;
        loader.textContent = `Loading film ${Math.round(f * 100)}%`;
    },
});
loader.hidden = !RISE_FRAMES.count;

// ---------- room viewer
const room = $('[data-room]');
const roomCanvas = $('[data-room-canvas]');
const rctx = roomCanvas.getContext('2d');
const main = $('#main');
const thumbs = $('[data-thumbs]');
let current = -1;
let opener = null;
// The rooms in the viewer: the penthouse, or another home's rooms (residences.js).
let rooms = ROOMS;
const PH_KICKER = 'Floor 27 · The Penthouse';
let swayRaf = 0;
const roomImages = {}; // still URL -> loaded image
const loading = new Set();

// Real stills win over the placeholder as soon as they exist. Penthouse rooms use
// rooms/<id>.webp; other homes pass `img` (shared renders per home type, see residences.js).
const stillOf = (r) => r.img || `rooms/${r.id}.webp`;
function loadStills(set) {
    set.forEach((r) => {
        const src = stillOf(r);
        if (roomImages[src] || loading.has(src)) return;
        loading.add(src);
        const img = new Image();
        img.onload = () => {
            roomImages[src] = img;
            rooms.forEach((x) => {
                if (stillOf(x) !== src) return;
                if (current >= 0 && rooms[current] === x) paintRoom(0);
                paintThumb(x.id);
            });
        };
        img.src = src;
    });
}
loadStills(ROOMS);

function paintInto(ctx, w, h, dpr, r, sway, cover) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0d1228';
    ctx.fillRect(0, 0, w * dpr, h * dpr);
    const img = roomImages[stillOf(r)];
    if (img) {
        // Rendered stills (rooms/<id>.webp, exported from the 3D model in explore.html) are
        // framed already: cover the whole viewer, with a slight drift that follows the sway.
        const s = Math.max(w / FRAME.w, h / FRAME.h) * (cover ? 1 : 1.04);
        const dw = FRAME.w * s;
        const dh = FRAME.h * s;
        const ox = (w - dw) / 2 + (cover ? 0 : sway * (dw - w) * 0.45);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.drawImage(img, ox, (h - dh) / 2, dw, dh);
        return;
    }
    const fit = fitFrame(w, h, FRAME, cover ? [0, 0, FRAME.w, FRAME.h] : [380, 120, 840, 660]);
    ctx.setTransform(dpr * fit.s, 0, 0, dpr * fit.s, dpr * fit.ox, dpr * fit.oy);
    drawRoom(ctx, r.art || r.id, sway, r.view);
}

function buildThumbs() {
    thumbs.replaceChildren();
    rooms.forEach((r, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'thumb';
        b.dataset.index = String(i);
        b.innerHTML = '<canvas width="320" height="180" aria-hidden="true"></canvas><span></span>';
        b.querySelector('span').textContent = r.name;
        thumbs.append(b);
        paintThumb(r.id);
    });
}
buildThumbs();
function paintThumb(id) {
    const i = rooms.findIndex((r) => r.id === id);
    const c = thumbs.children[i]?.querySelector('canvas');
    if (c) paintInto(c.getContext('2d'), 160, 90, 2, rooms[i], 0, true);
}

function paintRoom(sway) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = roomCanvas.clientWidth;
    const h = roomCanvas.clientHeight;
    if (roomCanvas.width !== Math.round(w * dpr)) {
        roomCanvas.width = Math.round(w * dpr);
        roomCanvas.height = Math.round(h * dpr);
    }
    paintInto(rctx, w, h, dpr, rooms[current], sway, false);
}

function swayLoop(t0) {
    const loop = (t) => {
        paintRoom(Math.sin((t - t0) / 2600) * 0.6 + pointer * 0.4);
        swayRaf = requestAnimationFrame(loop);
    };
    swayRaf = requestAnimationFrame(loop);
}
let pointer = 0;
room.addEventListener('pointermove', (e) => (pointer = (e.clientX / window.innerWidth) * 2 - 1));

function showRoom(i) {
    current = (i + rooms.length) % rooms.length;
    const r = rooms[current];
    $('#room-title').textContent = r.name;
    $('[data-room-area]').textContent = `${r.area} m²`;
    $('[data-room-blurb]').textContent = r.blurb;
    const ul = $('[data-room-features]');
    ul.replaceChildren(...r.features.map((f) => Object.assign(document.createElement('li'), { textContent: f })));
    [...thumbs.children].forEach((b, k) => b.setAttribute('aria-current', String(k === current)));
    room.classList.remove('swap');
    void room.offsetWidth;
    room.classList.add('swap');
    paintRoom(0);
}

function useRooms(set, kicker) {
    if (rooms !== set) {
        rooms = set;
        buildThumbs();
        loadStills(set);
    }
    $('[data-room-kicker]').textContent = kicker;
}

function openRoom(i, fromEl) {
    useRooms(ROOMS, PH_KICKER);
    const r = ROOMS[i];
    if (lastFit) {
        const [x, y] = lastFit.toScreen(...r.spot);
        stage.style.transformOrigin = `${x}px ${y}px`;
    }
    stage.classList.add('is-zooming');
    enterRoom(i, fromEl);
}

// Any other home: same viewer, its own rooms and window view, no zoom from the film.
function openHome(set, kicker, fromEl) {
    useRooms(set, kicker);
    enterRoom(0, fromEl);
}

function enterRoom(i, fromEl) {
    opener = fromEl || document.activeElement;
    document.documentElement.classList.add('room-open');
    main.inert = true;
    room.hidden = false;
    showRoom(i);
    requestAnimationFrame(() => room.classList.add('in'));
    if (!reduceMotion()) swayLoop(performance.now());
    $('[data-back]').focus();
}

function closeRoom() {
    if (room.hidden) return;
    cancelAnimationFrame(swayRaf);
    room.classList.remove('in');
    stage.classList.remove('is-zooming');
    document.documentElement.classList.remove('room-open');
    main.inert = false;
    const done = () => {
        room.hidden = true;
        opener?.focus({ preventScroll: true });
    };
    if (reduceMotion()) done();
    else setTimeout(done, 450);
    current = -1;
}

spots.addEventListener('click', (e) => {
    const b = e.target.closest('.spot');
    if (b) openRoom(+b.dataset.index, b);
});
thumbs.addEventListener('click', (e) => {
    const b = e.target.closest('.thumb');
    if (b) showRoom(+b.dataset.index);
});
$('[data-back]').addEventListener('click', closeRoom);
$('[data-prev]').addEventListener('click', () => showRoom(current - 1));
$('[data-next]').addEventListener('click', () => showRoom(current + 1));
document.addEventListener('keydown', (e) => {
    if (room.hidden) return;
    if (e.key === 'Escape') closeRoom();
    if (e.key === 'ArrowRight') showRoom(current + 1);
    if (e.key === 'ArrowLeft') showRoom(current - 1);
    if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const f = [...room.querySelectorAll('button')];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});
window.addEventListener('resize', () => current >= 0 && paintRoom(0));

// "Explore the penthouse" jumps to the plan.
const toPenthouse = () => window.scrollTo({ top: film.scrollYFor(0.97), behavior: reduceMotion() ? 'auto' : 'smooth' });
document.querySelectorAll('[data-to-plan]').forEach((a) =>
    a.addEventListener('click', (e) => {
        e.preventDefault();
        toPenthouse();
    }),
);

// Floor picker: every floor and every home in the tower (residences.js).
mountResidences({ toPenthouse, stepInside: openHome });

// The concept CTA explains itself instead of pretending to book anything.
$('[data-viewing]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    $('[data-viewing-note]').hidden = false;
});

