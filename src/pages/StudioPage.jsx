import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ApexMark, StudioHeader, StudioFooter } from '../components/StudioChrome.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';
import { useActiveStep, useScrollStory } from '../components/useScrollStory.js';
import { WORK, STUDIO_EMAIL, workImage } from '../data/work.js';
import { BeforeAfter, RecDot } from '../components/ContentBlocks.jsx';
import { CurlyArrow, Sparkle, Squiggle, Underline } from '../components/Doodles.jsx';
import { CURRENCIES, formatPrice } from '../data/pricing.js';
import { useCurrency } from '../components/useCurrency.js';

const SERVICES = [
    {
        n: '01',
        title: 'Websites for local businesses',
        body: 'Shops, bakeries, salons and restaurants. A fast site that shows what you sell, where you are and when you are open, and makes it easy to call or order.',
        example: 'munamii-cakery',
    },
    {
        n: '02',
        title: 'Booking and ordering systems',
        body: 'Customers book a time or order online, and you get fewer calls. We handle the hard parts: real available times, no double bookings and payment through providers you already use.',
        example: 'dot-and-dapper',
    },
    {
        n: '03',
        title: 'Web apps and internal tools',
        body: 'Intranets, dashboards and secure apps for your team. Built so the people who use them every day can update the content themselves.',
        example: 'northwind-intranet',
    },
    {
        n: '04',
        title: '3D and interactive product builders',
        body: 'Let customers put together their own product and see it live before they buy, whether it is a bouquet, a cake or a piece of furniture.',
        example: 'bouquet-studio',
    },
    {
        n: '05',
        title: '3D and immersive websites',
        body: 'For property, hotels and venues: let visitors walk through the place, see it in daylight, at sunset and at night, and scroll through the building like in a film.',
        example: 'halo-residences',
    },
];

// Zero-upfront, monthly-first pricing: no setup fee, cancel anytime. The amounts live in
// data/pricing.js (one fixed price list per currency); `key` picks the row there.
// `need` is the matching option in the quote form, so "Choose" pre-selects it.
// `stripe` sets the card's --stripe colour variable (see .price-stripe in index.css).
const PACKAGES = [
    {
        name: 'Spark',
        key: 'spark',
        period: '/mo',
        stripe: 'var(--color-mustard)',
        pitch: 'One page, live in about 3 days. The fastest way to stop being invisible on Google.',
        features: [
            'One page with everything that matters: services or menu, reviews, opening hours, map and contact',
            'Built for mobile first',
            'Hosting, SSL and domain included',
            'Small text and image changes included (30 min/month)',
        ],
        note: '14 days free, cancel anytime, no contract',
        need: 'Spark plan',
    },
    {
        name: 'Flame',
        key: 'flame',
        period: '/mo',
        stripe: 'var(--color-accent)',
        pitch: 'A full multi-page site with booking and contact forms built in, so leads land in your inbox.',
        features: [
            'Up to 5 pages',
            'Booking and contact forms, connected to your tools (Bokadirekt, Fresha, Wolt and others)',
            'We tidy up your Google Business Profile',
            'Local SEO: the right titles, descriptions and keywords',
            'Changes included (1 h/month)',
        ],
        note: '14 days free, cancel anytime, no contract',
        need: 'Flame plan',
        featured: true,
    },
    {
        name: 'Apex',
        key: 'apex',
        period: '/mo',
        stripe: 'var(--color-forest)',
        pitch: 'A real booking or ordering system, with priority support when you need changes fast.',
        features: [
            'Your own booking or ordering system with real available times',
            'No double bookings, ever',
            'Email confirmation to the customer, and a simple admin view for your staff',
            'Priority support and custom features as your business grows',
            'Changes included (2 h/month)',
        ],
        note: '14 days free, cancel anytime, no contract',
        need: 'Apex plan',
        example: 'dot-and-dapper',
    },
];

// [label, price key in data/pricing.js, suffix]
const ADDONS = [
    ['Extra page', 'page', ''],
    ['Google Business Profile from scratch', 'gbp', ''],
    ['Simple logo', 'logo', ''],
    ['Editing your own photos', 'photos', ''],
    ['Moving an existing website', 'move', ''],
    ['Work beyond what is included', 'hour', '/h'],
];

