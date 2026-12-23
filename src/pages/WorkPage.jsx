import { Link } from 'react-router';
import { StudioHeader, StudioFooter } from '../components/StudioChrome.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';
import { WORK, workImage } from '../data/work.js';

function ExternalArrow() {
    return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 11L11 5M6 5h5v5" />
        </svg>
    );
}

export function WorkPage() {
    useScrollToHash();

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            <StudioHeader />

            <section className="max-w-6xl mx-auto px-6 pt-20 pb-12">
                <p className="text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-5">Vårt arbete</p>
                <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-ink leading-[1.05] mb-6 max-w-3xl">
                    Projekt vi har designat och byggt.
                </h1>
                <p className="text-ink-soft text-lg max-w-2xl leading-relaxed">
                    Alla projekt nedan är live. Öppna dem, klicka runt, boka en tid eller bygg en tårta.
                    Etiketten på varje projekt visar om det byggdes åt en kund, som en av våra egna
                    produkter eller som ett komplett koncept för en typ av företag.
                </p>
                <nav className="mt-10 flex flex-wrap gap-2" aria-label="Projekt">
                    {WORK.map((p) => (
                        <a
                            key={p.id}
                            href={`#${p.id}`}
                            className="px-3.5 py-1.5 rounded-full border border-ink/15 bg-cream-soft text-sm font-semibold text-ink-soft hover:text-ink hover:border-ink/40 transition-colors"
                        >
                            {p.name}
                        </a>
                    ))}
                </nav>
            </section>

            <div className="max-w-6xl mx-auto px-6 pb-12">
                {WORK.map((project, index) => (
                    <article
                        key={project.id}
                        id={project.id}
                        aria-labelledby={`${project.id}-title`}
                        className="py-16 border-t border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
                    >
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`block lg:col-span-7 ${index % 2 ? 'lg:order-2' : ''}`}
                            aria-label={`Öppna ${project.name} live`}
                        >
                            <BrowserFrame src={workImage(project)} alt={`${project.name} hemsida`} url={project.live} eager={index === 0} />
                        </a>

                        <div className="lg:col-span-5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-accent mb-2">
                                {project.kind} <span className="text-ink/30">/</span>{' '}
                                <span className="text-muted">{project.category} &middot; {project.year}</span>
                            </p>
                            <h2 id={`${project.id}-title`} className="text-3xl font-bold text-ink mb-4">{project.name}</h2>
                            <p className="text-ink-soft leading-relaxed mb-6">{project.summary}</p>

                            <h3 className="text-xs font-bold uppercase tracking-widest text-ink mb-3">Det här byggde vi</h3>
                            <ul className="space-y-2 mb-6">
                                {project.built.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                                        <span className="mt-1.5 w-2.5 h-2.5 rounded-full border-2 border-accent shrink-0" aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <ul className="flex flex-wrap gap-2 mb-8" aria-label="Byggt med">
                                {project.stack.map((tech) => (
                                    <li key={tech} className="px-3 py-1 rounded-full border border-ink/15 bg-cream-soft text-xs font-semibold text-ink-soft">
                                        {tech}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap items-center gap-5">
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-ink hover:bg-accent-dark text-on-accent font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
                                >
                                    Öppna sidan <ExternalArrow />
                                </a>
                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-sm font-bold text-ink border-b-2 border-accent pb-0.5"
                                >
                                    Källkod <ExternalArrow />
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <section className="bg-panel-black py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-5xl font-bold text-ink mb-8">Vill du ha något liknande?</h2>
                    <div className="flex flex-wrap items-center gap-6">
                        <Link to="/#priser" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                            Se paket och priser
                        </Link>
                        <Link to="/#services" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                            Vad vi gör
                        </Link>
                    </div>
                </div>
            </section>

            <StudioFooter />
        </div>
    );
}
