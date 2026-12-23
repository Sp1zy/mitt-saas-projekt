import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ApexMark, StudioHeader, StudioFooter } from '../components/StudioChrome.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';
import { useActiveStep, useScrollStory } from '../components/useScrollStory.js';
import { WORK, STUDIO_EMAIL, workImage } from '../data/work.js';

const SERVICES = [
    {
        n: '01',
        title: 'Hemsidor för lokala företag',
        body: 'Butiker, bagerier, salonger och restauranger. En snabb sida som visar vad du säljer, var du finns och när du har öppet, och som gör det lätt att ringa eller beställa.',
        example: 'munamii-cakery',
    },
    {
        n: '02',
        title: 'Boknings- och beställningssystem',
        body: 'Kunderna bokar en tid eller beställer på nätet, och du får färre samtal. Vi löser det svåra: riktiga lediga tider, inga dubbelbokningar och betalning via leverantörer du redan använder.',
        example: 'dot-and-dapper',
    },
    {
        n: '03',
        title: 'Webbappar och interna verktyg',
        body: 'Intranät, dashboards och säkra appar för ditt team. Byggda så att de som använder dem varje dag kan uppdatera innehållet själva.',
        example: 'northwind-intranet',
    },
    {
        n: '04',
        title: '3D- och interaktiva produktbyggare',
        body: 'Låt kunderna sätta ihop sin egen produkt och se den live innan de köper, oavsett om det är en bukett, en tårta eller en möbel.',
        example: 'bouquet-studio',
    },
];

// Fixed website packages. Same numbers as the internal price list
// (Sigh Business/apexdesk/outreach/quote-template.md): change both together.
// `need` is the matching option in the quote form, so "Välj" pre-selects it.
const PACKAGES = [
    {
        name: 'Start',
        price: '4 000 kr',
        monthly: '199 kr/mån',
        pitch: 'För dig som behöver synas på nätet, snabbt.',
        features: [
            'En sida med allt viktigt: tjänster eller meny, omdömen, öppettider, karta och kontakt',
            'Byggd för mobilen först',
            'Webbhotell, SSL och domän ingår',
            'Små ändringar av text och bilder ingår (30 min/mån)',
        ],
        note: '14 dagar gratis att prova',
        need: 'Start-paketet (4 000 kr)',
    },
    {
        name: 'Växa',
        price: '7 500 kr',
        monthly: '399 kr/mån',
        pitch: 'För dig som vill ha fler kunder från Google.',
        features: [
            'Upp till 5 sidor',
            'Koppling till ditt boknings- eller beställningssystem (Bokadirekt, Fresha, Wolt m.fl.)',
            'Vi snyggar till din Google-företagsprofil',
            'Lokal SEO: rätt titlar, beskrivningar och sökord',
            'Ändringar ingår (1 h/mån)',
        ],
        note: '14 dagar gratis att prova',
        need: 'Växa-paketet (7 500 kr)',
        featured: true,
    },
    {
        name: 'Boka',
        price: '15 000 kr',
        from: true,
        monthly: '699 kr/mån',
        pitch: 'För dig som tar emot bokningar eller beställningar.',
        features: [
            'Eget bokningssystem med riktiga lediga tider',
            'Inga dubbelbokningar, aldrig',
            'Bekräftelse via e-post till kunden',
            'Enkel adminvy för dig och personalen',
            'Ändringar ingår (2 h/mån) och förtur på support',
        ],
        note: 'Halva vid beställning, halva vid lansering',
        need: 'Boka-paketet (från 15 000 kr)',
        example: 'dot-and-dapper',
    },
];

const ADDONS = [
    ['Extra sida', '500 kr'],
    ['Google-företagsprofil från grunden', '1 000 kr'],
    ['Enkel logotyp', '1 500 kr'],
    ['Redigering av dina egna bilder', '500 kr'],
    ['Flytt av befintlig hemsida', '1 500 kr'],
    ['Arbete utöver det som ingår', '500 kr/h'],
];

