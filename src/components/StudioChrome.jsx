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

// compact: on phones only the mark shows (the home header needs the room for the chapter pill).
export function StudioLogo({ tagline = false, compact = false }) {
    return (
        <Link to="/" className="flex items-center gap-2.5 text-ink shrink-0" aria-label="ApexDesk home">
            <ApexMark />
            <span className={`flex-col leading-none ${compact ? 'hidden sm:flex' : 'flex'}`}>
                <span className="font-serif font-semibold text-lg tracking-[0.02em]">APEXDESK</span>
                {tagline && <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-ink-soft">WEBSITES FOR LOCAL BUSINESSES</span>}
            </span>
        </Link>
    );
}

// `phone: true` = the one link that stays visible on small screens.
const NAV = [
    { to: '/#priser', label: 'Pricing', phone: true },
    { to: '/work', label: 'Work' },
    { to: '/content', label: 'Video' },
    { to: '/#services', label: 'Services' },
    { to: '/#contact', label: 'Contact' },
];

// On the home page the header is part of the scroll story. Pass `chapter` (label of the
// chapter in view) and `chapterNo` ("02") to show the small chapter pill, like the CV's
// "cv: intro", and `scrolled` (transparent at the very top, blurred band once the page
// moves). Other pages pass nothing and keep the plain blurred band.
export function StudioHeader({ chapter, chapterNo, scrolled = true }) {
    const story = chapter !== undefined;
    return (
        <header
            className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
                scrolled ? 'bg-cream/80 backdrop-blur-md border-ink/10' : 'bg-transparent border-transparent'
            }`}
        >
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                    <StudioLogo compact={story} />
                    {story && (
                        <span
                            className="flex items-center gap-2 h-8 rounded-full border border-ink/15 bg-ink/[0.04] pl-2.5 pr-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap"
                            aria-hidden="true"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
                            <span key={chapter} className="flex gap-1.5 animate-pill-in">
                                {chapterNo && <span className="text-muted">{chapterNo} /</span>}
                                <span className="text-ink">{chapter}</span>
                            </span>
                        </span>
                    )}
                </div>
                <nav className="flex items-center gap-5 sm:gap-7 text-sm font-semibold text-ink-soft" aria-label="Main menu">
                    {NAV.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={`hover:text-ink transition-colors ${
                                !item.phone ? 'hidden md:inline' : story ? 'hidden sm:inline' : ''
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        to="/#contact"
                        className="bg-accent hover:bg-accent-dark text-on-accent font-bold px-4 sm:px-5 py-2 rounded-full transition-all whitespace-nowrap"
                    >
                        Get started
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
                    <Link to="/content" className="hover:text-ink transition-colors">Video &amp; content</Link>
                    <a href="https://www.instagram.com/getapexdesk/" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">Instagram</a>
                    <Link to="/terms" className="hover:text-ink transition-colors">Terms</Link>
                    <Link to="/privacy" className="hover:text-ink transition-colors">Privacy</Link>
                    <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-ink transition-colors">{STUDIO_EMAIL}</a>
                </div>
                <p className="text-xs text-ink-soft/70">
                    {/* Add the org number here once the enskild firma is registered. /rent and
                        office.getapexdesk.com still work, they are just not linked for customers. */}
                    &copy; {new Date().getFullYear()} ApexDesk · Christian Stråhle, Malmö
                </p>
            </div>
        </footer>
    );
}
