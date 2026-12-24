import { useEffect, useState } from 'react';

// Small "Try it yourself" demos for the /work page, one per project (keyed by WORK id).
// Each one shows the project's main selling point in a few clicks, in plain English.
// They are illustrations, not the real apps: prices/hours are marked as examples.
// Colours come from the card's --p variable (set per project in work.js `color`).

const btnBase = 'rounded-lg border text-xs font-semibold transition-colors';
const chip = (on) =>
    `${btnBase} px-3 py-1.5 ${on ? 'border-[var(--p)] bg-[color-mix(in_srgb,var(--p)_18%,transparent)] text-ink' : 'border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink'}`;

function Note({ children }) {
    return <p className="text-[11px] text-muted mt-3">{children}</p>;
}

/* ---------- Dot & Dapper: book a free time, a taken time can't be booked ---------- */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];
const TAKEN = new Set(['0-1', '0-4', '1-0', '1-2', '1-3', '2-5', '3-0', '3-1', '3-4', '4-2', '4-3', '2-1']);

function BookingDemo() {
    const [mine, setMine] = useState(null);
    const [msg, setMsg] = useState('Pick a free time.');
    const [shake, setShake] = useState(null);

    function pick(key, day, time) {
        if (TAKEN.has(key)) {
            setShake(key);
            setMsg('That time is already booked. The system never lets a double booking through.');
            setTimeout(() => setShake(null), 450);
            return;
        }
        setMine(key);
        setMsg(`Booked: ${day} ${time} · Haircut with any barber. Confirmation sent.`);
    }

    return (
        <div>
            <div className="grid grid-cols-[auto_repeat(5,1fr)] gap-1.5 text-[11px]">
                <span />
                {DAYS.map((d) => (
                    <span key={d} className="text-center font-semibold text-ink-soft pb-1">{d}</span>
                ))}
                {TIMES.map((t, ti) => (
                    <div key={t} className="contents">
                        <span className="pr-2 text-muted self-center tabular-nums">{t}</span>
                        {DAYS.map((d, di) => {
                            const key = `${di}-${ti}`;
                            const taken = TAKEN.has(key);
                            const isMine = mine === key;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => pick(key, d, t)}
                                    aria-label={`${d} ${t}${taken ? ', booked' : isMine ? ', your time' : ', free'}`}
                                    className={`h-8 rounded-md border transition-all ${shake === key ? 'demo-shake' : ''} ${
                                        isMine
                                            ? 'bg-[var(--p)] border-[var(--p)] text-white font-bold'
                                            : taken
                                              ? 'bg-ink/[0.06] border-transparent text-muted line-through cursor-not-allowed'
                                              : 'border-ink/15 text-ink-soft hover:border-[var(--p)] hover:text-ink'
                                    }`}
                                >
                                    {isMine ? 'Yours' : taken ? 'Booked' : 'Free'}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>
            <p className="mt-4 text-sm text-ink min-h-[2.5rem]" aria-live="polite">{msg}</p>
            <Note>Tip: click a booked time and see what happens.</Note>
        </div>
    );
}

/* ---------- Halo Residences: step into the residents' sky lounge (floor 21), pick a room and the light ----------
   Renders from the Halo explore page, resized to 1200x750 in public/work/halo/<room>-<view>-<light>.webp. */
const HALO_ROOMS = [
    { id: 'sky-lounge', name: 'Lounge', alt: 'Sky lounge with sofas and glass walls facing the Öresund strait' },
    { id: 'private-dining', name: 'Dining room', alt: 'Private dining room with an oak table for ten under brass lamps' },
    { id: 'library', name: 'Library', alt: 'Library with floor-to-ceiling bookshelves and reading chairs' },
    { id: 'bar', name: 'Bar', alt: 'Bar with a walnut counter and leather bar stools' },
    { id: 'sky-terrace', name: 'Roof terrace', alt: 'Roof terrace with wooden decking, sun loungers and olive trees behind a glass railing' },
];
const HALO_LIGHT = [
    ['midday', 'Day'],
    ['golden-hour', 'Sunset'],
    ['evening', 'Evening'],
];
const haloSrc = (room, view, light) => `/work/halo/${room}-${view}-${light}.webp`;

function HaloDemo() {
    const [room, setRoom] = useState('sky-lounge');
    const [light, setLight] = useState('golden-hour');
    const [view, setView] = useState('inside');
    const current = HALO_ROOMS.find((r) => r.id === room);

    // Warm the cache for the other lights/views of this room, so switching is instant.
    useEffect(() => {
        ['inside', 'dollhouse'].forEach((v) => HALO_LIGHT.forEach(([l]) => { new Image().src = haloSrc(room, v, l); }));
    }, [room]);

    return (
        <div>
            <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-black">
                <img
                    key={`${room}-${view}-${light}`}
                    src={haloSrc(room, view, light)}
                    alt={view === 'inside' ? current.alt : `Floor 21 from above, ${current.name.toLowerCase()} highlighted`}
                    loading="lazy"
                    className="demo-fade absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                <div className="absolute left-4 bottom-3 text-white pointer-events-none">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">Floor 21 · Sky lounge</p>
                    <p className="text-xl font-bold leading-tight">{current.name}</p>
                </div>
                <div className="absolute right-3 top-3 flex rounded-full bg-black/55 backdrop-blur p-0.5 text-[11px] font-semibold">
                    {[['inside', 'Inside'], ['dollhouse', 'From above']].map(([v, label]) => (
                        <button
                            key={v}
                            type="button"
                            onClick={() => setView(v)}
                            aria-pressed={view === v}
                            className={`px-3 py-1 rounded-full transition-colors ${view === v ? 'bg-white text-black' : 'text-white/80 hover:text-white'}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Room">
                {HALO_ROOMS.map((r) => (
                    <button key={r.id} type="button" onClick={() => setRoom(r.id)} className={chip(room === r.id)} aria-pressed={room === r.id}>{r.name}</button>
                ))}
            </div>
            <div className="mt-3 flex items-center gap-1.5" role="group" aria-label="Light">
                <span className="text-xs font-semibold text-ink-soft mr-1">Light:</span>
                {HALO_LIGHT.map(([l, label]) => (
                    <button key={l} type="button" onClick={() => setLight(l)} className={chip(light === l)} aria-pressed={light === l}>{label}</button>
                ))}
            </div>
            <Note>Switch rooms and time of day. On the real site you can step into every room, the penthouse too.</Note>
        </div>
    );
}

/* ---------- Bouquet studio: vase + flower colours ---------- */
const VASES = {
    Round: 'M110 250 C 60 250 60 330 150 330 C 240 330 240 250 190 250 Z',
    Tall: 'M120 235 L 180 235 L 172 330 L 128 330 Z',
    Bowl: 'M85 270 L 215 270 C 210 315 185 330 150 330 C 115 330 90 315 85 270 Z',
};
const GLAZE = { Sand: '#d9c6a5', Forest: '#3f6b55', Night: '#2b3550', Brick: '#b5542e' };
const FLOWERS = { Pink: '#f472b6', White: '#f5f1ea', Yellow: '#f6c344', Purple: '#a78bfa', Red: '#e11d48' };
const SPOTS = [
    [150, 120], [110, 140], [190, 140], [130, 95], [172, 98], [92, 178], [208, 178], [150, 165], [124, 190], [178, 192],
];

function Flower({ x, y, color, delay }) {
    return (
        <g className="demo-pop" style={{ animationDelay: `${delay}ms`, transformOrigin: `${x}px ${y}px` }}>
            {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx={x} cy={y - 11} rx="8" ry="12" fill={color} opacity="0.95" transform={`rotate(${a} ${x} ${y})`} />
            ))}
            <circle cx={x} cy={y} r="6" fill="#f6c344" stroke="rgba(0,0,0,.15)" />
        </g>
    );
}

function BouquetDemo() {
    const [vase, setVase] = useState('Round');
    const [glaze, setGlaze] = useState('Sand');
    const [colors, setColors] = useState(['Pink', 'White']);
    const toggle = (c) =>
        setColors((cur) => (cur.includes(c) ? (cur.length > 1 ? cur.filter((x) => x !== c) : cur) : [...cur, c]));

    return (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-5 items-center">
            <svg viewBox="40 60 220 280" className="w-full max-w-[260px] mx-auto h-auto" role="img" aria-label={`Bouquet in ${colors.join(', ').toLowerCase()} in a ${vase.toLowerCase()} vase`}>
                {SPOTS.map(([x, y], i) => (
                    <path key={`s${i}`} d={`M${x} ${y} Q ${(x + 150) / 2} ${(y + 250) / 2 - 10} 150 255`} stroke="#4d7c4a" strokeWidth="2.5" fill="none" />
                ))}
                <ellipse cx="96" cy="205" rx="22" ry="9" fill="#5f8f5a" transform="rotate(-30 96 205)" />
                <ellipse cx="204" cy="205" rx="22" ry="9" fill="#5f8f5a" transform="rotate(30 204 205)" />
                {SPOTS.map(([x, y], i) => (
                    <Flower key={`${i}-${colors.join()}`} x={x} y={y} color={FLOWERS[colors[i % colors.length]]} delay={i * 35} />
                ))}
                <path d={VASES[vase]} fill={GLAZE[glaze]} stroke="rgba(0,0,0,.25)" style={{ transition: 'fill .4s' }} />
            </svg>
            <div className="space-y-4 text-xs">
                <Group label="Flowers">
                    {Object.keys(FLOWERS).map((c) => (
                        <button key={c} type="button" onClick={() => toggle(c)} className={chip(colors.includes(c))} aria-pressed={colors.includes(c)}>
                            <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 align-middle" style={{ background: FLOWERS[c] }} />
                            {c}
                        </button>
                    ))}
                </Group>
                <Group label="Vase">
                    {Object.keys(VASES).map((v) => (
                        <button key={v} type="button" onClick={() => setVase(v)} className={chip(vase === v)} aria-pressed={vase === v}>{v}</button>
                    ))}
                </Group>
                <Group label="Glaze">
                    {Object.keys(GLAZE).map((g) => (
                        <button key={g} type="button" onClick={() => setGlaze(g)} className={chip(glaze === g)} aria-pressed={glaze === g}>
                            <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 align-middle" style={{ background: GLAZE[g] }} />
                            {g}
                        </button>
                    ))}
                </Group>
            </div>
        </div>
    );
}

function Group({ label, children }) {
    return (
        <div>
            <p className="font-semibold text-ink-soft mb-2">{label}</p>
            <div className="flex flex-wrap gap-1.5 max-w-[260px]">{children}</div>
        </div>
    );
}

/* ---------- Ruyton store: click & collect basket + open-now sign ---------- */
const PRODUCTS = [
    { id: 'ost', name: 'Aged farm cheese', price: 89 },
    { id: 'korv', name: 'Sausages from a local butcher', price: 69 },
    { id: 'paket', name: 'Weekend bundle for four', price: 349 },
];

function useOpenNow() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(t);
    }, []);
    const day = now.getDay(); // 0 = sunday
    const h = now.getHours() + now.getMinutes() / 60;
    const open = day !== 0 && h >= 8 && h < (day === 6 ? 14 : 18);
    return open;
}

function ShopDemo() {
    const [bag, setBag] = useState({});
    const [paid, setPaid] = useState(false);
    const open = useOpenNow();
    const count = Object.values(bag).reduce((a, b) => a + b, 0);
    const total = PRODUCTS.reduce((s, p) => s + (bag[p.id] || 0) * p.price, 0);
    const add = (id, d) => {
        setPaid(false);
        setBag((b) => ({ ...b, [id]: Math.max(0, (b[id] || 0) + d) }));
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <span className={`inline-flex items-center gap-2 text-xs font-bold rounded-full px-3 py-1 ${open ? 'bg-emerald-400/15 text-emerald-300' : 'bg-ink/10 text-ink-soft'}`}>
                    <span className={`w-2 h-2 rounded-full ${open ? 'bg-emerald-400 animate-pulse' : 'bg-ink-soft'}`} />
                    {open ? 'Open now' : 'Closed right now'}
                </span>
                <span className="text-xs text-ink-soft">Basket: <b className="text-ink">{count}</b></span>
            </div>
            <ul className="space-y-2">
                {PRODUCTS.map((p) => (
                    <li key={p.id} className="flex items-center gap-3 rounded-lg border border-ink/10 px-3 py-2.5">
                        <span className="flex-1 text-sm text-ink">{p.name}</span>
                        <span className="text-xs text-ink-soft tabular-nums w-14 text-right">{p.price} SEK</span>
                        <button type="button" onClick={() => add(p.id, -1)} className={`${btnBase} w-7 h-7 border-ink/15 text-ink-soft`} aria-label={`Remove ${p.name}`}>−</button>
                        <span className="w-4 text-center text-sm tabular-nums">{bag[p.id] || 0}</span>
                        <button type="button" onClick={() => add(p.id, 1)} className={`${btnBase} w-7 h-7 border-[var(--p)] text-ink`} aria-label={`Add ${p.name}`}>+</button>
                    </li>
                ))}
            </ul>
            <button
                type="button"
                disabled={!count}
                onClick={() => setPaid(true)}
                className="mt-4 w-full rounded-full py-2.5 text-sm font-bold bg-[var(--p)] text-black disabled:opacity-30 transition-opacity"
            >
                {paid ? 'Paid ✓ Collect in the shop' : `Pay by card · ${total} SEK`}
            </button>
            <Note>Example prices and example hours (Mon–Fri 8–18, Sat 8–14). The sign follows the current time.</Note>
        </div>
    );
}

/* ---------- Munamii cakery: cake builder with live price ---------- */
const SIZES = { Small: { tiers: 1, price: 395, pieces: '6–8 slices' }, Medium: { tiers: 2, price: 595, pieces: '12–14 slices' }, Large: { tiers: 3, price: 895, pieces: '20–24 slices' } };
const FLAVOURS = { Vanilla: '#f3e7c9', Chocolate: '#6b4433', Raspberry: '#f2a1b5', Pistachio: '#b9d39a' };
const DECOR = { Berries: 60, Flowers: 90, None: 0 };

function CakeDemo() {
    const [size, setSize] = useState('Medium');
    const [flavour, setFlavour] = useState('Raspberry');
    const [decor, setDecor] = useState('Berries');
    const [text, setText] = useState('Congrats!');
    const s = SIZES[size];
    const price = s.price + DECOR[decor] + (text.trim() ? 40 : 0);
    const tiers = Array.from({ length: s.tiers }, (_, i) => i);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-5 items-center">
            <div>
                <svg viewBox="0 0 240 220" className="w-full max-w-[250px] mx-auto h-auto" role="img" aria-label={`${size} ${flavour.toLowerCase()} cake`}>
                    <ellipse cx="120" cy="200" rx="105" ry="10" fill="rgba(255,255,255,.08)" />
                    {tiers.map((i) => {
                        const w = 190 - i * 50;
                        const hgt = 44;
                        const y = 196 - (i + 1) * hgt;
                        return (
                            <g key={i} style={{ transition: 'all .4s' }}>
                                <rect x={120 - w / 2} y={y} width={w} height={hgt} rx="8" fill={FLAVOURS[flavour]} style={{ transition: 'fill .4s' }} />
                                <rect x={120 - w / 2} y={y} width={w} height="10" rx="6" fill="#fff" opacity=".9" />
                                {decor !== 'None' && [0.2, 0.5, 0.8].map((p) => (
                                    <circle key={p} className="demo-pop" cx={120 - w / 2 + w * p} cy={y - 2} r={decor === 'Berries' ? 5 : 7} fill={decor === 'Berries' ? '#c81e4a' : '#fff4f8'} stroke={decor === 'Flowers' ? '#f472b6' : 'none'} strokeWidth="3" />
                                ))}
                            </g>
                        );
                    })}
                    {text.trim() && (
                        <text x="120" y={196 - 22} textAnchor="middle" fontSize="13" fontWeight="700" fill={flavour === 'Chocolate' ? '#fff' : '#5b2a3a'} fontFamily="Georgia, serif">
                            {text.slice(0, 16)}
                        </text>
                    )}
                </svg>
                <p className="text-center mt-2">
                    <span className="text-3xl font-extrabold text-ink tabular-nums">{price} SEK</span>
                    <span className="block text-xs text-muted">{s.pieces}</span>
                </p>
            </div>
            <div className="space-y-4 text-xs">
                <Group label="Size">
                    {Object.keys(SIZES).map((k) => (
                        <button key={k} type="button" onClick={() => setSize(k)} className={chip(size === k)} aria-pressed={size === k}>{k}</button>
                    ))}
                </Group>
                <Group label="Flavour">
                    {Object.keys(FLAVOURS).map((k) => (
                        <button key={k} type="button" onClick={() => setFlavour(k)} className={chip(flavour === k)} aria-pressed={flavour === k}>{k}</button>
                    ))}
                </Group>
                <Group label="Decoration">
                    {Object.keys(DECOR).map((k) => (
                        <button key={k} type="button" onClick={() => setDecor(k)} className={chip(decor === k)} aria-pressed={decor === k}>{k}</button>
                    ))}
                </Group>
                <div>
                    <label htmlFor="cake-text" className="font-semibold text-ink-soft mb-2 block">Text on the cake</label>
                    <input id="cake-text" value={text} maxLength={16} onChange={(e) => setText(e.target.value)} className="w-full max-w-[220px] rounded-lg border border-ink/15 bg-transparent px-3 py-1.5 text-sm text-ink focus:border-[var(--p)] outline-none" />
                </div>
                <p className="text-[11px] text-muted">Example prices.</p>
            </div>
        </div>
    );
}

/* ---------- Northwind intranet: AI assistant with sources ---------- */
const QA = [
    { q: 'How do I apply for holiday?', a: 'Apply in the HR portal under Time off, at least four weeks ahead. Your manager approves the request there.', src: 'Holiday policy 2026' },
    { q: 'Where do I find the logo?', a: 'Logos in every format are in the Marketing hub under Brand. Use the dark version on light backgrounds.', src: 'Brand guide' },
    { q: 'Who do I contact about IT problems?', a: 'Create a ticket through IT support on the start page. For urgent issues, call the support number during the day.', src: 'IT routines' },
];

function IntranetDemo() {
    const [i, setI] = useState(null);
    const [shown, setShown] = useState('');
    useEffect(() => {
        if (i === null) return;
        const full = QA[i].a;
        let n = 0;
        setShown('');
        const t = setInterval(() => {
            n += 3;
            setShown(full.slice(0, n));
            if (n >= full.length) clearInterval(t);
        }, 18);
        return () => clearInterval(t);
    }, [i]);
    const done = i !== null && shown.length >= QA[i].a.length;

    return (
        <div>
            <div className="rounded-xl border border-ink/10 p-4 min-h-[150px]">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--p)] mb-3">NorthChat · AI assistant</p>
                {i === null ? (
                    <p className="text-sm text-ink-soft">Ask a question and the assistant answers from the company's own documents.</p>
                ) : (
                    <div className="space-y-3 text-sm">
                        <p className="ml-auto max-w-[85%] w-fit rounded-xl rounded-br-sm bg-ink/10 px-3 py-2 text-ink">{QA[i].q}</p>
                        <p className="max-w-[90%] text-ink leading-relaxed" aria-live="polite">{shown}</p>
                        {done && (
                            <span className="demo-pop inline-flex items-center gap-1.5 rounded-full border border-[var(--p)] px-2.5 py-0.5 text-[11px] text-ink">
                                Source: {QA[i].src}
                            </span>
                        )}
                    </div>
                )}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
                {QA.map((x, k) => (
                    <button key={x.q} type="button" onClick={() => setI(k)} className={chip(i === k)}>{x.q}</button>
                ))}
            </div>
            <Note>Northwind is a fictional company. The real client is under NDA.</Note>
        </div>
    );
}

/* ---------- Arkiv: PIN unlock, encrypted files ---------- */
const FILES = [
    ['Passport.pdf', '2.1 MB'],
    ['Lease.pdf', '640 kB'],
    ['Job photos, Möllevången (24)', '48 MB'],
    ['Insurance.pdf', '310 kB'],
];

function VaultDemo() {
    const [pin, setPin] = useState('');
    const open = pin.length === 4;
    const press = (d) => setPin((p) => (p.length < 4 ? p + d : p));

    return (
        <div className="max-w-[300px] mx-auto">
            {!open ? (
                <div className="text-center">
                    <p className="text-sm text-ink-soft mb-3">Enter PIN</p>
                    <div className="flex justify-center gap-3 mb-5">
                        {[0, 1, 2, 3].map((k) => (
                            <span key={k} className={`w-3 h-3 rounded-full border ${k < pin.length ? 'bg-[var(--p)] border-[var(--p)]' : 'border-ink/30'}`} />
                        ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((d, k) =>
                            d === '' ? <span key={k} /> : (
                                <button
                                    key={k}
                                    type="button"
                                    onClick={() => (d === '⌫' ? setPin((p) => p.slice(0, -1)) : press(d))}
                                    className="h-11 rounded-full border border-ink/15 text-ink text-lg hover:border-[var(--p)] transition-colors"
                                    aria-label={d === '⌫' ? 'Delete' : d}
                                >
                                    {d}
                                </button>
                            ),
                        )}
                    </div>
                    <Note>Try any four digits.</Note>
                </div>
            ) : (
                <div className="demo-pop">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-bold text-ink">Unlocked</p>
                        <button type="button" onClick={() => setPin('')} className={chip(false)}>Lock again</button>
                    </div>
                    <ul className="space-y-2">
                        {FILES.map(([n, s]) => (
                            <li key={n} className="flex items-center gap-3 rounded-lg border border-ink/10 px-3 py-2 text-sm">
                                <span className="w-2 h-2 rounded-full bg-[var(--p)]" aria-hidden="true" />
                                <span className="flex-1 text-ink truncate">{n}</span>
                                <span className="text-[11px] text-muted">{s}</span>
                            </li>
                        ))}
                    </ul>
                    <Note>Everything is encrypted on the phone. Without the PIN, nobody can read the files, not even us.</Note>
                </div>
            )}
        </div>
    );
}

export const DEMOS = {
    'dot-and-dapper': BookingDemo,
    'halo-residences': HaloDemo,
    'bouquet-studio': BouquetDemo,
    'ruyton-store': ShopDemo,
    'munamii-cakery': CakeDemo,
    'northwind-intranet': IntranetDemo,
    arkiv: VaultDemo,
};
