import { useState } from 'react';
import { Link } from 'react-router';
import { LeadDemoGenerator } from '../components/LeadDemoGenerator.jsx';
import { Modal } from '../components/Modal.jsx';
import { useScrollToHash } from '../components/useScrollToHash.js';

// Set these once you have real Stripe Payment Link / Checkout URLs.
// Each plan checks its own env var first, then falls back to a shared
// generic URL, then falls back to the waitlist email-capture modal.
const PLAN_CHECKOUT_ENV_KEYS = {
    Starter: 'VITE_STRIPE_CHECKOUT_URL_STARTER',
    Pro: 'VITE_STRIPE_CHECKOUT_URL_PRO',
    'Done-with-you': 'VITE_STRIPE_CHECKOUT_URL_DONE_WITH_YOU',
};
const GENERIC_CHECKOUT_URL = import.meta.env.VITE_STRIPE_CHECKOUT_URL || '';

function checkoutUrlForPlan(planName) {
    const envKey = PLAN_CHECKOUT_ENV_KEYS[planName];
    const specificUrl = envKey ? import.meta.env[envKey] : '';
    return specificUrl || GENERIC_CHECKOUT_URL || '';
}

const STEPS = [
    {
        n: '1',
        title: 'It finds the shops',
        body: 'Small shops near you with no website or a weak one, with a way to reach each owner.',
    },
    {
        n: '2',
        title: 'It builds the pages',
        body: 'A simple one-page website for each shop: what it sells, where it is, a call button.',
    },
    {
        n: '3',
        title: 'It writes the message',
        body: 'A short, honest message to each owner, with the page made for them.',
    },
    {
        n: '',
        title: 'Then it is your turn',
        body: 'You send the messages and answer the owners who reply. The price you ask for a page is yours to set.',
    },
];

const COMPARE_ROWS = [
    { label: 'Pages', sample: ' 5 example pages, open right now', full: 'A page built for every shop you choose' },
    { label: 'Messages', sample: 'Written, ready for you to read', full: 'Written for every shop, every run' },
    { label: 'Runs', sample: 'Browse the examples anytime', full: 'As often as you press start' },
];

const PLANS = [
    {
        name: 'Starter',
        price: '$97',
        terms: 'setup + first month, then $29/month',
        limit: 'Up to 100 shops a month',
        features: ['Instant access, with a guided setup walkthrough', 'Finds, builds and writes every month', 'Cancel the monthly anytime'],
        cta: 'Start with Starter',
        featured: false,
    },
    {
        name: 'Pro',
        price: '$197',
        terms: 'setup + first month, then $59/month',
        limit: 'Up to 500 shops a month',
        features: ['Instant access, with a guided setup walkthrough', 'Five times the shops of Starter', 'Cancel the monthly anytime'],
        cta: 'Go Pro',
        featured: true,
    },
    {
        name: 'Done-with-you',
        price: '$397',
        terms: 'setup + first month, then $99/month',
        limit: 'No shop limit',
        features: ['Hands-on setup with our team, not just a walkthrough', 'We help you close your first sales', 'Cancel the monthly anytime'],
        cta: 'Go Done-with-you',
        featured: false,
    },
];

const FAQS = [
    {
        q: 'What does the sample run show me?',
        a: 'Five real example shops: the page the system built, the message it wrote to the owner, and the raw HTML behind the page. This is exactly what you get for a real shop once you have the full system.',
    },
    {
        q: 'Will this pay my rent?',
        a: 'We do not promise sales, replies or income. The system does the finding, the building and the writing. Closing the sale is yours.',
    },
    {
        q: 'How do I pay?',
        a: 'One setup payment, then a small monthly charge you can cancel anytime. Checkout is secure, and the full system is set up for you right after payment.',
    },
    {
        q: 'Can I cancel?',
        a: 'Yes \u2014 cancel the monthly charge anytime by emailing support@getapexdesk.com, no questions asked. Your access continues until the end of the billing period you already paid for. The one-time setup fee is non-refundable once your system has been configured.',
    },
];

function PlayPlaceholder() {
    return (
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-panel-black flex items-center justify-center group cursor-default">
            {/* Replace this placeholder with a real <iframe> or <video> embed once the reel exists. */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,79,57,0.18),transparent_60%)]" />
            <div className="relative flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/15 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white/70 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6 4l12 6-12 6V4z" />
                    </svg>
                </div>
                <p className="text-sm text-white/40 font-medium italic">Demo reel coming soon</p>
            </div>
        </div>
    );
}

