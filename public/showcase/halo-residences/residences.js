// Residence picker for Halo: a stacking plan of the tower (every floor, every home,
// coloured by status), the floor plate of the chosen floor, and a panel per home
// with price, layout and a viewing request.
//
// All homes come from the data below. In a client build this is their price list
// (a spreadsheet export or a Google Sheet), so the agent can mark a home as sold
// without touching code. Deep links: #residence-18B opens that home directly.

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'SEK', maximumFractionDigits: 0 });

const TOP_FLOOR = 27;
const AMENITIES = { 0: 'Lobby & concierge', 5: 'Spa & residents’ club', 21: 'Sky lounge' };

// Floor plates live in a 200 x 200 box (20 x 20 m), west (the sea) on the left.
// Rooms are fractions of the home's own box, for the indicative layout drawing.
const TYPES = {
    A: {
        name: 'Sea-view two-bedroom', beds: 2, baths: 2, area: 97, outdoor: 12, aspect: 'West and north', sea: true,
        box: [0, 0, 110, 88],
        rooms: [[0, 0, 0.58, 0.6, 'Living & kitchen'], [0.58, 0, 0.42, 0.52, 'Bedroom'], [0.58, 0.52, 0.42, 0.48, 'Bedroom'], [0.3, 0.6, 0.28, 0.4, 'Bath'], [0, 0.6, 0.3, 0.4, 'En suite']],
    },
    B: {
        name: 'City two-bedroom', beds: 2, baths: 1, area: 79, outdoor: 8, aspect: 'North and east', sea: false,
        box: [110, 0, 90, 88],
        rooms: [[0, 0, 1, 0.55, 'Living & kitchen'], [0, 0.55, 0.42, 0.45, 'Bedroom'], [0.42, 0.55, 0.26, 0.45, 'Bath'], [0.68, 0.55, 0.32, 0.45, 'Bedroom']],
    },
    C: {
        name: 'One-bedroom', beds: 1, baths: 1, area: 70, outdoor: 7, aspect: 'East and south', sea: false,
        box: [120, 112, 80, 88],
        rooms: [[0, 0, 0.42, 0.36, 'Bath'], [0.42, 0, 0.58, 0.36, 'Hall'], [0, 0.36, 0.46, 0.64, 'Bedroom'], [0.46, 0.36, 0.54, 0.64, 'Living & kitchen']],
    },
    D: {
        name: 'Corner three-bedroom', beds: 3, baths: 2, area: 106, outdoor: 14, aspect: 'South and west', sea: true,
        box: [0, 112, 120, 88],
        rooms: [[0, 0, 0.36, 0.38, 'Bedroom'], [0.36, 0, 0.26, 0.38, 'Bath'], [0.62, 0, 0.38, 0.38, 'Bedroom'], [0, 0.38, 0.56, 0.62, 'Living & kitchen'], [0.56, 0.38, 0.44, 0.62, 'Main bedroom']],
    },
    W: {
        name: 'Garden residence, sea side', beds: 3, baths: 2, area: 168, outdoor: 48, aspect: 'West, along the whole sea front', sea: true,
        box: [0, 0, 92, 200],
        rooms: [[0, 0, 1, 0.42, 'Living & kitchen'], [0, 0.42, 0.55, 0.28, 'Suite'], [0.55, 0.42, 0.45, 0.16, 'Bath'], [0.55, 0.58, 0.45, 0.12, 'Hall'], [0, 0.7, 0.5, 0.3, 'Bedroom'], [0.5, 0.7, 0.5, 0.3, 'Bedroom']],
    },
    E: {
        name: 'Garden residence, city side', beds: 3, baths: 2, area: 168, outdoor: 40, aspect: 'East, along the whole city front', sea: false,
        box: [108, 0, 92, 200], mirror: true,
        rooms: [[0, 0, 1, 0.42, 'Living & kitchen'], [0, 0.42, 0.55, 0.28, 'Suite'], [0.55, 0.42, 0.45, 0.16, 'Bath'], [0.55, 0.58, 0.45, 0.12, 'Hall'], [0, 0.7, 0.5, 0.3, 'Bedroom'], [0.5, 0.7, 0.5, 0.3, 'Bedroom']],
    },
    PH: {
        name: 'The Penthouse', beds: 3, baths: 3, area: 412, outdoor: 66, aspect: 'Every direction, 270° of glass', sea: true,
        box: [0, 0, 200, 200], onRequest: true,
        rooms: [[0, 0, 0.65, 0.45, 'Living & dining'], [0.65, 0, 0.35, 0.45, 'Kitchen'], [0, 0.45, 0.45, 0.55, 'Main suite'], [0.45, 0.45, 0.25, 0.2, 'Hall'], [0.45, 0.65, 0.25, 0.35, 'Bath'], [0.7, 0.45, 0.3, 0.55, 'Terrace & pool']],
    },
};