const PROCESS = [
    { n: '1', title: 'Berätta vad du behöver', body: 'Välj ett paket eller beskriv vad du vill ha med några rader. Vi svarar inom ett dygn med frågor och ett fast pris.' },
    { n: '2', title: 'Vi designar och bygger', body: 'Du får en testlänk tidigt och ser sidan växa fram. Med Start och Växa har du 14 dagar på dig att prova innan du betalar något.' },
    { n: '3', title: 'Lansering', body: 'Vi lägger ut sidan på din egen domän. Koden, designen och kontona är dina.' },
    { n: '4', title: 'Ändringar när du behöver', body: 'Nya produkter, nya priser, en ny sida: säg till så fixar vi det. Mindre ändringar ingår i månadskostnaden.' },
];

const FAQS = [
    {
        q: 'Vad kostar en hemsida?',
        a: 'Våra paket har fasta priser: Start 4 000 kr, Växa 7 500 kr och Boka från 15 000 kr, plus en månadskostnad från 199 kr för drift, domän och ändringar. Behöver du något annat, till exempel en webbapp, får du ett fast pris innan vi börjar.',
    },
    {
        q: 'Hur fungerar de 14 gratisdagarna?',
        a: 'Vi bygger din sida på en testlänk och du får en runda ändringar. Efter 14 dagar bestämmer du: ja, då betalar du och sidan flyttas till din domän. Nej, då tar vi ner den och det kostar dig ingenting. Gäller Start och Växa.',
    },
    {
        q: 'Vad ingår i månadskostnaden?',
        a: 'Webbhotell, SSL-certifikat, domän och mindre ändringar av text och bilder varje månad. Ingen bindningstid, en månads uppsägning.',
    },
    {
        q: 'Hur lång tid tar det?',
        a: 'En enkel företagssida är ofta klar på en till två veckor. Större system delas upp i delmål som du kan se och testa längs vägen.',
    },
    {
        q: 'Vem äger hemsidan?',
        a: 'Du. Koden, designfilerna och domänen är dina från dagen vi lämnar över.',
    },
    {
        q: 'Kan ni jobba på en sida vi redan har?',
        a: 'Ja. Vi kan lägga till en funktion, laga det som är trasigt eller fräscha upp en gammal sida utan att börja om.',
    },
];

const NEEDS = [
    ...PACKAGES.map((p) => p.need),
    'Webbapp eller internt verktyg',
    '3D- eller interaktiv produktbyggare',
    'Ändringar på en befintlig sida',
    'Något annat',
];

const inputClass =
    'w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent';
const labelClass = 'block text-xs font-semibold text-white/50 mb-1';