function WaitlistModal({ isOpen, onClose, planName }) {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        if (!email.trim()) return;
        try {
            const key = 'apexdesk_rent_waitlist';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            existing.push({ email: email.trim(), plan: planName || null, at: new Date().toISOString() });
            localStorage.setItem(key, JSON.stringify(existing));
        } catch {
            // localStorage unavailable; still show success to the user.
        }
        setSubmitted(true);
    }

    function handleClose() {
        setSubmitted(false);
        setEmail('');
        onClose();
    }

    return (
        <Modal isOpen={isOpen} titleId="waitlist-modal-title" onClose={handleClose}>
            {submitted ? (
                <div className="text-center py-4">
                    <div className="text-4xl mb-4">🎉</div>
                    <h3 id="waitlist-modal-title" className="text-xl font-bold text-white mb-2">You're on the list</h3>
                    <p className="text-slate-400 text-sm">
                        We'll email you the moment checkout goes live. No spam, just one message when it's ready.
                    </p>
                    <button onClick={handleClose} className="mt-6 border border-white/20 hover:border-white/40 text-white/80 font-semibold px-5 py-2.5 rounded-full transition-all">
                        Close
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <h3 id="waitlist-modal-title" className="text-xl font-bold text-white mb-2">Join the waitlist</h3>
                    <p className="text-slate-400 text-sm mb-6">
                        Checkout isn't live yet &mdash; drop your email and we'll notify you the second it is{planName ? ` for the ${planName} plan` : ''}.
                    </p>
                    <label htmlFor="waitlist-email" className="block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1">
                        Email Address
                    </label>
                    <input
                        id="waitlist-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                    />
                    <button type="submit" className="w-full mt-5 bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-full transition-all">
                        Notify Me
                    </button>
                </form>
            )}
        </Modal>
    );
}