// Status from the sales list. Everything not listed is available.
const SOLD = '01A 01B 01C 01D 02A 02D 03A 03B 03C 04B 04D 06B 06D 07A 07D 09A 09D 10A 10B 10C 10D 11C 11D 12B 12C 13A 13B 13D 14A 14B 14D 15B 16C 16D 18A 20B 20C 23B 24B 24C 24D 25W'.split(' ');
const RESERVED = '04C 06C 07C 08D 11B 15A 15C 26E'.split(' ');

const typesOn = (f) => (f === TOP_FLOOR ? ['PH'] : f >= 25 ? ['W', 'E'] : ['A', 'B', 'C', 'D']);
const pad = (n) => String(n).padStart(2, '0');

// Price per m² climbs with the floor; sea views and gardens carry a premium.
function priceFor(f, t) {
    const perM2 = (64000 + f * 1500) * (t.sea ? 1.1 : 1) * (t.outdoor > 30 ? 1.15 : 1);
    return Math.round((t.area * perM2) / 25000) * 25000;
}

const HOMES = [];
for (let f = 1; f <= TOP_FLOOR; f++) {
    if (AMENITIES[f]) continue;
    for (const key of typesOn(f)) {
        const t = TYPES[key];
        const id = `${pad(f)}${key}`;
        HOMES.push({
            id, floor: f, key, t,
            label: key === 'PH' ? 'The Penthouse' : `Residence ${id}`,
            status: SOLD.includes(id) ? 'sold' : RESERVED.includes(id) ? 'reserved' : 'available',
            price: t.onRequest ? null : priceFor(f, t),
        });
    }
}
const byId = Object.fromEntries(HOMES.map((h) => [h.id, h]));
const STATUS_LABEL = { available: 'Available', reserved: 'Reserved', sold: 'Sold' };