const PROCESS = [
    { n: '1', title: 'Tell us what you need', body: 'Choose a plan or describe what you want in a few lines. We reply within a day with questions and which plan fits.' },
    { n: '2', title: 'We design and build', body: 'You get a test link early and watch the site take shape. Every plan has 14 days free: if it is not right, cancel and you owe nothing.' },
    { n: '3', title: 'Launch', body: 'We put the site live on your own domain. No setup fee, ever: the monthly plan starts once you are happy.' },
    { n: '4', title: 'Changes when you need them', body: 'New products, new prices, a new page: let us know and we will sort it. Smaller changes are included every month.' },
];

const FAQS = [
    {
        q: 'How much does a website cost?',
        // {spark} {flame} {apex} are filled in with the visitor's currency when the FAQ renders.
        a: 'No setup fee. Spark is {spark}/month, Flame {flame}/month and Apex {apex}/month, and you can cancel anytime. Prefer to own the site outright instead of paying monthly forever? Pay it off over 10–12 months and it is yours, no more monthly fee. If you need something else, like a web app, you get a fixed price before we start.',
    },
    {
        q: 'How do the 14 free days work?',
        a: 'Every plan comes with 14 days free, cancel anytime, no contract. We build your site on a test link and you get one round of changes. If it is not right, cancel before day 14 and it costs you nothing. If you are happy, the plan simply continues.',
    },
    {
        q: 'What is included in the monthly fee?',
        a: 'Hosting, SSL certificate, domain and small text and image changes every month, on top of whatever your plan includes. No lock-in, no contract: cancel anytime with a month\'s notice.',
    },
    {
        q: 'Can I own the website instead of paying every month?',
        a: 'Yes. If you would rather pay it off than rent it, we offer a buyout path: spread the build cost over 10–12 months and once it is paid off, the site is yours outright and the monthly fee stops. Ask us about this when you request a quote.',
    },
    {
        q: 'How long does it take?',
        a: 'Spark is often live in about 3 days. Bigger systems are split into milestones you can see and test along the way.',
    },
    {
        q: 'Who owns the website?',
        a: 'While you are on a monthly plan, we keep it running and updated for you. If you choose the buyout path and pay it off, the code, the design files and the domain become yours from that day.',
    },
    {
        q: 'Can you work on a site we already have?',
        a: 'Yes. We can add a feature, fix what is broken or freshen up an old site without starting over.',
    },
];

const NEEDS = [
    ...PACKAGES.map((p) => p.need),
    'Web app or internal tool',
    '3D or interactive product builder',
    'Changes to an existing site',
    'Something else',
];

const inputClass =
    'w-full bg-white border border-ink/15 rounded-lg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-accent';
const labelClass = 'block text-xs font-semibold text-ink-soft mb-1';

