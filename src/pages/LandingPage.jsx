import { useState } from 'react';
import { Link } from 'react-router';
import { STRIPE_PORTAL_URL } from '../constants.js';
import DevPortfolioGrid from '../DevPortfolio';
import { LeadDemoGenerator } from '../components/LeadDemoGenerator.jsx';


export function LandingPage() {
    const [openFaq, setOpenFaq] = useState(null);


    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };


    const faqs = [
        {
            q: 'How fast do requests actually get completed?',
            a: 'Instead of promising an entire complex web app in 2 days, we work in continuous 48-hour development sprints. Smaller tasks (like bug fixes or UI updates) often finish in 24–48 hours, while larger features are delivered in steady 2-day functional milestones.'
        },
        {
            q: 'How does the subscription "Pause" feature work?',
            a: 'If you only have 12 days of work needed this month, click Pause in your dashboard. Your subscription stops immediately, and your remaining 18 days stay locked in your account balance to use whenever you\'re ready.'
        },
        {
            q: 'What is the difference between a 2-Week Sprint and a Monthly Subscription?',
            a: 'The 2-Week Sprint ($1,490) is a one-time payment for short-term projects with no recurring billing. The Monthly Subscription ($2,490/mo) is a recurring plan designed for ongoing dev needs with full pause/cancel flexibility.'
        },
        {
            q: 'Who owns the code and design files?',
            a: 'You hold 100% ownership of all source code, GitHub repositories, and design assets as soon as work is delivered.'
        }
    ];

    const features = [
        {
            n: '1',
            title: 'Continuous 48-Hour Sprint Updates',
            body: 'We break your feature roadmap into manageable 48-hour development sprints. Track steady, functional progress every two business days.',
        },
        {
            n: '2',
            title: 'Predictable Flat Rates',
            body: 'No billable hour tracking, surprise invoices, or scope negotiations. Choose a fixed 2-week sprint or a flexible monthly subscription.',
        },
        {
            n: '3',
            title: 'Unlimited Requests & Revisions',
            body: 'Add as many tasks to your Trello/Slack queue as you need. We work through them sequentially and iterate until you are 100% satisfied.',
        },
        {
            n: '4',
            title: '100% IP & Code Ownership',
            body: 'You retain full legal ownership of all source code, Figma design files, and repositories from day one.',
        },
    ];

    const steps = [
        { n: '1', title: 'Subscribe & Submit', body: 'Create tasks in your private Trello/Slack queue.' },
        { n: '2', title: '48-Hour Development Sprints', body: 'Your dedicated developer ships code updates every 2 business days.' },
        { n: '3', title: 'Review & Deploy', body: 'Approve the build or request instant revisions until production-ready.' },
    ];

    const plans = [
        {
            name: '2-Week Sprint Pass',
            price: '$1,490',
            terms: 'USD / one-time',
            bestFor: 'Single landing pages, MVP builds, or clearing emergency bug backlogs.',
            features: ['1 active request at a time', 'Continuous 48h sprint updates', 'Dedicated frontend/full-stack dev', 'Zero recurring commitment'],
            cta: 'Book Sprint Pass',
            href: 'https://checkout.revolut.com/pay/615a0401-a863-43d0-8ea2-52b7941ecfd9',
            featured: false,
        },
        {
            name: 'Monthly Standard',
            price: '$2,490',
            terms: 'USD / month',
            bestFor: 'Ongoing web app features, continuous maintenance, and agency overflow.',
            features: ['1 active request at a time', 'Average 48h progress updates', 'Dedicated developer & UI designer', 'Pause or cancel anytime (unused days roll over)'],
            cta: 'Start Monthly Standard',
            href: 'https://checkout.revolut.com/pay/4f605bd8-f473-4f5c-955b-3ade898e5ffd',
            featured: true,
        },
        {
            name: 'Monthly Pro',
            price: '$3,990',
            terms: 'USD / month',
            bestFor: 'Complex SaaS apps, multi-developer projects, and high-velocity agencies.',
            features: ['2 active requests at a time', 'Priority daily updates', 'Senior tech lead & designer', 'Dedicated Slack channel', 'Pause or cancel anytime'],
            cta: 'Start Monthly Pro',
            href: 'https://checkout.revolut.com/pay/f49a98fa-4a9f-490a-80b3-51e612f829bf',
            featured: false,
        },
    ];

    return (
        <div className="min-h-screen bg-cream text-ink font-display antialiased">
            {/* 1. NAVIGATION BAR */}
            <header className="border-b border-ink/10 sticky top-0 bg-cream/90 backdrop-blur-md z-50">
                <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="font-extrabold text-2xl tracking-tight text-ink">Apex</span>
                        <span className="font-extrabold text-2xl tracking-tight text-ink italic">Desk</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-ink-soft">
                        <a href="#lead-finder" className="hover:text-ink transition-colors">Live Examples</a>
                        <a href="#features" className="hover:text-ink transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-ink transition-colors">How It Works</a>
                        <a href="#pricing" className="hover:text-ink transition-colors">Pricing</a>
                        <a href="#faq" className="hover:text-ink transition-colors">FAQ</a>
                    </nav>

                    <div className="flex items-center gap-6">
                        <Link
                            to="/rent"
                            className="hidden sm:inline-block text-sm font-bold text-ink border-b-2 border-accent pb-0.5"
                        >
                            Get the System
                        </Link>
                        <Link
                            to="/dashboard"
                            className="bg-accent hover:bg-accent-dark text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all"
                        >
                            Client Login
                        </Link>
                    </div>
                </div>
            </header>

            {/* 2. HERO SECTION */}
            <section className="max-w-4xl mx-auto px-6 pt-20 pb-16">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-ink leading-[1.05] mb-8">
                    An AI agent found local businesses and built them websites<span className="text-accent">.</span>
                </h1>

                <p className="text-ink-soft text-lg sm:text-xl max-w-2xl leading-relaxed mb-10">
                    It finds local shops with no website (or just a Facebook/Instagram page),
                    builds each one a ready-to-sell demo site, and writes the outreach message.
                    See 5 real examples below, then get the full system.
                </p>

                <div className="flex flex-wrap items-center gap-6 mb-16">
                    <Link to="/rent" className="bg-accent hover:bg-accent-dark text-white font-bold px-7 py-4 rounded-full transition-all">
                        Get the AI Lead-Finder System
                    </Link>
                    <a href="#lead-finder" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                        See real examples
                    </a>
                </div>

                <div className="pt-8 border-t border-ink/15">
                    <p className="text-xs font-bold uppercase tracking-widest text-ink-soft/60 mb-6">
                        Technologies We Master
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-ink-soft">
                        {['React', 'Node.js', 'Tailwind', 'Webflow', 'C#', 'PostgreSQL'].map((tech) => (
                            <span key={tech} className="px-3.5 py-1.5 rounded-full border border-ink/15 bg-cream-soft">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 2.5. LEAD FINDER DEMO */}
            <LeadDemoGenerator />

            {/* 3. VALUE PROPOSITIONS */}
            <section id="features" className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Why ApexDesk</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mb-12">
                        Engineered for speed, predictability, and full control
                    </h2>
                    <div className="border-t border-ink/15">
                        {features.map((f) => (
                            <div key={f.title} className="py-8 border-b border-ink/15 flex gap-6 items-start">
                                <span className="text-4xl sm:text-5xl font-extrabold text-accent leading-none shrink-0 w-10">
                                    {f.n}
                                </span>
                                <div>
                                    <h3 className="text-xl font-bold text-ink mb-2">{f.title}</h3>
                                    <p className="text-ink-soft leading-relaxed">{f.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. HOW IT WORKS */}
            <section id="how-it-works" className="bg-panel-dark py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Simple Process</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-cream mb-12">
                        How ApexDesk Works
                    </h2>
                    <div className="border-t border-white/15">
                        {steps.map((s) => (
                            <div key={s.title} className="py-8 border-b border-white/15 flex gap-6 items-start">
                                <span className="text-4xl sm:text-5xl font-extrabold text-accent leading-none shrink-0 w-10">
                                    {s.n}
                                </span>
                                <div>
                                    <h3 className="text-xl font-bold text-cream mb-2">{s.title}</h3>
                                    <p className="text-white/50 leading-relaxed">{s.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4.5. PORTFOLIO SHOWCASE */}
            <section id="portfolio" className="bg-panel-black py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Meet our Developers</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-cream mb-16">
                        Pre-vetted Senior Engineers Ready to Join Your Team
                    </h2>

                    <DevPortfolioGrid />
                </div>
            </section>

            {/* 5. PRICING SECTION */}
            <section id="pricing" className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Transparent Investment</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mb-12">
                        Choose the plan that fits your execution pace
                    </h2>

                    <div className="border-t border-ink/15">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`py-8 border-b border-ink/15 ${plan.featured ? 'border-l-2 border-l-accent pl-6 -ml-6' : ''}`}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <p className="text-ink font-bold text-lg">{plan.name}</p>
                                            {plan.featured && (
                                                <span className="text-accent text-[11px] font-bold uppercase tracking-wider">Most Popular</span>
                                            )}
                                        </div>
                                        <p className="text-ink-soft text-sm mb-3 max-w-md">{plan.bestFor}</p>
                                        <p className="mb-3">
                                            <span className="text-3xl font-extrabold text-ink">{plan.price}</span>
                                            <span className="text-ink-soft text-sm ml-2">{plan.terms}</span>
                                        </p>
                                        <ul className="space-y-1">
                                            {plan.features.map((feat) => (
                                                <li key={feat} className="text-ink-soft text-sm">{feat}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <a
                                        href={plan.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`font-semibold px-6 py-3 rounded-full transition-all shrink-0 ${
                                            plan.featured
                                                ? 'bg-accent hover:bg-accent-dark text-white'
                                                : 'border border-ink/25 hover:border-ink/50 text-ink'
                                        }`}
                                    >
                                        {plan.cta}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CONTACT SECTION */}
            <section id="contact" className="bg-panel-black py-24 px-6">
                <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Get In Touch</p>
                        <h3 className="text-3xl font-extrabold text-cream mb-4">
                            Have questions before subscribing?
                        </h3>
                        <p className="text-white/50 text-sm mb-8">
                            Let's discuss your project scope, developer availability, or custom feature requirements.
                        </p>
                        <div className="mb-10">
                            <span className="text-xs text-white/40 block mb-1">Email Us</span>
                            <a href="mailto:contact@getapexdesk.com" className="text-cream font-semibold hover:text-accent transition-colors">
                                contact@getapexdesk.com
                            </a>
                        </div>
                        <div className="border-l-2 border-accent/60 pl-6">
                            <p className="font-bold text-cream mb-3">What happens next?</p>
                            <ol className="space-y-2 text-sm text-white/50">
                                <li>1. We review your project requirements and technical scope.</li>
                                <li>2. Match you with a dedicated senior full-stack developer.</li>
                                <li>3. Start shipping your first feature updates within 48 hours.</li>
                            </ol>
                        </div>
                    </div>

                    <form className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-white/50 mb-1">Full Name *</label>
                                <input type="text" required placeholder="Alex Morgan" className="w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-white/50 mb-1">Email Address *</label>
                                <input type="email" required placeholder="alex@company.com" className="w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-white/50 mb-1">Website or Project URL</label>
                            <input type="url" placeholder="https://yourcompany.com" className="w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-white/50 mb-1">Message / Scope Overview *</label>
                            <textarea rows={4} required placeholder="Tell us about the features or app you want built..." className="w-full bg-black/40 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-full transition-all">
                            Send Message
                        </button>
                        <p className="text-[11px] text-center text-white/30 mt-2">
                            We usually respond within 12-24 hours on business days.
                        </p>
                    </form>
                </div>
            </section>

            {/* 7. FREQUENTLY ASKED QUESTIONS */}
            <section id="faq" className="bg-cream py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Clear Answers</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mb-12">
                        Frequently Asked Questions
                    </h2>

                    <div className="border-t border-ink/15">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border-b border-ink/15">
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full py-6 flex items-center justify-between text-left"
                                >
                                    <span className="text-lg font-bold text-ink pr-4">{faq.q}</span>
                                    <span className="text-accent text-xl font-bold shrink-0">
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

            {/* 8. FOOTER */}
            <footer className="border-t border-ink/10 bg-cream py-12 px-6">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="font-extrabold text-ink">Apex</span>
                        <span className="font-extrabold text-ink italic">Desk</span>
                        <span className="text-ink-soft font-normal">LLC</span>
                    </Link>

                    <div className="flex flex-wrap gap-6 text-xs sm:text-sm text-ink-soft">
                        <Link to="/terms" className="hover:text-ink transition-colors">Terms of Service</Link>
                        <Link to="/privacy" className="hover:text-ink transition-colors">Privacy Policy</Link>
                        <a href={STRIPE_PORTAL_URL} target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">Manage Subscription</a>
                    </div>

                    <p className="text-xs text-ink-soft/70">
                        © 2026 ApexDesk LLC. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