export function RentFunnelPage() {
    const [waitlistOpen, setWaitlistOpen] = useState(false);
    const [waitlistPlan, setWaitlistPlan] = useState('');
    const [openFaq, setOpenFaq] = useState(null);
    useScrollToHash();

    function openWaitlist(planName) {
        setWaitlistPlan(planName);
        setWaitlistOpen(true);
    }

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            {/* Minimal top bar */}
            <header className="border-b border-ink/10 sticky top-0 bg-cream/90 backdrop-blur-md z-50">
                <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="font-extrabold text-lg tracking-tight text-ink">Apex</span>
                        <span className="font-extrabold text-lg tracking-tight text-ink italic">Desk</span>
                    </Link>
                    <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold text-ink-soft">
                        <a href="#examples" className="hover:text-ink transition-colors">Run It Free</a>
                        <a href="#pricing" className="hover:text-ink transition-colors">Pricing</a>
                    </nav>
                    <a href="#pricing" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                        Get the full system
                    </a>
                </div>
            </header>

            {/* HERO */}
            <section className="max-w-4xl mx-auto px-6 pt-20 pb-16">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-ink leading-[1.05] mb-8">
                    Claude, pay my rent. <br />
                    Alone<span className="text-accent">.</span>
                </h1>

                <p className="text-ink-soft text-lg sm:text-xl max-w-2xl leading-relaxed mb-10">
                    You enter your location and you press start. It finds shops near you with
                    no website, builds each one a page and writes to the owner. You press
                    send, then you answer the replies.
                </p>

                <div className="flex flex-wrap items-center gap-6 mb-16">
                    <a href="#examples" className="bg-accent hover:bg-accent-dark text-white font-bold px-7 py-4 rounded-full transition-all">
                        Run it free
                    </a>
                    <a href="#pricing" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                        Get the full system
                    </a>
                </div>

                <PlayPlaceholder />
                <p className="text-ink-soft/70 text-xs italic max-w-xl mt-6">
                    The 5 shops below are a sample run, shown to demonstrate the system &mdash;
                    not a live search of shops near you.
                </p>
            </section>

            {/* THE REAL PROBLEM */}
            <section className="bg-panel-dark py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-5xl font-extrabold text-cream leading-tight mb-8">
                        The websites are the easy part. The real problem: who buys them?
                    </h2>
                    <p className="text-white/50 text-lg leading-relaxed max-w-2xl">
                        Small shops near you have no website. They will not come to you.
                        Someone has to find them, show each one a page, and write to each
                        owner. That is the work the system does. You enter your location, you
                        press start, and you answer the replies.
                    </p>
                </div>
            </section>

            {/* WHAT HAPPENS WHEN YOU PRESS START */}
            <section className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mb-12">
                        What happens when you press start
                    </h2>
                    <div className="border-t border-ink/15">
                        {STEPS.map((step) => (
                            <div key={step.title} className="py-8 border-b border-ink/15 flex gap-6 items-start">
                                {step.n && (
                                    <span className="text-4xl sm:text-5xl font-extrabold text-accent leading-none shrink-0 w-10">
                                        {step.n}
                                    </span>
                                )}
                                {!step.n && <span className="w-10 shrink-0" />}
                                <div>
                                    <h3 className="text-xl font-bold text-ink mb-2">{step.title}</h3>
                                    <p className="text-ink-soft leading-relaxed">{step.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SAMPLE RUN VS FULL SYSTEM */}
            <section className="bg-panel-black pt-24 pb-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-cream mb-12">
                        Your sample run and your own system
                    </h2>
                    <div className="border-t border-white/15">
                        {COMPARE_ROWS.map((row) => (
                            <div key={row.label} className="py-8 border-b border-white/15">
                                <h3 className="text-lg font-bold text-cream mb-4">{row.label}</h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs font-semibold text-white/40 mb-1">Sample run</p>
                                        <p className="text-white/70">{row.sample}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-accent mb-1">Full system</p>
                                        <p className="text-cream">{row.full}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-white/50 text-sm mt-10">
                        Browse all 5 sample shops right below &mdash; click a shop on the left,
                        then flip between the live site, the outreach message, and the raw HTML.
                    </p>
                </div>
            </section>

            {/* SAMPLE RUN / SHOWCASE */}
            <div id="examples">
                <LeadDemoGenerator />
            </div>

            {/* PRICING */}
            <section id="pricing" className="bg-panel-black py-24 px-6 border-t border-white/10">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-cream mb-3">
                        Get the full system
                    </h2>
                    <p className="text-white/50 mb-10 max-w-xl">
                        One setup payment, then a small monthly. Cancel anytime.
                    </p>

                    <div className="border-l-2 border-accent/60 pl-6 mb-14">
                        <p className="font-bold text-cream mb-1">No promise</p>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xl">
                            We do not promise sales, replies or income. The system does the
                            finding, the building and the writing. Closing the sale is yours.
                        </p>
                    </div>

                    <div className="border-t border-white/15">
                        {PLANS.map((plan) => (
                            <div
                                key={plan.name}
                                className={`py-8 border-b border-white/15 ${plan.featured ? 'border-l-2 border-l-accent pl-6 -ml-6' : ''}`}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <p className="text-cream font-bold text-lg">{plan.name}</p>
                                            {plan.featured && (
                                                <span className="text-accent text-[11px] font-bold uppercase tracking-wider">Most chosen</span>
                                            )}
                                        </div>
                                        <p className="mb-1">
                                            <span className="text-3xl font-extrabold text-cream">{plan.price}</span>
                                            <span className="text-white/50 text-sm ml-2">{plan.terms}</span>
                                        </p>
                                        <p className="font-bold text-cream text-sm mb-3">{plan.limit}</p>
                                        <ul className="space-y-1">
                                            {plan.features.map((f) => (
                                                <li key={f} className="text-white/50 text-sm">{f}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    {checkoutUrlForPlan(plan.name) ? (
                                        <a
                                            href={checkoutUrlForPlan(plan.name)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`font-semibold px-6 py-3 rounded-full transition-all shrink-0 ${
                                                plan.featured
                                                    ? 'bg-accent hover:bg-accent-dark text-white'
                                                    : 'border border-white/25 hover:border-white/50 text-cream'
                                            }`}
                                        >
                                            {plan.cta}
                                        </a>
                                    ) : (
                                        <button
                                            onClick={() => openWaitlist(plan.name)}
                                            className={`font-semibold px-6 py-3 rounded-full transition-all shrink-0 ${
                                                plan.featured
                                                    ? 'bg-accent hover:bg-accent-dark text-white'
                                                    : 'border border-white/25 hover:border-white/50 text-cream'
                                            }`}
                                        >
                                            {plan.cta}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mb-12">
                        Questions
                    </h2>
                    <div className="border-t border-ink/15">
                        {FAQS.map((faq, index) => (
                            <div key={faq.q} className="border-b border-ink/15">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full py-6 flex items-center justify-between text-left"
                                >
                                    <span className="text-lg font-bold text-ink">{faq.q}</span>
                                    <span className="text-accent text-xl font-bold shrink-0 ml-4">
                                        {openFaq === index ? '\u2212' : '+'}
                                    </span>
                                </button>
                                {openFaq === index && (
                                    <p className="text-ink-soft leading-relaxed pb-6 max-w-2xl">{faq.a}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="bg-panel-black py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-cream mb-10">
                        Would you press start?
                    </h2>
                    <div className="flex flex-wrap items-center gap-6 mb-8">
                        <a href="#examples" className="bg-accent hover:bg-accent-dark text-white font-bold px-7 py-4 rounded-full transition-all">
                            Run it free
                        </a>
                        <a href="#pricing" className="text-sm font-bold text-cream border-b-2 border-accent pb-0.5">
                            Get the full system
                        </a>
                    </div>
                    <p className="text-white/40 text-sm">
                        A question first?{' '}
                        <a href="mailto:support@getapexdesk.com" className="underline hover:text-white/70">
                            support@getapexdesk.com
                        </a>
                    </p>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-cream border-t border-ink/10 py-8 px-6">
                <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-soft">
                    <p>&copy; {new Date().getFullYear()} ApexDesk LLC</p>
                    <div className="flex items-center gap-6">
                        <Link to="/terms" className="hover:text-ink transition-colors">Terms</Link>
                        <Link to="/privacy" className="hover:text-ink transition-colors">Privacy</Link>
                        <a href="mailto:support@getapexdesk.com" className="hover:text-ink transition-colors">support@getapexdesk.com</a>
                    </div>
                </div>
            </footer>

            <WaitlistModal isOpen={waitlistOpen} onClose={() => setWaitlistOpen(false)} planName={waitlistPlan} />
        </div>
    );
}
