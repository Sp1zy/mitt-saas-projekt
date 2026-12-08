import { useId } from 'react';
import { Link } from 'react-router';
import { STUDIO_EMAIL } from '../data/work.js';

// Shared header, footer and logo mark for the studio pages ("/" and "/work").
// The lead-finder funnel ("/rent") keeps its own minimal header.

// The ApexDesk mark (circle + circuit lines), traced from the logo. Drawn in currentColor.
// Same drawing as public/favicon.svg. useId keeps the mask/clip ids unique when the mark
// appears more than once on a page.
export function ApexMark({ className = 'w-8 h-8' }) {
    const uid = useId().replace(/:/g, '');
    const maskId = `apx-m-${uid}`;
    const clipId = `apx-c-${uid}`;
    return (
        <svg className={className} viewBox="645 457 640 640" fill="none" aria-hidden="true">
            <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="2000" height="2000">
                    <rect width="2000" height="2000" fill="#fff" />
                    <polygon points="851.5,693.5 1043,885 643,1285 451.5,1093.5" fill="#000" />
                    <polygon points="899,741 997.5,839.5 1397.5,439.5 1299,341" fill="#000" />
                </mask>
                <clipPath id={clipId}>
                    <circle cx="948" cy="790" r="293" />
                </clipPath>
            </defs>
            <g stroke="currentColor" strokeWidth="48">
                <circle cx="948" cy="790" r="269" mask={`url(#${maskId})`} />
                <path d="M756 1000 L1186 570" />
                <path d="M600 975 L885 690 M763 1137 L947 953" clipPath={`url(#${clipId})`} />
            </g>
            <g stroke="currentColor" strokeWidth="43">
                <circle cx="1212" cy="526" r="41.5" />
                <circle cx="916" cy="659" r="41.5" />
                <circle cx="978" cy="922" r="41.5" />
            </g>
        </svg>
    );
}

export function StudioLogo({ tagline = false }) {
    return (
        <Link to="/" className="flex items-center gap-2.5 text-ink" aria-label="ApexDesk home">
            <ApexMark />
            <span className="flex flex-col leading-none">
                <span className="font-bold text-lg tracking-[0.06em]">APEXDESK</span>
                {tagline && <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-ink-soft">NEXT GENERATION WORKFLOWS</span>}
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
                        className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-4 sm:px-5 py-2 rounded-full transition-all whitespace-nowrap"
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
                    <StudioLogo tagline />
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
