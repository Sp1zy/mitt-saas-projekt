import { Link } from 'react-router';
import { STUDIO_EMAIL } from '../data/work.js';

// Shared header, footer and logo mark for the studio pages ("/" and "/work").
// The lead-finder funnel ("/rent") keeps its own minimal header.

// The "apex": a peak resting on a desk line. Same drawing as public/favicon.svg.
export function ApexMark({ className = 'w-7 h-7' }) {
    return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M4 24 L16 6 L28 24 Z" className="fill-ink" />
            <path d="M16 6 L22 15 L19 15 L16 11 L13 15 L10 15 Z" className="fill-accent" />
            <rect x="2" y="26" width="28" height="3" rx="1.5" className="fill-accent" />
        </svg>
    );
}

export function StudioLogo() {
    return (
        <Link to="/" className="flex items-center gap-2" aria-label="ApexDesk home">
            <ApexMark />
            <span className="font-extrabold text-lg tracking-tight text-ink">
                Apex<span className="italic">Desk</span>
            </span>
        </Link>
    );
}

const NAV = [
    { to: '/work', label: 'Work' },
    { to: '/#services', label: 'Services' },
    { to: '/#process', label: 'Process' },
    { to: '/#contact', label: 'Contact' },
];

export function StudioHeader() {
    return (
        <header className="border-b border-ink/10 sticky top-0 bg-cream/90 backdrop-blur-md z-50">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
                <StudioLogo />
                <nav className="flex items-center gap-5 sm:gap-7 text-sm font-semibold text-ink-soft" aria-label="Main">
                    {NAV.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={`hover:text-ink transition-colors ${item.to === '/work' ? '' : 'hidden md:inline'}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        to="/#contact"
                        className="bg-accent hover:bg-accent-dark text-white font-bold px-4 sm:px-5 py-2 rounded-full transition-all whitespace-nowrap"
                    >
                        Get a quote
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export function StudioFooter() {
    return (
        <footer className="bg-cream border-t border-ink/10 py-10 px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-ink-soft">
                <div className="flex items-center gap-3">
                    <StudioLogo />
                    <span className="text-xs">Websites & apps for businesses</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                    <Link to="/work" className="hover:text-ink transition-colors">Our work</Link>
                    <Link to="/rent" className="hover:text-ink transition-colors">Lead-finder system</Link>
                    <Link to="/terms" className="hover:text-ink transition-colors">Terms</Link>
                    <Link to="/privacy" className="hover:text-ink transition-colors">Privacy</Link>
                    <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-ink transition-colors">{STUDIO_EMAIL}</a>
                </div>
                <p className="text-xs text-ink-soft/70">&copy; {new Date().getFullYear()} ApexDesk LLC</p>
            </div>
        </footer>
    );
}
