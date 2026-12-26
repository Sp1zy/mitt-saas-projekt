import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { StudioHeader, StudioFooter } from '../components/StudioChrome.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';
import { DEMOS } from '../components/WorkDemos.jsx';
import { WORK } from '../data/work.js';

// /work = "Try it yourself": every project is a big card with a small working demo of its main
// selling point (WorkDemos.jsx) next to customer-facing copy from work.js (result, points, fits).
// The card crossing the middle of the screen gets .is-active (tint in its own colour, see
// index.css) and lights up its dot in the side nav. Cards fade in with the shared .reveal class.

function ExternalArrow() {
    return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 11L11 5M6 5h5v5" />
        </svg>
    );
}

function useWorkScroll() {
    const [active, setActive] = useState(WORK[0].id);
    useEffect(() => {
        const cards = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -45% 0px' },
        );
        const reveal = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in');
                        reveal.unobserve(e.target);
                    }
                }),
            { rootMargin: '0px 0px -8% 0px' },
        );
        document.querySelectorAll('[data-work-card]').forEach((el) => cards.observe(el));
        document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
        return () => {
            cards.disconnect();
            reveal.disconnect();
        };
    }, []);
    return active;
}

export function WorkPage() {
    useScrollToHash();
    const active = useWorkScroll();

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            <StudioHeader />

            <section className="max-w-6xl mx-auto px-6 pt-20 pb-14">
                <p className="reveal text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-5">Our work</p>
                <h1 className="reveal font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.05] mb-6 max-w-3xl" style={{ transitionDelay: '80ms' }}>
                    Try it yourself.
                </h1>
                <p className="reveal text-ink-soft text-lg max-w-2xl leading-relaxed" style={{ transitionDelay: '160ms' }}>
                    Every project below has a small version you can click through right here: book a time, build a
                    bouquet or design a cake. To see the whole thing, open the real site.
                </p>
                <nav className="reveal mt-10 flex flex-wrap gap-2" style={{ transitionDelay: '240ms' }} aria-label="Projects">
                    {WORK.map((p) => (
                        <a
                            key={p.id}
                            href={`#${p.id}`}
                            style={{ '--p': p.color }}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ink/15 bg-cream-soft text-sm font-semibold text-ink-soft hover:text-ink hover:border-[var(--p)] transition-colors"
                        >
                            <span className="w-2 h-2 rounded-full bg-[var(--p)]" aria-hidden="true" />
                            {p.name}
                        </a>
                    ))}
                </nav>
            </section>

            {/* Side dots (wide screens): which project you're on, click to jump. */}
            <nav className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4" aria-label="Jump to project">
                {WORK.map((p) => (
                    <a key={p.id} href={`#${p.id}`} style={{ '--p': p.color }} className="group flex items-center gap-3" aria-label={p.name}>
                        <span className={`text-[11px] font-semibold transition-opacity ${active === p.id ? 'opacity-100 text-ink' : 'opacity-0 group-hover:opacity-100 text-ink-soft'}`}>{p.name}</span>
                        <span className={`rounded-full transition-all duration-300 ${active === p.id ? 'w-3 h-3 bg-[var(--p)] shadow-[0_0_12px_var(--p)]' : 'w-2 h-2 bg-ink/25'}`} />
                    </a>
                ))}
            </nav>

            <div className="max-w-6xl mx-auto px-6 pb-20 flex flex-col gap-10 md:gap-14">
                {WORK.map((project, index) => {
                    const Demo = DEMOS[project.id];
                    const flip = index % 2 === 1;
                    // .reveal sits on a wrapper: React rewrites the article's className when it
                    // becomes active, which would drop the "in" class the observer added.
                    return (
                        <div key={project.id} className="reveal">
                        <article
                            id={project.id}
                            data-work-card
                            aria-labelledby={`${project.id}-title`}
                            style={{ '--p': project.color }}
                            className={`work-card relative rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${active === project.id ? 'is-active' : ''}`}
                        >
                            <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                                <div className="rounded-2xl border border-ink/10 bg-panel-black/60 overflow-hidden">
                                    <div className="flex items-center gap-2 px-4 h-9 border-b border-ink/10">
                                        <span className="w-2 h-2 rounded-full bg-[var(--p)]" aria-hidden="true" />
                                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">Try it yourself</span>
                                        <span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Interactive</span>
                                    </div>
                                    <div className="p-5 sm:p-7">{Demo ? <Demo /> : null}</div>
                                </div>
                            </div>

                            <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                                <p className="text-[11px] font-bold uppercase tracking-wider mb-3 flex gap-2">
                                    <span className="text-[var(--p)]">{project.kind}</span>
                                    <span className="text-ink/30">/</span>
                                    <span className="text-muted">{project.category}</span>
                                    <span className="text-muted ml-auto tabular-nums whitespace-nowrap">{String(index + 1).padStart(2, '0')} / {String(WORK.length).padStart(2, '0')}</span>
                                </p>
                                <h2 id={`${project.id}-title`} className="font-serif text-3xl font-semibold text-ink mb-3">{project.name}</h2>
                                <p className="text-xl text-ink leading-snug mb-6">{project.result}</p>

                                <ul className="space-y-2.5 mb-6">
                                    {project.points.map((item) => (
                                        <li key={item} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                                            <span className="mt-1.5 w-2 h-2 rounded-full bg-[var(--p)] shadow-[0_0_10px_var(--p)] shrink-0" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <p className="text-sm text-ink-soft mb-8">
                                    <span className="font-semibold text-ink">Good for:</span> {project.fits}
                                </p>

                                <div className="flex flex-wrap items-center gap-5">
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 bg-ink hover:bg-accent-dark text-on-accent font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
                                    >
                                        Open live site <ExternalArrow />
                                    </a>
                                    {project.package && (
                                        <Link to="/#priser" className="text-sm font-bold text-ink border-b-2 border-[var(--p)] pb-0.5">
                                            Part of the {project.package} package
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </article>
                        </div>
                    );
                })}
            </div>

            <section className="bg-panel-black py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ink mb-8">Want something similar?</h2>
                    <div className="flex flex-wrap items-center gap-6">
                        <Link to="/#priser" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                            See packages and prices
                        </Link>
                        <Link to="/#contact" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                            Tell us what you need
                        </Link>
                    </div>
                </div>
            </section>

            <StudioFooter />
        </div>
    );
}
