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
        title: 'Websites for local businesses',
        body: 'Shops, bakeries, salons and restaurants. A fast site that shows what you sell, where you are and when you are open, and makes it easy to call or order.',
        example: 'munamii-cakery',
    },
    {
        n: '02',
        title: 'Booking and ordering systems',
        body: 'Customers book a time or order online, you get fewer phone calls. We handle the hard parts: real availability, no double bookings, payments through providers you already use.',
        example: 'dot-and-dapper',
    },
    {
        n: '03',
        title: 'Web apps and internal tools',
        body: 'Intranets, dashboards and secure apps for your team. Built so the people who use it every day can update content themselves.',
        example: 'northwind-intranet',
    },
    {
        n: '04',
        title: '3D and interactive product builders',
        body: 'Let customers put together their own product and see it live before they buy, whether it is a bouquet, a cake or a piece of furniture.',
        example: 'bouquet-studio',
    },
];

const PROCESS = [
    { n: '1', title: 'Tell us what you need', body: 'Send a few lines about your business and the problem. We reply with questions and a clear price before any work starts.' },
    { n: '2', title: 'We design and build', body: 'You get a live preview link early and see progress as we go, so there are no surprises at the end.' },
    { n: '3', title: 'Launch and hand-over', body: 'We put it online on your domain. The code, the design and the accounts are yours.' },
    { n: '4', title: 'Changes when you need them', body: 'New products, new prices, a new page: ask and we make the change.' },
];

const FAQS = [
    {
        q: 'What does a project cost?',
        a: 'Every project gets its own price up front, based on what it needs to do. A one-page site for a local shop costs far less than a booking system. Tell us what you have in mind and we will send a quote.',
    },
    {
        q: 'How long does it take?',
        a: 'A simple business site is often ready in one to two weeks. Bigger systems are split into milestones you can see and test along the way.',
    },
    {
        q: 'Who owns the website?',
        a: 'You do. The code, the design files and the domain belong to you from the day we hand it over.',
    },
    {
        q: 'Can you work on a site we already have?',
        a: 'Yes. We can add a feature, fix what is broken or bring an old site up to date, without starting over.',
    },
];

const NEEDS = ['A new website', 'Booking or ordering', 'A web app or internal tool', 'A 3D or interactive product builder', 'Changes to an existing site', 'Something else'];

const inputClass =
    'w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent';
const labelClass = 'block text-xs font-semibold text-white/50 mb-1';

