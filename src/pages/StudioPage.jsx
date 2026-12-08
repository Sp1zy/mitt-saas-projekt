import { useState } from 'react';
import { Link } from 'react-router';
import { ApexMark, StudioHeader, StudioFooter } from '../components/StudioChrome.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';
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

export function StudioPage() {
    const [openFaq, setOpenFaq] = useState(null);
    useScrollToHash();
    const byId = Object.fromEntries(WORK.map((p) => [p.id, p]));

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            <StudioHeader />

            {/* HERO */}
            <section className="relative overflow-hidden">
                {/* The logo mark, large and faint, behind the hero text. */}
                <ApexMark className="pointer-events-none absolute -right-24 -top-10 w-[34rem] h-[34rem] text-ink/[0.05] hidden md:block" />
                <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-20">
                    <p className="text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-6">Next generation workflows</p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink leading-[1.05] mb-8 max-w-4xl">
                        We build websites and apps that bring in business.
                    </h1>
                    <p className="text-ink-soft text-lg sm:text-xl font-light max-w-2xl leading-relaxed mb-10">
                        ApexDesk designs and builds sites, booking systems, online ordering and custom
                        tools for businesses. A clear price before we start, steady progress you can
                        see, and you own everything we make.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 mb-16">
                        <Link to="/#contact" className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-7 py-4 rounded-full transition-all">
                            Get a quote
                        </Link>
                        <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                            See our work
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                        {['dot-and-dapper', 'munamii-cakery', 'northwind-intranet'].map((id, i) => (
                            <Link
                                key={id}
                                to={`/work#${id}`}
                                className={`block ${i === 1 ? 'sm:mt-10' : ''} ${i > 0 ? 'hidden sm:block' : ''}`}
                                aria-label={`${byId[id].name} case study`}
                            >
                                <BrowserFrame src={workImage(byId[id])} alt={`${byId[id].name} website`} url={byId[id].live} eager />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* SELECTED WORK */}
            <section id="work" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto md:px-6">
                    <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
                        <div>
                            <p className="text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">Our work</p>
                            <h2 className="text-3xl sm:text-4xl font-bold text-ink max-w-xl">
                                Real, working projects you can open and try
                            </h2>
                        </div>
                        <Link to="/work" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                            All case studies
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                        {WORK.map((project) => (
                            <Link key={project.id} to={`/work#${project.id}`} className="group block">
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

            {/* SERVICES */}
            <section id="services" className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">What we do</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-12">
                        From a one-page site to a full booking system
                    </h2>
                    <div className="border-t border-ink/15">
                        {SERVICES.map((s) => (
                            <div key={s.n} className="py-8 border-b border-ink/15 flex gap-6 items-start">
                                <span className="text-3xl sm:text-4xl font-bold text-accent leading-none shrink-0 w-12">{s.n}</span>
                                <div>
                                    <h3 className="text-xl font-bold text-ink mb-2">{s.title}</h3>
                                    <p className="text-ink-soft leading-relaxed mb-3">{s.body}</p>
                                    <Link to={`/work#${s.example}`} className="text-sm font-semibold text-ink border-b border-accent/60 hover:border-accent">
                                        Example: {byId[s.example].name}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section id="process" className="bg-panel-dark py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">How we work</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-12">Simple from first message to launch</h2>
                    <div className="border-t border-white/15">
                        {PROCESS.map((s) => (
                            <div key={s.n} className="py-8 border-b border-white/15 flex gap-6 items-start">
                                <span className="text-4xl sm:text-5xl font-bold text-accent leading-none shrink-0 w-10">{s.n}</span>
                                <div>
                                    <h3 className="text-xl font-bold text-ink mb-2">{s.title}</h3>
                                    <p className="text-white/50 leading-relaxed">{s.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT / QUOTE */}
            <section id="contact" className="bg-panel-black py-24 px-6">
                <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <p className="text-ink-soft text-xs font-semibold uppercase tracking-[0.25em] mb-3">Get a quote</p>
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
                    <QuoteForm />
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-12">Questions</h2>
                    <div className="border-t border-ink/15">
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