// `need` / `setNeed` live in the page, so a package card's "Choose" button can pre-select it.
function QuoteForm({ need, setNeed, currency }) {
    const [sent, setSent] = useState(false);

    // No backend: the form opens the visitor's email app with everything filled in.
    function handleSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const subject = `Quote request: ${data.get('need')} (${data.get('business') || data.get('name')})`;
        const body = [
            `Name: ${data.get('name')}`,
            `Email: ${data.get('email')}`,
            `Business: ${data.get('business') || '-'}`,
            `Current website: ${data.get('website') || '-'}`,
            `Looking for: ${data.get('need')}`,
            `Prices shown in: ${currency}`,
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
                    <label htmlFor="q-name" className={labelClass}>Your name *</label>
                    <input id="q-name" name="name" type="text" required autoComplete="name" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="q-email" className={labelClass}>Email *</label>
                    <input id="q-email" name="email" type="email" required autoComplete="email" className={inputClass} />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="q-business" className={labelClass}>Business name</label>
                    <input id="q-business" name="business" type="text" autoComplete="organization" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="q-website" className={labelClass}>Current website, if you have one</label>
                    <input id="q-website" name="website" type="text" placeholder="yourbusiness.se" className={inputClass} />
                </div>
            </div>
            <div>
                <label htmlFor="q-need" className={labelClass}>What do you need? *</label>
                <select id="q-need" name="need" required value={need} onChange={(e) => setNeed(e.target.value)} className={inputClass}>
                    {NEEDS.map((need) => (
                        <option key={need} value={need} className="bg-white">{need}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="q-message" className={labelClass}>Tell us a bit more *</label>
                <textarea
                    id="q-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="What does your business do, and what should the site help with?"
                    className={inputClass}
                />
            </div>
            <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-on-accent font-bold py-3 rounded-full transition-all">
                Send request
            </button>
            <p className="text-[11px] text-center text-muted" aria-live="polite">
                {sent
                    ? `Your email app should open with the message filled in. Nothing happened? Write to ${STUDIO_EMAIL}.`
                    : 'Opens your email app with the message filled in.'}
            </p>
        </form>
    );
}

// The home page is told as a scroll story, like the CV page: each section is a chapter
// ([data-chapter]); the one in view is named in the header pill and lit in the side dots.
const CHAPTERS = [
    { id: 'intro', label: 'Intro' },
    { id: 'priser', label: 'Pricing' },
    { id: 'services', label: 'Services' },
    { id: 'video', label: 'Video' },
    { id: 'process', label: 'How it works' },
    { id: 'contact', label: 'Contact' },
    { id: 'faq', label: 'FAQ' },
];

function ChapterHead({ n, kicker, title, children, className = 'mb-12' }) {
    return (
        <div className={`reveal flex flex-wrap items-end justify-between gap-6 ${className}`}>
            <div>
                <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                    <span className="text-accent font-serif text-base not-italic">{n}</span>
                    <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
                    {kicker}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink max-w-xl text-balance">{title}</h2>
            </div>
            {children}
        </div>
    );
}

// Ring bullet, like the nodes in the logo mark: filled when done, glowing when current.
function StepNode({ state }) {
    const look = {
        done: 'bg-accent border-accent',
        current: 'border-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_18%,transparent),0_0_14px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]',
        next: 'border-ink/25',
    }[state];
    return <span className={`w-3.5 h-3.5 rounded-full border-2 shrink-0 transition-all duration-500 ${look}`} aria-hidden="true" />;
}

// Sticky visual for the process chapter: a "project status" card that ticks off the steps
// as you scroll past them. `compact` is the one-line version that sticks under the header on phones.
function ProcessStatus({ active, compact = false }) {
    const step = PROCESS[active];
    const fill = (
        <div className="h-1 rounded-full bg-ink/15 overflow-hidden">
            <div
                className="h-full bg-accent origin-left story-layer"
                style={{ transform: `scaleX(${(active + 1) / PROCESS.length})` }}
            />
        </div>
    );

    if (compact) {
        return (
            <div className="sticky top-16 z-10 -mx-6 px-6 py-3 bg-cream-soft/95 backdrop-blur-md border-b border-ink/10 lg:hidden" aria-hidden="true">
                <div className="flex items-center justify-between gap-4 text-xs mb-2">
                    <span key={active} className="font-bold text-ink truncate animate-pill-in">{step.title}</span>
                    <span className="text-muted font-semibold uppercase tracking-[0.18em] shrink-0">
                        Step {step.n} / {PROCESS.length}
                    </span>
                </div>
                {fill}
            </div>
        );
    }

    return (
        <div className="sticky top-[max(7rem,calc(50vh-14rem))] rounded-2xl border border-ink/10 bg-cream-soft p-8" aria-hidden="true">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-8">
                <span>Project status</span>
                <span>
                    Step {step.n} / {PROCESS.length}
                </span>
            </div>
            <div className="h-32 mb-6 overflow-hidden">
                <span key={active} className="font-serif block text-7xl font-semibold text-ink leading-none animate-pill-in">
                    {step.n}
                </span>
                <span key={`t${active}`} className="block mt-3 text-lg font-bold text-ink/90 truncate animate-pill-in">
                    {step.title}
                </span>
            </div>
            {fill}
            <ul className="mt-8 space-y-4">
                {PROCESS.map((s, i) => (
                    <li key={s.n} className={`flex items-center gap-3 text-sm transition-colors duration-500 ${i <= active ? 'text-ink' : 'text-muted/60'}`}>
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
    const [currency, setCurrency] = useCurrency();
    const price = (key, suffix) => formatPrice(currency, key, suffix);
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
            <nav className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-4" aria-label="Page chapters">
                {CHAPTERS.map((c, i) => (
                    <Link key={c.id} to={`/#${c.id}`} className="group flex items-center gap-3 py-1" aria-label={c.label} aria-current={c.id === chapter ? 'true' : undefined}>
                        <span className="opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft whitespace-nowrap rounded-md bg-cream/90 border border-ink/10 px-2 py-1">
                            0{i} · {c.label}
                        </span>
                        <span
                            className={`w-2.5 h-2.5 rounded-full border-[1.5px] transition-all duration-500 ${
                                c.id === chapter ? 'bg-accent border-accent scale-125 shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_60%,transparent)]' : 'border-ink/30'
                            }`}
                        />
                    </Link>
                ))}
            </nav>

            {/* 00 HERO: warm paper, dot field, big serif headline with a hand-drawn underline
                and a tilted polaroid of real client work pinned top-right, asymmetric rather
                than dead-centred. */}
            <section id="intro" data-chapter="intro" className="relative overflow-hidden min-h-[calc(100svh-4rem)] flex flex-col">
                <div className="story-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                {/* The logo mark, large and faint, behind the hero text. Drifts and turns slowly on scroll. */}
                <div ref={parallaxRef} className="pointer-events-none absolute -right-32 top-2 md:-right-24 md:-top-10 will-change-transform" aria-hidden="true">
                    <ApexMark className="w-[22rem] h-[22rem] md:w-[34rem] md:h-[34rem] text-accent opacity-[0.07] md:opacity-[0.08]" />
                </div>
                <div className="relative flex-1 flex items-center w-full max-w-6xl mx-auto px-6 py-16 md:py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
                        <div className="lg:col-span-7">
                            <p className="reveal inline-flex items-center gap-2 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-6">
                                <Sparkle className="w-4 h-4 text-mustard" />
                                Websites for local businesses in Skåne
                            </p>
                            <h1
                                className="reveal font-serif text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-ink leading-[1.05] mb-3 max-w-2xl text-balance"
                                style={{ transitionDelay: '80ms' }}
                            >
                                We build the website that brings you{' '}
                                <span className="relative inline-block whitespace-nowrap">
                                    more customers
                                    <Underline className="absolute left-0 -bottom-2 w-full h-3 text-accent" />
                                </span>
                                .
                            </h1>
                            <p className="reveal text-ink-soft text-lg sm:text-xl font-normal max-w-xl leading-relaxed mb-10 mt-8" style={{ transitionDelay: '160ms' }}>
                                Cafés, salons, tradespeople and shops: we build you a fast, good-looking site
                                for one monthly price, no setup fee. Ready in a few days, 14 days free to try,
                                cancel anytime.
                            </p>
                            <div className="reveal flex flex-wrap items-center gap-6" style={{ transitionDelay: '240ms' }}>
                                <Link to="/#priser" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all shadow-[0_10px_30px_-10px_color-mix(in_srgb,var(--color-accent)_70%,transparent)]">
                                    See plans and prices
                                </Link>
                                <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-forest pb-0.5">
                                    See our work
                                </Link>
                            </div>
                            <ul className="reveal mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft" style={{ transitionDelay: '320ms' }}>
                                {[`From ${price('spark', '/mo')}`, '14 days free, cancel anytime', 'Live in a few days', 'Own it later if you want'].map((t) => (
                                    <li key={t} className="flex items-center gap-2.5">
                                        <span className="w-2.5 h-2.5 rounded-full border-2 border-forest shrink-0" aria-hidden="true" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="reveal hidden lg:flex lg:col-span-5 justify-center" style={{ transitionDelay: '260ms' }}>
                            <BrowserFrame
                                polaroid
                                rotate={-4}
                                src={workImage(byId['dot-and-dapper'])}
                                alt="Dot & Dapper booking site"
                                caption="Dot &amp; Dapper — booking, no double bookings"
                                className="w-[22rem] xl:w-[25rem]"
                            />
                        </div>
                    </div>
                </div>
                <Link to="/#priser" className="relative mx-auto mb-8 flex flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted hover:text-ink transition-colors">
                    Scroll
                    <span className="relative block w-px h-10 bg-ink/15 overflow-hidden" aria-hidden="true">
                        <span className="story-cue absolute left-0 top-2 block w-px h-3 bg-accent" />
                    </span>
                </Link>
            </section>

            {/* 01 PRICING: zero-upfront monthly plans, chunky colour stripe per tier, plus a
                clearly-secondary buyout option underneath. */}
            <section id="priser" data-chapter="priser" className="bg-cream-soft py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="01" kicker="Plans and prices" title="No setup fee. Cancel anytime.">
                        <div className="max-w-xs">
                            <p className="text-sm text-ink-soft">Pay monthly, nothing upfront. 14 days free on every plan, no contract.</p>
                            {/* Currency: guessed from the visitor's time zone, their pick is remembered (useCurrency). */}
                            <label className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-ink-soft">
                                Prices in
                                <select
                                    value={currency}
                                    onChange={(e) => setCurrency(e.target.value)}
                                    className="bg-white border border-ink/15 rounded-full pl-3 pr-2 py-1 text-xs font-bold text-ink focus:outline-none focus:border-accent cursor-pointer"
                                    aria-label="Currency"
                                >
                                    {Object.entries(CURRENCIES).map(([code, c]) => (
                                        <option key={code} value={code}>{c.label}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                    </ChapterHead>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
                        {PACKAGES.map((pkg, i) => (
                            <article
                                key={pkg.name}
                                className={`reveal relative flex flex-col rounded-2xl border bg-cream overflow-hidden ${
                                    pkg.featured
                                        ? 'border-accent shadow-[0_0_0_1px_var(--color-accent),0_30px_70px_-35px_color-mix(in_srgb,var(--color-accent)_55%,transparent)] lg:-translate-y-3'
                                        : 'border-ink/10 shadow-[0_18px_45px_-30px_rgba(43,35,24,0.3)]'
                                }`}
                                style={{ transitionDelay: `${i * 90}ms` }}
                                aria-labelledby={`pkg-${pkg.name}`}
                            >
                                <div className="price-stripe h-3 w-full" style={{ '--stripe': pkg.stripe }} aria-hidden="true" />
                                <div className="flex flex-col flex-1 p-7 sm:p-8">
                                    {pkg.featured && (
                                        <span className="absolute top-6 right-6 inline-flex items-center gap-1.5 rounded-full bg-accent text-on-accent text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1">
                                            <Sparkle className="w-3 h-3 text-on-accent" />
                                            Most popular
                                        </span>
                                    )}
                                    <h3 id={`pkg-${pkg.name}`} className="font-serif text-2xl font-semibold text-ink">{pkg.name}</h3>
                                    <p className="mt-2 text-sm text-ink-soft leading-relaxed min-h-[3rem]">{pkg.pitch}</p>
                                    <p className="mt-6 flex items-baseline gap-1 font-serif text-5xl font-semibold text-ink tracking-tight">
                                        {price(pkg.key)}
                                        <span className="text-base font-sans font-semibold text-ink-soft">{pkg.period}</span>
                                    </p>
                                    <p className="mt-1 text-sm text-muted">no setup fee</p>
                                    <ul className="mt-7 space-y-3 flex-1">
                                        {pkg.features.map((f) => (
                                            <li key={f} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                                                <span className="mt-1.5 w-2.5 h-2.5 rounded-full shrink-0" style={{ background: pkg.stripe }} aria-hidden="true" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-ink">{pkg.note}</p>
                                    {pkg.example && (
                                        <Link to={`/work#${pkg.example}`} className="mt-2 self-start text-sm font-semibold text-ink border-b border-accent/60 hover:border-accent">
                                            Example: {byId[pkg.example].name}
                                        </Link>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => choosePackage(pkg)}
                                        className={`mt-6 w-full font-bold py-3 rounded-full transition-all ${
                                            pkg.featured ? 'bg-accent hover:bg-accent-dark text-on-accent' : 'border border-ink/25 text-ink hover:border-accent hover:bg-ink/[0.06]'
                                        }`}
                                    >
                                        Choose {pkg.name}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Secondary, clearly-not-the-headline buyout path. */}
                    <div className="reveal mt-8 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-dashed border-forest/40 bg-forest/[0.05] px-7 py-6">
                        <CurlyArrow className="hidden sm:block w-12 h-12 text-forest shrink-0 -rotate-12" />
                        <div>
                            <p className="font-serif text-lg font-semibold text-ink">Prefer to own it outright?</p>
                            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
                                Pay it off over 10–12 months and it is yours, no more monthly fee. A buy-to-own
                                path for businesses that would rather pay once than rent forever &mdash; ask us about it
                                when you request a quote.
                            </p>
                        </div>
                    </div>

                    <div className="reveal mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 border-t border-ink/15 pt-10">
                        <div className="lg:col-span-4">
                            <h3 className="font-serif text-lg font-semibold text-ink mb-2">Add-ons</h3>
                            <p className="text-sm text-ink-soft leading-relaxed">
                                Add what you need, to any plan. If you need something
                                bigger, like a web app, you get a fixed price before we start.
                            </p>
                        </div>
                        <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
                            {ADDONS.map(([label, key, suffix]) => (
                                <div key={label} className="flex items-baseline justify-between gap-4 py-3 border-b border-ink/10 text-sm">
                                    <dt className="text-ink-soft">{label}</dt>
                                    <dd className="font-bold text-ink whitespace-nowrap">{price(key, suffix)}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* 02 SERVICES: the list scrolls, the example project stays put on the right and swaps per service. */}
            <section id="services" data-chapter="services" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="02" kicker="More than websites" title="From a simple page to a full booking system" className="mb-12 lg:mb-4" />
                    <Squiggle className="reveal -mt-8 mb-10 w-24 h-5 text-forest hidden lg:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                        <ol ref={servicesRef} className="lg:col-span-5 border-t border-ink/15 lg:border-t-0">
                            {SERVICES.map((s, i) => {
                                const example = byId[s.example];
                                return (
                                    <li key={s.n} data-step={i} className="reveal border-b border-ink/15 lg:border-b-0 py-8 lg:py-0 lg:min-h-[60vh] lg:flex lg:items-center">
                                        <div className={`flex gap-6 items-start transition-opacity duration-500 ${i === activeService ? '' : 'lg:opacity-30'}`}>
                                            <span className="font-serif text-3xl sm:text-4xl font-semibold text-accent leading-none shrink-0 w-12">{s.n}</span>
                                            <div className="min-w-0">
                                                <h3 className="font-serif text-xl lg:text-2xl font-semibold text-ink mb-2">{s.title}</h3>
                                                <p className="text-ink-soft leading-relaxed mb-3">{s.body}</p>
                                                <Link to={`/work#${s.example}`} className="text-sm font-semibold text-ink border-b border-accent/60 hover:border-accent">
                                                    Example: {example.name}
                                                </Link>
                                                {/* Phones and tablets: the example sits right under its service. */}
                                                <BrowserFrame
                                                    src={workImage(example)}
                                                    alt={`${example.name} website`}
                                                    url={example.live}
                                                    className="mt-6 lg:hidden"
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
                                                <BrowserFrame src={workImage(p)} alt={`${p.name} website`} url={p.live} />
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="mt-6 flex items-center justify-between gap-6">
                                    <div key={activeService} className="min-w-0 animate-pill-in">
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-accent truncate">
                                            {shown.kind} <span className="text-ink/30">/</span> <span className="text-muted">{shown.category}</span>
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

            {/* 03 VIDEO: teaser for ApexDesk Content (/content). Same before/after player as that page, smaller. */}
            <section id="video" data-chapter="video" className="bg-cream-soft py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                    <div className="lg:col-span-5">
                        <p className="reveal flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                            <span className="text-mustard font-serif text-base not-italic">03</span>
                            <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
                            New: video
                        </p>
                        <h2 className="reveal font-serif text-3xl sm:text-4xl font-semibold text-ink mb-6 max-w-xl text-balance">We make the videos too</h2>
                        <p className="reveal text-ink-soft leading-relaxed mb-6">
                            Short videos for Reels, TikTok and Shorts: animated ads made from scratch, or
                            your own footage edited into ready-to-post clips, with subtitles and sound.
                        </p>
                        <p className="reveal flex items-center gap-3 text-sm text-ink mb-8">
                            <RecDot />
                            Same clip, two versions. Press play and compare.
                        </p>
                        <div className="reveal flex flex-wrap items-center gap-6">
                            <Link to="/content" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                                See our videos
                            </Link>
                            <Link to="/content#contact" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                                Get a free sample video
                            </Link>
                        </div>
                    </div>
                    <div className="reveal lg:col-span-7" style={{ transitionDelay: '120ms' }}>
                        <BeforeAfter compact />
                    </div>
                </div>
            </section>

            {/* 04 PROCESS: the steps scroll, a project-status card sticks and ticks them off. */}
            <section id="process" data-chapter="process" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <p className="reveal flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                        <span className="text-mustard font-serif text-base not-italic">04</span>
                        <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
                        How it works
                    </p>
                    <h2 className="reveal font-serif text-3xl sm:text-4xl font-semibold text-ink mb-12 max-w-xl text-balance">Simple from the first message to launch</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-14">
                        <div className="hidden lg:block lg:col-span-5">
                            <ProcessStatus active={activeStep} />
                        </div>
                        <div className="lg:col-span-7">
                            <ProcessStatus active={activeStep} compact />
                            <ol ref={processRef} className="border-t border-ink/15 lg:border-t-0">
                                {PROCESS.map((s, i) => (
                                    <li key={s.n} data-step={i} className="reveal py-10 lg:py-0 lg:min-h-[42vh] lg:flex lg:items-center border-b border-ink/15 lg:border-b-0">
                                        <div className={`flex gap-6 items-start transition-opacity duration-500 ${i === activeStep ? '' : 'lg:opacity-30'}`}>
                                            <span className="font-serif text-4xl sm:text-5xl font-semibold text-accent leading-none shrink-0 w-10">{s.n}</span>
                                            <div>
                                                <h3 className="font-serif text-xl lg:text-2xl font-semibold text-ink mb-2">{s.title}</h3>
                                                <p className="text-ink-soft leading-relaxed max-w-md">{s.body}</p>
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
            <section id="contact" data-chapter="contact" className="bg-cream-soft py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div className="reveal">
                        <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                            <span className="text-mustard font-serif text-base not-italic">05</span>
                            <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
                            Get started
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mb-4">Tell us about your business</h2>
                        <p className="text-ink-soft mb-8 leading-relaxed">
                            A few lines is enough. We get back to you within a day with questions and which plan fits,
                            with no obligation.
                        </p>
                        <div className="mb-10">
                            <span className="text-xs text-muted block mb-1">Or email us directly</span>
                            <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink font-semibold hover:text-accent transition-colors">
                                {STUDIO_EMAIL}
                            </a>
                        </div>
                        <div className="border-l-2 border-accent/60 pl-6">
                            <p className="font-bold text-ink mb-3">What happens next?</p>
                            <ol className="space-y-2 text-sm text-ink-soft">
                                <li>1. We read your message and look at your current site, if you have one.</li>
                                <li>2. We reply with questions and which plan fits.</li>
                                <li>3. You decide. Nothing starts until you say yes.</li>
                            </ol>
                        </div>
                    </div>
                    <div className="reveal rounded-2xl border border-ink/10 bg-ink/[0.03] p-5 sm:p-8" style={{ transitionDelay: '120ms' }}>
                        <QuoteForm need={need} setNeed={setNeed} currency={currency} />
                    </div>
                </div>
            </section>

            {/* 06 FAQ */}
            <section id="faq" data-chapter="faq" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="06" kicker="Good to know" title="Frequently asked questions" />
                    <div className="reveal border-t border-ink/15 max-w-3xl">
                        {FAQS.map((faq, index) => (
                            <div key={faq.q} className="border-b border-ink/15">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    aria-expanded={openFaq === index}
                                    className="w-full py-6 flex items-center justify-between text-left"
                                >
                                    <span className="font-serif text-lg font-semibold text-ink">{faq.q}</span>
                                    <span className="text-accent text-xl font-bold shrink-0 ml-4">{openFaq === index ? '\u2212' : '+'}</span>
                                </button>
                                {openFaq === index && <p className="text-ink-soft leading-relaxed pb-6 max-w-2xl">{faq.a.replace(/\{(spark|flame|apex)\}/g, (_, k) => price(k))}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <StudioFooter />
        </div>
    );
}