function QuoteForm() {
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
                    <label htmlFor="q-website" className={labelClass}>Current website, if any</label>
                    <input id="q-website" name="website" type="text" placeholder="yourbusiness.com" className={inputClass} />
                </div>
            </div>
            <div>
                <label htmlFor="q-need" className={labelClass}>What do you need? *</label>
                <select id="q-need" name="need" required defaultValue={NEEDS[0]} className={inputClass}>
                    {NEEDS.map((need) => (
                        <option key={need} value={need} className="bg-panel-black">{need}</option>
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
                Send quote request
            </button>
            <p className="text-[11px] text-center text-white/40" aria-live="polite">
                {sent
                    ? `Your email app should open with the message ready. If it didn't, write to ${STUDIO_EMAIL}.`
                    : 'Opens your email app with the message filled in.'}
            </p>
        </form>
    );
}

// The home page is told as a scroll story, like the CV page: each section is a chapter
// ([data-chapter]); the one in view is named in the header pill and lit in the side dots.
const CHAPTERS = [
    { id: 'intro', label: 'Intro' },
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
    { id: 'faq', label: 'Questions' },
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
                        Step {step.n} / {PROCESS.length}
                    </span>
                </div>
                {fill}
            </div>
        );
    }

    return (
        <div className="sticky top-[max(7rem,calc(50vh-14rem))] rounded-2xl border border-ink/10 bg-cream/60 p-8" aria-hidden="true">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-8">
                <span>Project status</span>
                <span>
                    Step {step.n} / {PROCESS.length}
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
    useScrollToHash();
    const { chapter, scrolled, progressRef, parallaxRef } = useScrollStory('intro');
    const servicesRef = useRef(null);
    const processRef = useRef(null);
    const activeService = useActiveStep(servicesRef);
    const activeStep = useActiveStep(processRef);
    const byId = Object.fromEntries(WORK.map((p) => [p.id, p]));
    const chapterIndex = Math.max(0, CHAPTERS.findIndex((c) => c.id === chapter));
    const shown = byId[SERVICES[activeService].example];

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
                        <p className="reveal text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-6">Next generation workflows</p>
                        <h1
                            className="reveal text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink leading-[1.05] mb-8 max-w-4xl text-balance"
                            style={{ transitionDelay: '80ms' }}
                        >
                            We build websites and apps that bring in business.
                        </h1>
                        <p className="reveal text-ink-soft text-lg sm:text-xl font-light max-w-2xl leading-relaxed mb-10" style={{ transitionDelay: '160ms' }}>
                            ApexDesk designs and builds sites, booking systems, online ordering and custom
                            tools for businesses. A clear price before we start, steady progress you can
                            see, and you own everything we make.
                        </p>
                        <div className="reveal flex flex-wrap items-center gap-6" style={{ transitionDelay: '240ms' }}>
                            <Link to="/#contact" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                                Get a quote
                            </Link>
                            <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                                See our work
                            </Link>
                        </div>
                    </div>
                </div>
                <Link to="/#work" className="relative mx-auto mb-8 flex flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted hover:text-ink transition-colors">
                    Scroll
                    <span className="relative block w-px h-10 bg-ink/15 overflow-hidden" aria-hidden="true">
                        <span className="story-cue absolute left-0 top-2 block w-px h-3 bg-accent" />
                    </span>
                </Link>
            </section>

            {/* 01 SELECTED WORK */}
            <section id="work" data-chapter="work" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="01" kicker="Our work" title="Real, working projects you can open and try">
                        <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                            All case studies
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
                                    alt={`${project.name} website`}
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

            {/* 02 SERVICES: the list scrolls, the example project stays put on the right and swaps per service. */}
            <section id="services" data-chapter="services" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="02" kicker="What we do" title="From a one-page site to a full booking system" className="mb-12 lg:mb-4" />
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
                                                    Example: {example.name}
                                                </Link>
                                                {/* Phones and tablets: the example sits right under its service. */}
                                                <BrowserFrame
                                                    src={workImage(example)}
                                                    alt={`${example.name} website`}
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
                                                <BrowserFrame src={workImage(p)} alt={`${p.name} website`} url={p.live} className="border-white/10" />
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

            {/* 03 PROCESS: the steps scroll, a project-status card sticks and ticks them off. */}
            <section id="process" data-chapter="process" className="bg-panel-dark py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="03" kicker="How we work" title="Simple from first message to launch" />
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

            {/* 04 CONTACT / QUOTE */}
            <section id="contact" data-chapter="contact" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div className="reveal">
                        <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                            <span className="text-ink">04</span>
                            <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
                            Get a quote
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">Tell us about your project</h2>
                        <p className="text-white/50 mb-8 leading-relaxed">
                            A few lines is enough. We will come back with questions and a price, with
                            no obligation to go ahead.
                        </p>
                        <div className="mb-10">
                            <span className="text-xs text-white/40 block mb-1">Or email us directly</span>
                            <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink font-semibold hover:text-accent transition-colors">
                                {STUDIO_EMAIL}
                            </a>
                        </div>
                        <div className="border-l-2 border-accent/60 pl-6">
                            <p className="font-bold text-ink mb-3">What happens next?</p>
                            <ol className="space-y-2 text-sm text-white/50">
                                <li>1. We read your message and look at your current site, if you have one.</li>
                                <li>2. We reply with questions and a fixed quote.</li>
                                <li>3. You decide. Nothing starts until you say yes.</li>
                            </ol>
                        </div>
                    </div>
                    <div className="reveal rounded-2xl border border-ink/10 bg-cream/40 p-5 sm:p-8" style={{ transitionDelay: '120ms' }}>
                        <QuoteForm />
                    </div>
                </div>
            </section>

            {/* 05 FAQ */}
            <section id="faq" data-chapter="faq" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <ChapterHead n="05" kicker="Good to know" title="Questions" />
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
