// Small hand-drawn-style accents: inline SVG, no external assets. Used across the home page
// to give the warm/craft-studio redesign some personality (see StudioPage.jsx).
// Every path is a single rough, slightly-wobbly stroke drawn in currentColor so it can be
// recoloured per spot (text-accent, text-forest, text-mustard, ...).

export function Squiggle({ className = 'w-20 h-4 text-accent' }) {
    return (
        <svg className={className} viewBox="0 0 120 20" fill="none" aria-hidden="true">
            <path
                d="M2 14c6-10 12-10 18 0s12 10 18 0 12-10 18 0 12 10 18 0 12-10 18 0 12 10 18 0"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

// A wobbly underline to put under a highlighted word (absolutely positioned by the caller).
export function Underline({ className = 'w-full h-3 text-accent' }) {
    return (
        <svg className={className} viewBox="0 0 200 14" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path
                d="M2 9.5c30-7 60-8 98-6 36 2 66 3 98-2"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
            />
        </svg>
    );
}

// A curved hand-drawn arrow, pointing from the kicker text down/across to the thing it labels.
export function CurlyArrow({ className = 'w-16 h-16 text-forest' }) {
    return (
        <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <path
                d="M8 10c4 28 18 44 40 50 10 2.5 18 1 24-4"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
            />
            <path d="M58 46l16 10-18 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// A loose hand-drawn star burst, used to flag the featured pricing card.
export function Sparkle({ className = 'w-8 h-8 text-mustard' }) {
    return (
        <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path
                d="M20 3c1 7 3 12 6 14.5S34 20 37 20c-7 1-12 3-14.5 6S20 34 20 37c-1-7-3-12-6-14.5S6 20 3 20c7-1 12-3 14.5-6S20 6 20 3Z"
                fill="currentColor"
            />
        </svg>
    );
}

// A simple round "stamp" ring, like a rubber stamp outline, used behind small labels.
export function StampRing({ className = 'w-24 h-24 text-forest' }) {
    return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 6" />
            <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}

// A piece of "washi tape" to pin a polaroid corner, pure CSS box tilted a little.
export function Tape({ className = '' }) {
    return (
        <span
            aria-hidden="true"
            className={`absolute h-6 w-14 bg-mustard/60 border border-black/5 shadow-sm ${className}`}
            style={{ clipPath: 'polygon(4% 0, 100% 2%, 96% 100%, 0 98%)' }}
        />
    );
}
