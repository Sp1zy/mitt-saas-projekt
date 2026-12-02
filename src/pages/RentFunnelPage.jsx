import { useState } from 'react';
import { Link } from 'react-router';
import { LeadDemoGenerator } from '../components/LeadDemoGenerator.jsx';
import { Modal } from '../components/Modal.jsx';
import { PRIMARY_BUTTON_CLASS_NAME, SECONDARY_BUTTON_CLASS_NAME, INPUT_CLASS_NAME } from '../components/formStyles.js';

// Set this once you have a real Stripe Payment Link / Checkout session URL.
// Until then, the pricing CTA falls back to a waitlist email capture modal.
const STRIPE_CHECKOUT_URL = import.meta.env.VITE_STRIPE_CHECKOUT_URL || '';

const INCLUDES = [
    {
        title: 'Hermes Lead-Finder Skill',
        body: 'A drop-in skill that searches any city/niche for local businesses with no website or only a Facebook/Instagram page \u2014 ready to run in your own Hermes/Claude setup.',
        icon: '🔍',
    },
    {
        title: 'Auto-Website Generator Prompts',
        body: 'Battle-tested prompts that turn a business name, city, phone, and rating into a complete, responsive Tailwind landing page in one shot.',
        icon: '⚡',
    },
    {
        title: 'Cold SMS / Email Scripts',
        body: 'Proven 3-sentence outreach templates for SMS and email that reference the owner\u2019s real reviews and city \u2014 no generic spam.',
        icon: '✉️',
    },
    {
        title: 'Setup Guide',
        body: 'Step-by-step walkthrough to wire up your API keys, run your first batch, and start sending demo sites to real local businesses today.',
        icon: '📘',
    },
];

function PlayPlaceholder() {
    return (
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 flex items-center justify-center group cursor-pointer">
            {/* Replace this placeholder with a real <iframe> (YouTube/Loom) or <video> embed. */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.25),transparent_60%)]" />
            <div className="relative flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-105 transition-transform backdrop-blur-sm">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6 4l12 6-12 6V4z" />
                    </svg>
                </div>
                <p className="text-sm text-slate-300 font-medium">Watch the 60-second demo</p>
            </div>
        </div>
    );
}

function WaitlistModal({ isOpen, onClose }) {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        if (!email.trim()) return;
        try {
            const key = 'apexdesk_rent_waitlist';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            existing.push({ email: email.trim(), at: new Date().toISOString() });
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
                    <button onClick={handleClose} className={`${SECONDARY_BUTTON_CLASS_NAME} mt-6`}>
                        Close
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <h3 id="waitlist-modal-title" className="text-xl font-bold text-white mb-2">Join the waitlist</h3>
                    <p className="text-slate-400 text-sm mb-6">
                        Checkout isn't live yet &mdash; drop your email and we'll notify you the second it is.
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
                        className={INPUT_CLASS_NAME}
                    />
                    <button type="submit" className={`${PRIMARY_BUTTON_CLASS_NAME} w-full mt-5`}>
                        Notify Me
                    </button>
                </form>
            )}
        </Modal>
    );
}

