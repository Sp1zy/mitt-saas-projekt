import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { StudioHeader, StudioFooter } from '../components/StudioChrome.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';
import { BeforeAfter, IgIcon, PhoneFrame, RecDot, ReelGrid, WhatsAppButton } from '../components/ContentBlocks.jsx';
import {
    CONTENT_COMPARE,
    CONTENT_FAQS,
    CONTENT_INTERESTS,
    CONTENT_IG,
    CONTENT_PACKAGES,
    CONTENT_PACKAGE_FEATURES,
    CONTENT_SERVICES,
    IG_PROFILE,
    WHATSAPP_LABEL,
    contentMedia,
    packageInterest,
    whatsappLink,
} from '../data/content.js';
import { STUDIO_EMAIL } from '../data/work.js';

// /content = ApexDesk Content: short videos for Reels, TikTok and Shorts.
// Section order borrowed from useclipr.com (hero, word band, proof, work, comparison, plans, FAQ, contact),
// in the site's own look. CTAs lead to the free-sample form (#contact, opens an email) or WhatsApp; no prices on the page.

const TICKER = ['Reels', 'TikTok', 'Shorts', 'Animated ads', 'Captions', 'Sound design', 'Voiceover', 'Edits of your clips'];

function useReveal() {
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in');
                        io.unobserve(e.target);
                    }
                }),
            { rootMargin: '0px 0px -8% 0px' },
        );
        document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
}

function Head({ n, kicker, title, children }) {
    return (
        <div className="reveal flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
                <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                    <span className="text-ink">{n}</span>
                    <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
                    {kicker}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink max-w-xl text-balance">{title}</h2>
            </div>
            {children && <p className="text-sm text-ink-soft max-w-xs leading-relaxed">{children}</p>}
        </div>
    );
}

const inputClass =
    'w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent';
const labelClass = 'block text-xs font-semibold text-white/50 mb-1';