// Rooms for the viewer in halo.js ("Step inside"). The window view follows the home:
// west homes look over the sound, east homes over the city, low floors into the neighbours.
function roomsFor(h) {
    const t = h.t;
    const m = Math.round(h.floor * 3.4);
    const view = { sea: t.sea, height: m };
    const out = t.sea ? 'the Öresund bridge and the sunset' : 'the lights of Malmö';
    const low = m < (t.sea ? 26 : 48) ? ' At this height the neighbours are part of the view; the higher floors look over them.' : '';
    const big = t.outdoor > 30;
    // Interior renders from the 3D model (explore.html), one set per home type. Floors 1-8 get
    // the "low" set, where neighbouring buildings fill the windows. The balcony has no 3D space
    // yet, so it keeps the drawn view.
    const band = h.floor >= 25 ? 'top' : h.floor <= 8 ? 'low' : 'high';
    const still = (room) => `rooms/homes/${h.key}-${band}-${room}.webp?v=2`;
    return [
        {
            id: `${h.id}-living`, art: 'home-living', img: still('living'), view, name: 'Living & kitchen', area: Math.round(t.area * 0.42),
            blurb: `Open-plan living with floor-to-ceiling glass facing ${t.aspect.toLowerCase()}, looking out over ${out}.${low}`,
            features: ['Oak floors with underfloor heating', 'Kitchen with stone worktops and integrated appliances', '2.8 m ceilings'],
        },
        {
            id: `${h.id}-bedroom`, art: 'home-bedroom', img: still('bedroom'), view, name: t.beds > 1 ? 'Main bedroom' : 'Bedroom', area: Math.round(t.area * 0.16),
            blurb: t.beds > 1 ? `The largest of ${t.beds} bedrooms, with built-in wardrobes and blackout blinds.` : 'A calm bedroom with built-in wardrobes and blackout blinds.',
            features: ['Built-in wardrobes', 'Blackout blinds', `${m} m above the street`],
        },
        {
            id: `${h.id}-bath`, art: 'home-bath', img: still('bath'), view, name: 'Bathroom', area: Math.round(t.area * 0.07),
            blurb: t.baths > 1 ? `One of ${t.baths} bathrooms, tiled floor to ceiling with a bathtub.` : 'Tiled floor to ceiling, with a bathtub and a walk-in shower.',
            features: ['Heated floor', 'Bathtub and walk-in shower', 'Washer and dryer'],
        },
        {
            id: `${h.id}-outdoor`, art: 'home-balcony', view, name: big ? 'Garden terrace' : 'Balcony', area: t.outdoor,
            blurb: big ? 'A planted terrace the size of a small garden, with room for a dinner table and loungers.' : `A glazed-rail balcony on the ${t.sea ? 'sea' : 'city'} side, sheltered from the wind.`,
            features: big ? ['Planted beds with irrigation', 'Outdoor kitchen connection', 'Glass railings'] : ['Glass railings', 'Outdoor lighting and socket', 'Evening sun' + (t.sea ? '' : ' on the city side')],
        },
    ];
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const priceText = (h) => (h.price == null ? 'Price on request' : money.format(h.price));
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountResidences({ toPenthouse, stepInside } = {}) {
    const root = document.querySelector('#residences');
    if (!root) return;
    const $ = (s, el = root) => el.querySelector(s);
    const stack = $('[data-stack]');
    const plate = $('[data-plate]');
    const list = $('[data-unit-list]');
    const count = $('[data-res-count]');
    const maxSel = $('[data-f-max]');
    const seaBox = $('[data-f-sea]');
    const availBox = $('[data-f-avail]');
    const dlg = document.querySelector('[data-unit]');
    const panel = dlg.querySelector('.unit-panel');
    const main = document.querySelector('#main');

    const filter = { beds: 'any', max: Infinity, sea: false, avail: false };
    const matches = (h) =>
        (filter.beds === 'any' || (filter.beds === 3 ? h.t.beds >= 3 : h.t.beds === filter.beds)) &&
        (filter.max === Infinity || (h.price != null && h.price <= filter.max)) &&
        (!filter.sea || h.t.sea) &&
        (!filter.avail || h.status === 'available');

    let floor = 18;

    // ---------- stacking plan: one row per floor, one cell per home
    const rows = [];
    for (let f = TOP_FLOOR; f >= 0; f--) {
        const li = document.createElement('li');
        const num = `<span class="lvl-num">${f === 0 ? 'G' : pad(f)}</span>`;
        if (AMENITIES[f] != null) {
            li.innerHTML = `<div class="lvl lvl-amenity">${num}<span class="cells"><span class="amenity-name">${esc(AMENITIES[f])}</span></span></div>`;
        } else {
            const homes = HOMES.filter((h) => h.floor === f);
            li.innerHTML = `<button class="lvl" type="button" data-floor-btn="${f}" aria-pressed="false">${num}<span class="cells">${homes
                .map((h) => `<span class="cell is-${h.status}" data-cell="${h.id}" style="flex-grow:${h.t.box[2] * h.t.box[3]}">${h.key === 'PH' ? '<span class="cell-name">Penthouse</span>' : ''}</span>`)
                .join('')}</span></button>`;
            rows.push(li.firstElementChild);
        }
        stack.append(li);
    }

    // ---------- floor plate of the chosen floor
    const SVG_NS = 'http://www.w3.org/2000/svg';
    function drawPlate(f) {
        const homes = HOMES.filter((h) => h.floor === f);
        const garden = homes[0].key === 'W';
        const single = homes[0].key === 'PH';
        const core = single ? '' : garden
            ? '<rect class="corridor" x="92" y="0" width="16" height="200"/><rect class="core" x="92" y="78" width="16" height="44"/>'
            : '<rect class="corridor" x="0" y="88" width="200" height="24"/><rect class="core" x="84" y="88" width="32" height="24"/>';
        plate.innerHTML = `
            <rect class="outline" x="0" y="0" width="200" height="200"/>
            ${core}
            ${homes.map((h) => {
                const [x, y, w, hh] = h.t.box;
                const cls = `u is-${h.status}${matches(h) ? '' : ' is-out'}`;
                return `<g class="${cls}" data-id="${h.id}"><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${hh - 4}" rx="2"/>
                    <text x="${x + w / 2}" y="${y + hh / 2 - 2}" class="u-id">${h.key === 'PH' ? 'Penthouse' : h.id}</text>
                    <text x="${x + w / 2}" y="${y + hh / 2 + 11}" class="u-sub">${h.t.beds} bed · ${h.t.area} m²</text></g>`;
            }).join('')}
            <text class="compass" x="-8" y="100" transform="rotate(-90 -8 100)">Sea · west</text>
            <text class="compass" x="208" y="100" transform="rotate(90 208 100)">City · east</text>`;
        plate.setAttribute('aria-label', `Floor plan of floor ${f}`);
    }

    function drawList(f) {
        const homes = HOMES.filter((h) => h.floor === f);
        list.innerHTML = homes.map((h) => `
            <li><button type="button" class="unit-card${matches(h) ? '' : ' is-out'}" data-id="${h.id}">
                <span class="uc-id">${h.key === 'PH' ? 'PH' : h.id}</span>
                <span class="uc-main"><strong>${esc(h.t.name)}</strong><small>${h.t.beds} bed · ${h.t.area} m² · ${esc(h.t.aspect)}</small></span>
                <span class="uc-side"><span class="pill pill-${h.status}">${STATUS_LABEL[h.status]}</span><small>${h.status === 'sold' ? '&nbsp;' : esc(priceText(h))}</small></span>
            </button></li>`).join('');
    }

    function selectFloor(f) {
        floor = f;
        rows.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.floorBtn === f)));
        const homes = HOMES.filter((h) => h.floor === f);
        const open = homes.filter((h) => h.status === 'available');
        const from = Math.min(...open.map((h) => h.price ?? Infinity));
        $('[data-fv-kicker]').textContent = f === TOP_FLOOR ? 'Floor 27 · The crown' : f >= 25 ? `Floor ${f} · Garden residences` : `Floor ${pad(f)}`;
        $('[data-fv-title]').textContent = homes.length === 1 ? 'One home, the whole floor' : `${homes.length} homes on this floor`;
        $('[data-fv-sub]').textContent = !open.length
            ? 'All homes on this floor are sold or reserved.'
            : `${open.length} of ${homes.length} available${Number.isFinite(from) ? ` · from ${money.format(from)}` : ' · price on request'}`;
        drawPlate(f);
        drawList(f);
    }

    function applyFilter() {
        let n = 0;
        HOMES.forEach((h) => {
            const ok = matches(h);
            if (ok) n++;
            stack.querySelector(`[data-cell="${h.id}"]`).classList.toggle('is-out', !ok);
        });
        rows.forEach((b) => {
            const f = +b.dataset.floorBtn;
            const homes = HOMES.filter((h) => h.floor === f);
            const hits = homes.filter(matches).length;
            const open = homes.filter((h) => h.status === 'available').length;
            b.classList.toggle('is-empty', !hits);
            b.setAttribute('aria-label', `Floor ${f}: ${open} of ${homes.length} available${hits !== homes.length ? `, ${hits} match your filters` : ''}`);
        });
        count.textContent = `${n} of ${HOMES.length} residences match`;
        selectFloor(floor);
    }

    // ---------- filters
    root.querySelectorAll('[data-f-beds]').forEach((b) =>
        b.addEventListener('click', () => {
            const v = b.dataset.fBeds;
            filter.beds = v === 'any' ? 'any' : +v;
            root.querySelectorAll('[data-f-beds]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
            applyFilter();
        }),
    );
    maxSel.addEventListener('change', () => {
        filter.max = maxSel.value ? +maxSel.value : Infinity;
        applyFilter();
    });
    seaBox.addEventListener('change', () => {
        filter.sea = seaBox.checked;
        applyFilter();
    });
    availBox.addEventListener('change', () => {
        filter.avail = availBox.checked;
        applyFilter();
    });

    stack.addEventListener('click', (e) => {
        const b = e.target.closest('[data-floor-btn]');
        if (!b) return;
        selectFloor(+b.dataset.floorBtn);
        // On phones the floor sits under the tower, so bring it into view.
        if (window.matchMedia('(max-width: 860px)').matches) {
            $('.floor-view').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
        }
    });
    // Up/down arrows walk the tower once a floor has focus.
    stack.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        const i = rows.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        const next = rows[Math.min(rows.length - 1, Math.max(0, i + (e.key === 'ArrowUp' ? -1 : 1)))];
        next.focus();
        selectFloor(+next.dataset.floorBtn);
    });

    const hot = (id, on) => {
        plate.querySelector(`[data-id="${id}"]`)?.classList.toggle('is-hot', on);
        list.querySelector(`[data-id="${id}"]`)?.classList.toggle('is-hot', on);
    };
    for (const el of [plate, list]) {
        el.addEventListener('click', (e) => {
            const t = e.target.closest('[data-id]');
            if (t) openUnit(t.dataset.id, el === list ? t : list.querySelector(`[data-id="${t.dataset.id}"]`));
        });
        el.addEventListener('pointerover', (e) => {
            const t = e.target.closest('[data-id]');
            if (t) hot(t.dataset.id, true);
        });
        el.addEventListener('pointerout', (e) => {
            const t = e.target.closest('[data-id]');
            if (t) hot(t.dataset.id, false);
        });
    }

    // ---------- one home: side panel
    let current = null;
    let opener = null;

    function planSvg(t) {
        const [, , w, h] = t.box;
        // About 13 px on screen: the drawing is scaled to fit ~410 x 300 px.
        const fs = 13 / Math.min(410 / (w + 16), 300 / (h + 8));
        const rooms = t.rooms.map(([x, y, rw, rh, name]) => {
            const rx = (t.mirror ? 1 - x - rw : x) * w;
            const ry = y * h;
            return `<rect x="${rx}" y="${ry}" width="${rw * w}" height="${rh * h}"/><text x="${rx + (rw * w) / 2}" y="${ry + (rh * h) / 2 + fs / 3}" font-size="${fs}">${esc(name)}</text>`;
        }).join('');
        const sea = t.box[0] === 0 ? `<text class="compass" x="-5" y="${h / 2}" font-size="${fs * 0.85}" transform="rotate(-90 -5 ${h / 2})">Sea</text>` : '';
        return `<svg class="unit-plan" viewBox="-12 -4 ${w + 16} ${h + 8}" role="img" aria-label="Indicative layout">${rooms}${sea}</svg>`;
    }

    function openUnit(id, fromEl) {
        const h = byId[id];
        if (!h) return;
        current = h;
        if (h.floor !== floor) selectFloor(h.floor);
        opener = fromEl || document.activeElement;
        dlg.querySelector('[data-u-kicker]').textContent = `Floor ${h.floor} · ${h.key === 'PH' ? 'Whole floor' : `Residence ${h.id}`}`;
        dlg.querySelector('#unit-title').textContent = h.t.name;
        const st = dlg.querySelector('[data-u-status]');
        st.className = `pill pill-${h.status}`;
        st.textContent = STATUS_LABEL[h.status];
        dlg.querySelector('[data-u-price]').textContent = h.status === 'sold' ? 'Sold' : priceText(h);
        dlg.querySelector('[data-u-specs]').innerHTML = [
            ['Living area', `${h.t.area} m²`],
            ['Bedrooms', h.t.beds],
            ['Bathrooms', h.t.baths],
            [h.t.outdoor > 30 ? 'Terrace' : 'Balcony', `${h.t.outdoor} m²`],
        ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
        dlg.querySelector('[data-u-aspect]').textContent = `Faces ${h.t.aspect.toLowerCase()}${h.t.sea ? ', with a view of the Öresund bridge' : ''}. ${Math.round(h.floor * 3.4)} m above the street.`;
        dlg.querySelector('[data-u-plan]').innerHTML = planSvg(h.t);
        dlg.querySelector('[data-u-enquire]').textContent = h.status === 'sold' ? 'Join the waiting list' : 'Book a viewing';
        dlg.querySelector('[data-u-tour]').hidden = h.key !== 'PH' && !stepInside;
        dlg.querySelector('[data-u-copied]').hidden = true;

        if (dlg.hidden) {
            document.documentElement.classList.add('unit-open');
            main.inert = true;
            dlg.hidden = false;
            requestAnimationFrame(() => dlg.classList.add('in'));
        }
        panel.scrollTop = 0;
        history.replaceState(null, '', `#residence-${h.id}`);
        dlg.querySelector('.unit-close').focus();
    }

    function closeUnit(after) {
        if (dlg.hidden) return;
        dlg.classList.remove('in');
        document.documentElement.classList.remove('unit-open');
        main.inert = false;
        history.replaceState(null, '', location.pathname + location.search);
        const done = () => {
            dlg.hidden = true;
            if (after) after();
            else opener?.focus({ preventScroll: true });
        };
        if (reduceMotion()) done();
        else setTimeout(done, 380);
    }

    dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-unit-close]')) closeUnit();
    });
    dlg.querySelector('[data-u-enquire]').addEventListener('click', () => {
        const h = current;
        closeUnit(() => {
            const form = document.querySelector('[data-viewing]');
            form.elements.residence.value = h.label;
            const pick = document.querySelector('[data-viewing-pick]');
            pick.querySelector('strong').textContent = h.label;
            pick.hidden = false;
            document.querySelector('#viewing').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
            form.elements.name.focus({ preventScroll: true });
        });
    });
    dlg.querySelector('[data-u-tour]').addEventListener('click', () => {
        const h = current;
        const card = list.querySelector(`[data-id="${h.id}"]`);
        closeUnit(() => (h.key === 'PH' ? toPenthouse?.() : stepInside(roomsFor(h), `Floor ${h.floor} · Residence ${h.id}`, card)));
    });
    dlg.querySelector('[data-u-share]').addEventListener('click', async () => {
        const url = `${location.origin}${location.pathname}#residence-${current.id}`;
        try {
            await navigator.clipboard.writeText(url);
            dlg.querySelector('[data-u-copied]').hidden = false;
        } catch {
            window.prompt('Copy this link', url);
        }
    });
    document.querySelector('[data-viewing-clear]')?.addEventListener('click', () => {
        document.querySelector('[data-viewing]').elements.residence.value = '';
        document.querySelector('[data-viewing-pick]').hidden = true;
    });

    document.addEventListener('keydown', (e) => {
        if (dlg.hidden) return;
        if (e.key === 'Escape') closeUnit();
        if (e.key === 'Tab') {
            // Keep focus inside the panel.
            const f = [...panel.querySelectorAll('button:not([hidden])')];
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

    // Deep link: an agent can send getapexdesk.com/...#residence-18B straight to a buyer.
    function fromHash() {
        const m = location.hash.match(/^#residence-(\w+)$/);
        if (!m || !byId[m[1]]) return;
        root.scrollIntoView();
        openUnit(m[1], list.querySelector(`[data-id="${m[1]}"]`));
        opener = list.querySelector(`[data-id="${m[1]}"]`);
    }
    window.addEventListener('hashchange', fromHash);

    applyFilter();
    fromHash();
}