// `need` / `setNeed` live in the page, so a package card's "Välj" button can pre-select it.
function QuoteForm({ need, setNeed }) {
    const [sent, setSent] = useState(false);

    // No backend: the form opens the visitor's email app with everything filled in.
    function handleSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const subject = `Offertförfrågan: ${data.get('need')} (${data.get('business') || data.get('name')})`;
        const body = [
            `Namn: ${data.get('name')}`,
            `E-post: ${data.get('email')}`,
            `Företag: ${data.get('business') || '-'}`,
            `Nuvarande hemsida: ${data.get('website') || '-'}`,
            `Söker: ${data.get('need')}`,
            '',
            data.get('message'),
        ].join('\n');
        window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    }

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="q-name" className={labelClass}>Ditt namn *</label>
                    <input id="q-name" name="name" type="text" required autoComplete="name" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="q-email" className={labelClass}>E-post *</label>
                    <input id="q-email" name="email" type="email" required autoComplete="email" className={inputClass} />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="q-business" className={labelClass}>Företagets namn</label>
                    <input id="q-business" name="business" type="text" autoComplete="organization" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="q-website" className={labelClass}>Nuvarande hemsida, om du har en</label>
                    <input id="q-website" name="website" type="text" placeholder="dittforetag.se" className={inputClass} />
                </div>
            </div>
            <div>
                <label htmlFor="q-need" className={labelClass}>Vad behöver du? *</label>
                <select id="q-need" name="need" required value={need} onChange={(e) => setNeed(e.target.value)} className={inputClass}>
                    {NEEDS.map((need) => (
                        <option key={need} value={need} className="bg-panel-black">{need}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="q-message" className={labelClass}>Berätta lite mer *</label>
                <textarea
                    id="q-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Vad gör ditt företag, och vad ska sidan hjälpa till med?"
                    className={inputClass}
                />
            </div>
            <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-on-accent font-bold py-3 rounded-full transition-all">
                Skicka förfrågan
            </button>
            <p className="text-[11px] text-center text-white/40" aria-live="polite">
                {sent
                    ? `Ditt e-postprogram ska öppnas med meddelandet ifyllt. Hände inget? Skriv till ${STUDIO_EMAIL}.`
                    : 'Öppnar ditt e-postprogram med meddelandet ifyllt.'}
            </p>
        </form>
    );
}

// The home page is told as a scroll story, like the CV page: each section is a chapter
// ([data-chapter]); the one in view is named in the header pill and lit in the side dots.
const CHAPTERS = [
    { id: 'intro', label: 'Intro' },
    { id: 'priser', label: 'Priser' },
    { id: 'work', label: 'Arbete' },
    { id: 'services', label: 'Tjänster' },
    { id: 'process', label: 'Så funkar det' },
    { id: 'contact', label: 'Kontakt' },
    { id: 'faq', label: 'Frågor' },
];

function ChapterHead({ n, kicker, title, children, className = 'mb-12' }) {
    return (
        <div className={`reveal flex flex-wrap items-end justify-between gap-6 ${className}`}>
            <div>
                <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                    <span className="text-ink">{n}</span>
                    <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
                    {kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-ink max-w-xl text-balance">{title}</h2>
            </div>
            {children}
        </div>
    );
}

// Ring bullet, like the nodes in the logo mark: filled when done, glowing when current.
function StepNode({ state }) {
    const look = {
        done: 'bg-accent border-accent',
        current: 'border-accent shadow-[0_0_0_4px_rgba(255,255,255,0.12),0_0_14px_rgba(255,255,255,0.45)]',
        next: 'border-ink/25',
    }[state];
    return <span className={`w-3.5 h-3.5 rounded-full border-2 shrink-0 transition-all duration-500 ${look}`} aria-hidden="true" />;
}

// Sticky visual for the process chapter: a "project status" card that ticks off the steps
// as you scroll past them. `compact` is the one-line version that sticks under the header on phones.
function ProcessStatus({ active, compact = false }) {
    const step = PROCESS[active];
    const fill = (
        <div className="h-1 rounded-full bg-ink/10 overflow-hidden">
            <div
                className="h-full bg-accent origin-left story-layer"
                style={{ transform: `scaleX(${(active + 1) / PROCESS.length})` }}
            />
        </div>
    );

    if (compact) {
        return (
            <div className="sticky top-16 z-10 -mx-6 px-6 py-3 bg-panel-dark/90 backdrop-blur-md border-b border-ink/10 lg:hidden" aria-hidden="true">
                <div className="flex items-center justify-between gap-4 text-xs mb-2">
                    <span key={active} className="font-bold text-ink truncate animate-pill-in">{step.title}</span>
                    <span className="text-muted font-semibold uppercase tracking-[0.18em] shrink-0">
                        Steg {step.n} / {PROCESS.length}
                    </span>
                </div>
                {fill}
            </div>
        );
    }

    return (
        <div className="sticky top-[max(7rem,calc(50vh-14rem))] rounded-2xl border border-ink/10 bg-cream/60 p-8" aria-hidden="true">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-8">
                <span>Projektstatus</span>
                <span>
                    Steg {step.n} / {PROCESS.length}
                </span>
            </div>
            <div className="h-32 mb-6 overflow-hidden">
                <span key={active} className="block text-7xl font-bold text-ink leading-none animate-pill-in">
                    {step.n}
                </span>
                <span key={`t${active}`} className="block mt-3 text-lg font-bold text-ink-soft truncate animate-pill-in">
                    {step.title}
                </span>
            </div>
            {fill}
            <ul className="mt-8 space-y-4">
                {PROCESS.map((s, i) => (
                    <li key={s.n} className={`flex items-center gap-3 text-sm transition-colors duration-500 ${i <= active ? 'text-ink' : 'text-muted'}`}>
                        <StepNode state={i < active ? 'done' : i === active ? 'current' : 'next'} />
                        {s.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function StudioPage() {
    const [openFaq, setOpenFaq] = useState(null);
    const [need, setNeed] = useState(NEEDS[0]);
    useScrollToHash();
    const { chapter, scrolled, progressRef, parallaxRef } = useScrollStory('intro');
    const servicesRef = useRef(null);
    const processRef = useRef(null);
    const activeService = useActiveStep(servicesRef);
    const activeStep = useActiveStep(processRef);
    const byId = Object.fromEntries(WORK.map((p) => [p.id, p]));
    const chapterIndex = Math.max(0, CHAPTERS.findIndex((c) => c.id === chapter));
    const shown = byId[SERVICES[activeService].example];

    // Package card -> quote form with that package already chosen.
    function choosePackage(pkg) {
        setNeed(pkg.need);
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            {/* Scroll progress, filled by useScrollStory. */}
            <div className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none" aria-hidden="true">
                <div ref={progressRef} className="story-progress h-full" />
            </div>

            <StudioHeader chapter={CHAPTERS[chapterIndex].label} chapterNo={`0${chapterIndex}`} scrolled={scrolled} />

            {/* Chapter dots on wide screens, like the CV page. */}
            <nav className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-4" aria-label="Sidans kapitel">
                {CHAPTERS.map((c, i) => (
                    <Link key={c.id} to={`/#${c.id}`} className="group flex items-center gap-3 py-1" aria-label={c.label} aria-current={c.id === chapter ? 'true' : undefined}>
                        <span className="opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft whitespace-nowrap rounded-md bg-cream/90 border border-ink/10 px-2 py-1">
                            0{i} · {c.label}
                        </span>
                        <span
                            className={`w-2.5 h-2.5 rounded-full border-[1.5px] transition-all duration-500 ${
                                c.id === chapter ? 'bg-accent border-accent scale-125 shadow-[0_0_12px_rgba(255,255,255,0.6)]' : 'border-ink/30'
                            }`}
                        />
                    </Link>
                ))}
            </nav>

            {/* 00 HERO */}
            <section id="intro" data-chapter="intro" className="relative overflow-hidden min-h-[calc(100svh-4rem)] flex flex-col">
                <div className="story-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                {/* The logo mark, large and faint, behind the hero text. Drifts and turns slowly on scroll. */}
                <div ref={parallaxRef} className="pointer-events-none absolute -right-32 top-2 md:-right-24 md:-top-10 will-change-transform" aria-hidden="true">
                    <ApexMark className="w-[22rem] h-[22rem] md:w-[34rem] md:h-[34rem] text-ink opacity-[0.05] md:opacity-[0.06]" />
                </div>
                <div className="relative flex-1 flex items-center w-full max-w-6xl mx-auto px-6 py-16 md:py-20">
                    <div>
                        <p className="reveal text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-6">Hemsidor för lokala företag i Skåne</p>
                        <h1
                            className="reveal text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink leading-[1.05] mb-8 max-w-4xl text-balance"
                            style={{ transitionDelay: '80ms' }}
                        >
                            Vi bygger hemsidan som ger dig fler kunder.
                        </h1>
                        <p className="reveal text-ink-soft text-lg sm:text-xl font-light max-w-2xl leading-relaxed mb-10" style={{ transitionDelay: '160ms' }}>
                            Kaféer, salonger, hantverkare och butiker: vi bygger en snabb, snygg sida åt dig
                            till fast pris. Klar på en till två veckor, 14 dagar gratis att prova, och allt
                            vi bygger är ditt.
                        </p>
                        <div className="reveal flex flex-wrap items-center gap-6" style={{ transitionDelay: '240ms' }}>
                            <Link to="/#priser" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                                Se paket och priser
                            </Link>
                            <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                                Se vårt arbete
                            </Link>
                        </div>
                        <ul className="reveal mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft" style={{ transitionDelay: '320ms' }}>
                            {['Från 4 000 kr', '14 dagar gratis', 'Klar på 1–2 veckor', 'Du äger allt'].map((t) => (
                                <li key={t} className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full border-2 border-accent shrink-0" aria-hidden="true" />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <Link to="/#priser" className="relative mx-auto mb-8 flex flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted hover:text-ink transition-colors">
                    Scrolla
                    <span className="relative block w-px h-10 bg-ink/15 overflow-hidden" aria-hidden="true">
                        <span className="story-cue absolute left-0 top-2 block w-px h-3 bg-accent" />
                    </span>
                </Link>
            </section>

            {/* 01 PACKAGES: fixed website prices, the main offer. "Välj" pre-selects the package in the quote form. */}
            <section id="priser" data-chapter="priser" className="bg-panel-dark py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="01" kicker="Paket och priser" title="Fast pris. Inga överraskningar.">
                        <p className="text-sm text-ink-soft max-w-xs">Alla priser exkl. moms. Ingen bindningstid på månadskostnaden.</p>
                    </ChapterHead>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                        {PACKAGES.map((pkg, i) => (
                            <article
                                key={pkg.name}
                                className={`reveal relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                                    pkg.featured ? 'border-accent bg-cream-soft shadow-[0_0_0_1px_var(--color-accent),0_24px_60px_-30px_rgba(255,255,255,0.35)]' : 'border-ink/10 bg-cream/60'
                                }`}
                                style={{ transitionDelay: `${i * 90}ms` }}
                                aria-labelledby={`pkg-${pkg.name}`}
                            >
                                {pkg.featured && (
                                    <span className="absolute -top-3 left-7 rounded-full bg-accent text-on-accent text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1">
                                        Populärast
                                    </span>
                                )}
                                <h3 id={`pkg-${pkg.name}`} className="text-2xl font-bold text-ink">{pkg.name}</h3>
                                <p className="mt-2 text-sm text-ink-soft leading-relaxed min-h-[2.5rem]">{pkg.pitch}</p>
                                <p className="mt-6 text-4xl font-extrabold text-ink tracking-tight">
                                    {pkg.from && <span className="text-lg font-semibold text-ink-soft mr-2">från</span>}
                                    {pkg.price}
                                </p>
                                <p className="mt-1 text-sm text-muted">engångskostnad, sedan {pkg.monthly}</p>
                                <ul className="mt-7 space-y-3 flex-1">
                                    {pkg.features.map((f) => (
                                        <li key={f} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                                            <span className="mt-1.5 w-2.5 h-2.5 rounded-full border-2 border-accent shrink-0" aria-hidden="true" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-ink">{pkg.note}</p>
                                {pkg.example && (
                                    <Link to={`/work#${pkg.example}`} className="mt-2 self-start text-sm font-semibold text-ink border-b border-accent/60 hover:border-accent">
                                        Exempel: {byId[pkg.example].name}
                                    </Link>
                                )}
                                <button
                                    type="button"
                                    onClick={() => choosePackage(pkg)}
                                    className={`mt-6 w-full font-bold py-3 rounded-full transition-all ${
                                        pkg.featured ? 'bg-accent hover:bg-accent-dark text-on-accent' : 'border border-ink/25 text-ink hover:border-accent hover:bg-ink/[0.06]'
                                    }`}
                                >
                                    Välj {pkg.name}
                                </button>
                            </article>
                        ))}
                    </div>

                    <div className="reveal mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 border-t border-ink/15 pt-10">
                        <div className="lg:col-span-4">
                            <h3 className="text-lg font-bold text-ink mb-2">Tillägg</h3>
                            <p className="text-sm text-ink-soft leading-relaxed">
                                Lägg till det du behöver, till vilket paket som helst. Behöver du något
                                större, som en webbapp, får du ett fast pris innan vi börjar.
                            </p>
                        </div>
                        <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
                            {ADDONS.map(([label, price]) => (
                                <div key={label} className="flex items-baseline justify-between gap-4 py-3 border-b border-ink/10 text-sm">
                                    <dt className="text-ink-soft">{label}</dt>
                                    <dd className="font-bold text-ink whitespace-nowrap">{price}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* 02 SELECTED WORK */}
            <section id="work" data-chapter="work" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="02" kicker="Vårt arbete" title="Riktiga, fungerande projekt du kan öppna och testa">
                        <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                            Alla projekt
                        </Link>
                    </ChapterHead>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                        {WORK.map((project, i) => (
                            <Link
                                key={project.id}
                                to={`/work#${project.id}`}
                                className="reveal group block"
                                style={{ transitionDelay: `${(i % 3) * 90}ms` }}
                            >
                                <BrowserFrame
                                    src={workImage(project)}
                                    alt={`${project.name} hemsida`}
                                    url={project.live}
                                    className="border-white/10 transition-transform duration-200 group-hover:-translate-y-1"
                                />
                                <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-accent">
                                    {project.kind} <span className="text-white/30">/</span> <span className="text-white/50">{project.category}</span>
                                </p>
                                <h3 className="mt-1.5 text-xl font-bold text-ink group-hover:text-ink-soft transition-colors">{project.name}</h3>
                                <p className="mt-1 text-white/50 text-sm leading-relaxed">{project.tagline}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 03 SERVICES: the list scrolls, the example project stays put on the right and swaps per service. */}
            <section id="services" data-chapter="services" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="03" kicker="Mer än hemsidor" title="Från en enkel sida till ett helt bokningssystem" className="mb-12 lg:mb-4" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                        <ol ref={servicesRef} className="lg:col-span-5 border-t border-ink/15 lg:border-t-0">
                            {SERVICES.map((s, i) => {
                                const example = byId[s.example];
                                return (
                                    <li key={s.n} data-step={i} className="reveal border-b border-ink/15 lg:border-b-0 py-8 lg:py-0 lg:min-h-[60vh] lg:flex lg:items-center">
                                        <div className={`flex gap-6 items-start transition-opacity duration-500 ${i === activeService ? '' : 'lg:opacity-30'}`}>
                                            <span className="text-3xl sm:text-4xl font-bold text-accent leading-none shrink-0 w-12">{s.n}</span>
                                            <div className="min-w-0">
                                                <h3 className="text-xl lg:text-2xl font-bold text-ink mb-2">{s.title}</h3>
                                                <p className="text-ink-soft leading-relaxed mb-3">{s.body}</p>
                                                <Link to={`/work#${s.example}`} className="text-sm font-semibold text-ink border-b border-accent/60 hover:border-accent">
                                                    Exempel: {example.name}
                                                </Link>
                                                {/* Phones and tablets: the example sits right under its service. */}
                                                <BrowserFrame
                                                    src={workImage(example)}
                                                    alt={`${example.name} hemsida`}
                                                    url={example.live}
                                                    className="mt-6 border-white/10 lg:hidden"
                                                />
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>

                        <div className="hidden lg:block lg:col-span-7">
                            <div className="sticky top-[max(6rem,calc(50vh-15rem))]">
                                <div className="relative">
                                    {SERVICES.map((s, i) => {
                                        const p = byId[s.example];
                                        const on = i === activeService;
                                        return (
                                            <div
                                                key={s.n}
                                                className={`story-layer ${i === 0 ? 'relative' : 'absolute inset-0'} ${on ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.97]'}`}
                                                aria-hidden={!on}
                                            >
                                                <BrowserFrame src={workImage(p)} alt={`${p.name} hemsida`} url={p.live} className="border-white/10" />
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="mt-6 flex items-center justify-between gap-6">
                                    <div key={activeService} className="min-w-0 animate-pill-in">
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-accent truncate">
                                            {shown.kind} <span className="text-white/30">/</span> <span className="text-white/50">{shown.category}</span>
                                        </p>
                                        <p className="mt-1 text-lg font-bold text-ink truncate">{shown.name}</p>
                                    </div>
                                    <div className="flex gap-1.5 shrink-0" aria-hidden="true">
                                        {SERVICES.map((s, i) => (
                                            <span key={s.n} className={`h-1 rounded-full transition-all duration-500 ${i === activeService ? 'w-8 bg-accent' : 'w-3 bg-ink/20'}`} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 04 PROCESS: the steps scroll, a project-status card sticks and ticks them off. */}
            <section id="process" data-chapter="process" className="bg-panel-dark py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="04" kicker="Så funkar det" title="Enkelt från första meddelandet till lansering" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-14">
                        <div className="hidden lg:block lg:col-span-5">
                            <ProcessStatus active={activeStep} />
                        </div>
                        <div className="lg:col-span-7">
                            <ProcessStatus active={activeStep} compact />
                            <ol ref={processRef} className="border-t border-white/15 lg:border-t-0">
                                {PROCESS.map((s, i) => (
                                    <li key={s.n} data-step={i} className="reveal py-10 lg:py-0 lg:min-h-[42vh] lg:flex lg:items-center border-b border-white/15 lg:border-b-0">
                                        <div className={`flex gap-6 items-start transition-opacity duration-500 ${i === activeStep ? '' : 'lg:opacity-30'}`}>
                                            <span className="text-4xl sm:text-5xl font-bold text-accent leading-none shrink-0 w-10">{s.n}</span>
                                            <div>
                                                <h3 className="text-xl lg:text-2xl font-bold text-ink mb-2">{s.title}</h3>
                                                <p className="text-white/50 leading-relaxed max-w-md">{s.body}</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            {/* 05 CONTACT / QUOTE */}
            <section id="contact" data-chapter="contact" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div className="reveal">
                        <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                            <span className="text-ink">05</span>
                            <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
                            Kom igång
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">Berätta om ditt företag</h2>
                        <p className="text-white/50 mb-8 leading-relaxed">
                            Några rader räcker. Vi hör av oss inom ett dygn med frågor och ett fast pris,
                            helt utan förpliktelser.
                        </p>
                        <div className="mb-10">
                            <span className="text-xs text-white/40 block mb-1">Eller mejla oss direkt</span>
                            <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink font-semibold hover:text-accent transition-colors">
                                {STUDIO_EMAIL}
                            </a>
                        </div>
                        <div className="border-l-2 border-accent/60 pl-6">
                            <p className="font-bold text-ink mb-3">Vad händer sen?</p>
                            <ol className="space-y-2 text-sm text-white/50">
                                <li>1. Vi läser ditt meddelande och tittar på din nuvarande sida, om du har en.</li>
                                <li>2. Vi svarar med frågor och ett fast pris.</li>
                                <li>3. Du bestämmer. Inget startar förrän du säger ja.</li>
                            </ol>
                        </div>
                    </div>
                    <div className="reveal rounded-2xl border border-ink/10 bg-cream/40 p-5 sm:p-8" style={{ transitionDelay: '120ms' }}>
                        <QuoteForm need={need} setNeed={setNeed} />
                    </div>
                </div>
            </section>

            {/* 06 FAQ */}
            <section id="faq" data-chapter="faq" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="06" kicker="Bra att veta" title="Vanliga frågor" />
                    <div className="reveal border-t border-ink/15 max-w-3xl">
                        {FAQS.map((faq, index) => (
                            <div key={faq.q} className="border-b border-ink/15">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    aria-expanded={openFaq === index}
                                    className="w-full py-6 flex items-center justify-between text-left"
                                >
                                    <span className="text-lg font-bold text-ink">{faq.q}</span>
                                    <span className="text-accent text-xl font-bold shrink-0 ml-4">{openFaq === index ? '\u2212' : '+'}</span>
                                </button>
                                {openFaq === index && <p className="text-ink-soft leading-relaxed pb-6 max-w-2xl">{faq.a}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <StudioFooter />
        </div>
    );
}