// No backend, same as the website quote form: opens the visitor's email app with everything filled in.
// `interest` lives in the page so a package card can pre-select it.
function SampleForm({ interest, setInterest }) {
    const [sent, setSent] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const subject = `Free sample video: ${data.get('business')}`;
        const body = [
            `Name: ${data.get('name')}`,
            `Email: ${data.get('email')}`,
            `Business: ${data.get('business')}`,
            `Instagram or website: ${data.get('link') || '-'}`,
            `Interested in: ${data.get('interest')}`,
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
                    <label htmlFor="s-name" className={labelClass}>Your name *</label>
                    <input id="s-name" name="name" type="text" required autoComplete="name" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="s-email" className={labelClass}>Email *</label>
                    <input id="s-email" name="email" type="email" required autoComplete="email" className={inputClass} />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="s-business" className={labelClass}>Business name *</label>
                    <input id="s-business" name="business" type="text" required autoComplete="organization" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="s-link" className={labelClass}>Your Instagram or website</label>
                    <input id="s-link" name="link" type="text" placeholder="@yourbusiness" className={inputClass} />
                </div>
            </div>
            <div>
                <label htmlFor="s-interest" className={labelClass}>Interested in</label>
                <select id="s-interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={inputClass}>
                    {CONTENT_INTERESTS.map((o) => (
                        <option key={o} value={o} className="bg-panel-black">{o}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="s-message" className={labelClass}>What do you sell, and who to? *</label>
                <textarea id="s-message" name="message" rows={4} required placeholder="E.g. a bakery in Malmö, we want more people to order cakes online." className={inputClass} />
            </div>
            <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-on-accent font-bold py-3 rounded-full transition-all">
                Get my free sample
            </button>
            <p className="text-[11px] text-center text-white/40" aria-live="polite">
                {sent
                    ? `Your email app should open with the message filled in. Nothing happened? Write to ${STUDIO_EMAIL}.`
                    : 'Opens your email app with the message filled in.'}
            </p>
        </form>
    );
}

export function ContentPage() {
    useScrollToHash();
    useReveal();
    const [openFaq, setOpenFaq] = useState(null);
    const [interest, setInterest] = useState(CONTENT_INTERESTS[0]);

    // Package card -> sample form with that package already picked.
    function choosePackage(pkg) {
        setInterest(packageInterest(pkg));
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            <StudioHeader />

            {/* HERO */}
            <section className="relative overflow-hidden">
                <div className="story-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
                    <div className="lg:col-span-7">
                        <p className="reveal flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-6">
                            <RecDot />
                            ApexDesk Content
                        </p>
                        <h1 className="reveal font-serif text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-ink leading-[1.02] mb-8 text-balance" style={{ transitionDelay: '80ms' }}>
                            Videos that stop the scroll.
                        </h1>
                        <p className="reveal text-ink-soft text-lg sm:text-xl font-light max-w-xl leading-relaxed mb-10" style={{ transitionDelay: '160ms' }}>
                            Short videos for Reels, TikTok and Shorts. We make animated promo videos from scratch,
                            or edit your own clips into finished posts, with captions and sound.
                        </p>
                        <div className="reveal flex flex-wrap items-center gap-4" style={{ transitionDelay: '240ms' }}>
                            <Link to="/content#contact" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                                Get a free sample video
                            </Link>
                            <Link to="/content#before-after" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                                See before and after
                            </Link>
                        </div>
                        <ul className="reveal mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft" style={{ transitionDelay: '320ms' }}>
                            {['Ready for Reels, TikTok and Shorts', 'Captions and sound included', '4, 8 or 12 videos a month'].map((t) => (
                                <li key={t} className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full border-2 border-accent shrink-0" aria-hidden="true" />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="reveal lg:col-span-5 justify-self-center relative" style={{ transitionDelay: '200ms' }}>
                        <PhoneFrame src={contentMedia('sigh-night-01.mp4')} poster={contentMedia('sigh-night-01.jpg')} autoPlay muted loop preload="metadata" />
                        <div className="absolute -left-3 sm:-left-10 -bottom-5 rounded-xl border border-ink/10 bg-cream-soft px-3.5 py-2.5 text-xs text-ink-soft shadow-[0_20px_40px_-20px_#000]">
                            <b className="block text-sm text-ink">Sigh</b>
                            Discord bot · ad
                        </div>
                        <div className="absolute -right-3 sm:-right-9 -top-4 flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-soft px-3.5 py-2.5 text-xs font-semibold text-ink shadow-[0_20px_40px_-20px_#000]">
                            <RecDot />
                            Made by us
                        </div>
                    </div>
                </div>
            </section>

            {/* Word band (Clipr's marquee, as one black ticker; every other word dimmed) */}
            <div className="border-y border-ink/10 bg-panel-black overflow-hidden" aria-hidden="true">
                <div className="content-ticker flex w-max gap-12 py-6 text-3xl sm:text-4xl font-bold tracking-tight whitespace-nowrap">
                    {[...TICKER, ...TICKER].map((t, i) => (
                        <span key={i} className={`flex items-center gap-12 ${i % 2 ? 'text-ink-soft' : ''}`}>
                            {t}
                            <span className="w-3 h-3 rounded-full bg-[var(--color-rec)]" />
                        </span>
                    ))}
                </div>
            </div>

            {/* 01 BEFORE / AFTER */}
            <section id="before-after" className="bg-panel-dark py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <Head n="01" kicker="Before and after" title="Same clip. Two very different videos.">
                        Left: the same material and the same voice, put together the way most people do it themselves.
                        Right: the video we actually posted. Press play and compare.
                    </Head>
                    <div className="reveal">
                        <BeforeAfter />
                    </div>
                    <p className="mt-10 text-center text-xs text-muted">
                        Example from our own product, Sigh. We made the do-it-yourself version from the same material, for the comparison.
                    </p>
                </div>
            </section>

            {/* 02 WORK */}
            <section id="work" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <Head n="02" kicker="Our work" title="A taste of what we make">
                        The ad series for Sigh, a Discord bot. Animated from scratch: visuals, voice, captions and sound.
                        Tap a video to play it.
                    </Head>
                    <ReelGrid />
                    <p className="mt-6 text-sm text-muted">
                        Want to see more? Follow{' '}
                        <a href={IG_PROFILE} target="_blank" rel="noopener noreferrer" className="text-ink font-semibold border-b border-accent/60 hover:border-accent">
                            @{CONTENT_IG}
                        </a>{' '}
                        on Instagram.
                    </p>
                </div>
            </section>

            {/* 03 WHAT WE MAKE */}
            <section className="bg-cream pb-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <Head n="03" kicker="What we make" title="Two ways to get videos" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {CONTENT_SERVICES.map((s, i) => (
                            <article key={s.n} className="reveal rounded-2xl border border-ink/10 bg-cream-soft p-8" style={{ transitionDelay: `${i * 90}ms` }}>
                                <span className="text-4xl font-bold text-accent leading-none">{s.n}</span>
                                <h3 className="mt-5 mb-2 text-2xl font-bold text-ink">{s.title}</h3>
                                <p className="text-ink-soft leading-relaxed">{s.body}</p>
                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {s.tags.map((t) => (
                                        <li key={t} className="rounded-full border border-ink/10 px-3 py-1.5 text-xs font-semibold text-ink-soft">{t}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 04 COMPARISON */}
            <section className="bg-panel-dark py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <Head n="04" kicker="Compare" title="On your own or with us" />
                    <div className="reveal rounded-2xl border border-ink/10 overflow-hidden">
                        <div className="grid grid-cols-2 sm:grid-cols-[1.1fr_1fr_1fr] bg-panel-black text-[11px] font-bold uppercase tracking-[0.2em] text-ink-soft">
                            <div className="hidden sm:block" />
                            <div className="px-5 sm:px-6 py-4">With ApexDesk</div>
                            <div className="px-5 sm:px-6 py-4">On your own</div>
                        </div>
                        {CONTENT_COMPARE.map(([label, us, diy]) => (
                            <div key={label} className="grid grid-cols-2 sm:grid-cols-[1.1fr_1fr_1fr] border-t border-ink/10 text-sm sm:text-[15px]">
                                <div className="col-span-2 sm:col-span-1 px-5 sm:px-6 pt-4 sm:py-5 text-[11px] sm:text-[15px] uppercase sm:normal-case tracking-[0.12em] sm:tracking-normal text-ink-soft">{label}</div>
                                <div className="px-5 sm:px-6 py-4 sm:py-5 bg-ink/[0.04] font-semibold text-ink">{us}</div>
                                <div className="px-5 sm:px-6 py-4 sm:py-5 text-muted">{diy}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 05 PACKAGES (no prices: the button picks the package in the sample form) */}
            <section id="packages" className="bg-cream py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <Head n="05" kicker="Packages" title="Choose how often you want to be seen">
                        The price depends on the kind of video. Get in touch and you get a fixed price.
                    </Head>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                        {CONTENT_PACKAGES.map((pkg, i) => (
                            <article
                                key={pkg.name}
                                className={`reveal relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                                    pkg.featured ? 'border-accent bg-cream-soft shadow-[0_0_0_1px_var(--color-accent),0_24px_60px_-30px_color-mix(in_srgb,var(--color-accent)_45%,transparent)]' : 'border-ink/10 bg-panel-dark/60'
                                }`}
                                style={{ transitionDelay: `${i * 90}ms` }}
                            >
                                {pkg.featured && (
                                    <span className="absolute -top-3 left-7 rounded-full bg-accent text-on-accent text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1">
                                        Most popular
                                    </span>
                                )}
                                <h3 className="font-serif text-2xl font-semibold text-ink">{pkg.name}</h3>
                                <p className="mt-6 text-6xl font-extrabold text-ink tracking-tight leading-none">
                                    {pkg.videos}
                                    <span className="ml-2 text-base font-medium text-ink-soft tracking-normal">videos / month</span>
                                </p>
                                <p className="mt-3 text-sm text-ink-soft leading-relaxed min-h-[2.5rem]">{pkg.pitch}</p>
                                <ul className="mt-6 space-y-3 flex-1">
                                    {CONTENT_PACKAGE_FEATURES.map((f) => (
                                        <li key={f} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                                            <span className="mt-1.5 w-2.5 h-2.5 rounded-full border-2 border-accent shrink-0" aria-hidden="true" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-ink">Price on request</p>
                                <button
                                    type="button"
                                    onClick={() => choosePackage(pkg)}
                                    className={`mt-4 w-full font-bold py-3 rounded-full transition-all ${
                                        pkg.featured ? 'bg-accent hover:bg-accent-dark text-on-accent' : 'border border-ink/25 text-ink hover:border-accent hover:bg-ink/[0.06]'
                                    }`}
                                >
                                    Ask about {pkg.name}
                                </button>
                            </article>
                        ))}
                    </div>
                    <div className="reveal mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-dashed border-ink/25 px-7 py-6">
                        <div>
                            <h3 className="text-lg font-bold text-ink">Need something else?</h3>
                            <p className="text-sm text-ink-soft mt-1">A single video, a campaign, or a website as well? Just ask.</p>
                        </div>
                        <WhatsAppButton light={false} className="!py-3">Message us on WhatsApp</WhatsAppButton>
                    </div>
                </div>
            </section>

            {/* 06 FAQ */}
            <section className="bg-panel-dark py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <Head n="06" kicker="Good to know" title="Common questions" />
                    <div className="reveal border-t border-ink/15 max-w-3xl">
                        {CONTENT_FAQS.map((faq, index) => (
                            <div key={faq.q} className="border-b border-ink/15">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    aria-expanded={openFaq === index}
                                    className="w-full py-6 flex items-center justify-between text-left"
                                >
                                    <span className="text-lg font-bold text-ink">{faq.q}</span>
                                    <span className="text-accent text-xl font-bold shrink-0 ml-4">{openFaq === index ? '\u2212' : '+'}</span>
                                </button>
                                {openFaq === index && (
                                    <p className="text-ink-soft leading-relaxed pb-6 max-w-2xl">
                                        {faq.a}
                                        {index === CONTENT_FAQS.length - 1 && (
                                            <>
                                                {' '}
                                                <Link to="/#priser" className="text-ink font-semibold border-b border-accent/60 hover:border-accent">See the website packages</Link>
                                            </>
                                        )}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT: sample-video form (opens an email) first, WhatsApp second, Instagram small. */}
            <section id="contact" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div className="reveal">
                        <p className="flex items-center gap-3 text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                            <RecDot />
                            Get started
                        </p>
                        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink text-balance mb-5">Get a free sample video</h2>
                        <p className="text-ink-soft text-lg font-light leading-relaxed mb-8">
                            Tell us what you sell. We reply within a day with an idea, a short sample video and a fixed price.
                            No commitment.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 mb-10">
                            <WhatsAppButton light={false}>Message us on WhatsApp</WhatsAppButton>
                        </div>
                        <dl className="space-y-4 text-sm">
                            <div>
                                <dt className="text-xs text-white/40 mb-1">Email</dt>
                                <dd><a href={`mailto:${STUDIO_EMAIL}`} className="text-ink font-semibold hover:text-accent transition-colors">{STUDIO_EMAIL}</a></dd>
                            </div>
                            <div>
                                <dt className="text-xs text-white/40 mb-1">WhatsApp</dt>
                                <dd><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-ink font-semibold hover:text-accent transition-colors">{WHATSAPP_LABEL}</a></dd>
                            </div>
                            <div>
                                <dt className="text-xs text-white/40 mb-1">Instagram</dt>
                                <dd><a href={IG_PROFILE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink font-semibold hover:text-accent transition-colors"><IgIcon className="w-4 h-4" />@{CONTENT_IG}</a></dd>
                            </div>
                        </dl>
                    </div>
                    <div className="reveal rounded-2xl border border-ink/10 bg-cream/40 p-5 sm:p-8" style={{ transitionDelay: '120ms' }}>
                        <SampleForm interest={interest} setInterest={setInterest} />
                    </div>
                </div>
            </section>

            <StudioFooter />
        </div>
    );
}