export function RentFunnelPage() {
    const [waitlistOpen, setWaitlistOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-violet-500 selection:text-white">
            {/* Minimal top bar */}
            <header className="border-b border-slate-800 sticky top-0 bg-slate-950/80 backdrop-blur-md z-40">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center font-bold text-sm text-white">
                            A
                        </div>
                        <span className="font-extrabold text-lg tracking-tight text-white">ApexDesk</span>
                    </Link>
                    <Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors">
                        &larr; Back to site
                    </Link>
                </div>
            </header>

            {/* HERO */}
            <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs font-semibold mb-8">
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse"></span>
                    The AI Agent Challenge
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 leading-[1.1]">
                    An AI Agent Found Local Businesses <br className="hidden sm:inline" />
                    <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
                        and Built Them Websites. While I Slept.
                    </span>
                </h1>

                <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
                    It finds shops near you with no website, builds each one a page, and writes
                    to the owner. You press send, then you answer the replies.
                </p>
                <p className="text-slate-600 text-xs italic max-w-xl mx-auto mb-10">
                    The results shown below are real sample output from the system. Your own
                    results will depend on your market, outreach volume, and follow-up.
                </p>

                <div className="mb-14">
                    <PlayPlaceholder />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#pricing" className={`${PRIMARY_BUTTON_CLASS_NAME} w-full sm:w-auto text-center`}>
                        Get Instant Access
                    </a>
                    <a href="#examples" className={`${SECONDARY_BUTTON_CLASS_NAME} w-full sm:w-auto text-center`}>
                        See Real Examples First
                    </a>
                </div>
            </section>

            {/* LIVE EXAMPLES */}
            <section id="examples" className="border-t border-slate-900">
                <LeadDemoGenerator />
            </section>

            {/* WHAT'S INSIDE */}
            <section className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-900">
                <div className="text-center mb-16">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
                        What You Get
                    </h2>
                    <p className="text-3xl sm:text-4xl font-extrabold text-white">
                        What's Inside
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {INCLUDES.map((item) => (
                        <div key={item.title} className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-violet-500/40 transition-all">
                            <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center font-bold text-2xl mb-6">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* WHAT YOU WON'T NEED */}
            <section className="max-w-6xl mx-auto px-6 py-16 border-t border-slate-900">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                    {[
                        ['No AI subscription', 'The prompts and skill run on infrastructure you already have.'],
                        ['No tools to learn', 'Everything is handed to you, ready to run.'],
                        ['No design or code', 'The pages come out ready to show an owner.'],
                        ['No hours of manual research', 'The lead-finder skill runs the search for you.'],
                    ].map(([title, body]) => (
                        <div key={title} className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800">
                            <p className="font-bold text-white text-sm mb-2">{title}</p>
                            <p className="text-slate-500 text-xs leading-relaxed">{body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* PRICING */}
            <section id="pricing" className="max-w-xl mx-auto px-6 py-24 border-t border-slate-900">
                <div className="text-center mb-12">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
                        Get Access
                    </h2>
                    <p className="text-3xl sm:text-4xl font-extrabold text-white">
                        One Price. Everything Included.
                    </p>
                </div>

                <div className="p-8 rounded-2xl bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/10 relative">
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                        Starter Access
                    </div>
                    <div className="text-center my-8">
                        <span className="text-5xl font-extrabold text-white">$79</span>
                        <span className="text-slate-400 text-sm block mt-1">One-time payment</span>
                    </div>
                    <ul className="space-y-4 text-sm text-slate-300 mb-8 border-t border-slate-800/80 pt-6">
                        <li className="flex items-center gap-3">
                            <span className="text-violet-400 font-bold">✓</span> Hermes Lead-Finder Skill
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="text-violet-400 font-bold">✓</span> Auto-Website Generator Prompts
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="text-violet-400 font-bold">✓</span> Cold SMS/Email Scripts
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="text-violet-400 font-bold">✓</span> Step-by-step Setup Guide
                        </li>
                        <li className="flex items-center gap-3 text-indigo-300 font-medium">
                            <span className="text-violet-400 font-bold">✓</span> Lifetime updates to the prompts & scripts
                        </li>
                    </ul>
                    {STRIPE_CHECKOUT_URL ? (
                        <a
                            href={STRIPE_CHECKOUT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${PRIMARY_BUTTON_CLASS_NAME} w-full block text-center`}
                        >
                            Get Instant Access &rarr;
                        </a>
                    ) : (
                        <button onClick={() => setWaitlistOpen(true)} className={`${PRIMARY_BUTTON_CLASS_NAME} w-full`}>
                            Join the Waitlist
                        </button>
                    )}
                    <p className="text-[11px] text-center text-slate-500 mt-4">
                        Secure checkout. Instant digital delivery after payment.
                    </p>
                </div>
            </section>

            <footer className="max-w-5xl mx-auto px-6 py-10 border-t border-slate-900 text-center text-xs text-slate-500">
                &copy; {new Date().getFullYear()} ApexDesk LLC. All rights reserved.
            </footer>

            <WaitlistModal isOpen={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
        </div>
    );
}
