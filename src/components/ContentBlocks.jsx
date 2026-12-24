import { useRef, useState } from 'react';
import { BEFORE_AFTER, REELS, contentMedia, whatsappLink } from '../data/content.js';

// Building blocks for ApexDesk Content: used by /content (ContentPage.jsx) and the home page teaser.

export function IgIcon({ className = 'w-[18px] h-[18px]' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
    );
}

function SoundIcon({ on }) {
    return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none" />
            {on ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
        </svg>
    );
}

export function WhatsAppIcon({ className = 'w-[18px] h-[18px]' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
            <path d="M9 8.6c.2-.4.5-.5.8-.5h.4l.9 2-.6.8c.4 1 1.3 1.9 2.4 2.4l.8-.6 2 .9v.4c0 .3-.1.6-.5.8-.6.4-1.5.5-2.5 0a8 8 0 0 1-3.7-3.7c-.5-1-.4-1.9 0-2.5z" fill="currentColor" stroke="none" />
        </svg>
    );
}

// The blinking red "recording" dot: the one accent colour of the content pages.
export function RecDot({ className = '' }) {
    return <span className={`rec-dot ${className}`} aria-hidden="true" />;
}

// "Message us on WhatsApp" button (opens WhatsApp with a short message filled in). `light` = white fill.
export function WhatsAppButton({ children = 'Message us on WhatsApp', light = true, className = '' }) {
    return (
        <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2.5 font-bold px-7 py-4 rounded-full transition-all ${
                light ? 'bg-accent hover:bg-accent-dark text-on-accent' : 'border border-ink/25 text-ink hover:border-accent hover:bg-ink/[0.06]'
            } ${className}`}
        >
            <WhatsAppIcon />
            {children}
        </a>
    );
}

// A phone with a 9:16 video inside. Extra children (sound button) sit on top of the screen.
export function PhoneFrame({ className = 'w-[260px] sm:w-[290px]', children, ...video }) {
    return (
        <div className={`relative aspect-[9/16] rounded-[38px] p-[9px] bg-[#0b0f10] border border-white/15 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9),inset_0_0_0_2px_#1b2427] ${className}`}>
            <video className="w-full h-full object-cover rounded-[30px] bg-black" playsInline {...video} />
            <span className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[74px] h-5 rounded-full bg-black" aria-hidden="true" />
            {children}
        </div>
    );
}

// Before/after: same Sigh ad, DIY vs ours. One button plays both from the start; sound on one side at a time.
// `compact` = smaller phones and no point lists (home page teaser).
export function BeforeAfter({ compact = false }) {
    const diyRef = useRef(null);
    const proRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [sound, setSound] = useState(null); // 'diy' | 'pro' | null

    // If the browser refuses sound without a tap, play muted instead of not at all.
    const safePlay = (v) => v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });

    function setBoth(on) {
        const vids = [diyRef.current, proRef.current];
        setPlaying(on);
        if (on) vids.forEach((v) => { v.currentTime = 0; safePlay(v); });
        else vids.forEach((v) => v.pause());
    }

    function toggleSound(side) {
        const next = sound === side ? null : side;
        setSound(next);
        diyRef.current.muted = next !== 'diy';
        proRef.current.muted = next !== 'pro';
        if (next && !playing) setBoth(true);
    }

    const phone = compact ? 'w-[150px] sm:w-[190px] lg:w-[200px]' : 'w-[250px] sm:w-[290px]';
    const side = (key, ref, media, label, points) => (
        <div className="flex flex-col items-center gap-5">
            <p className={`h-5 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] ${key === 'pro' ? 'text-ink' : 'text-muted'}`}>
                {key === 'pro' && <RecDot />}
                {label}
            </p>
            <PhoneFrame ref={ref} className={phone} src={contentMedia(media.video)} poster={contentMedia(media.poster)} muted loop preload="metadata">
                <button
                    type="button"
                    onClick={() => toggleSound(key)}
                    aria-pressed={sound === key}
                    aria-label={`Sound for the ${label.toLowerCase()} version`}
                    className="absolute right-4 bottom-4 w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm text-white grid place-items-center"
                >
                    <SoundIcon on={sound === key} />
                </button>
            </PhoneFrame>
            {!compact && (
                <ul className="w-full max-w-[290px] text-sm">
                    {points.map((p) => (
                        <li key={p} className={`flex gap-2.5 py-2.5 border-b border-ink/10 ${key === 'pro' ? 'text-ink' : 'text-ink-soft'}`}>
                            <span className={`w-3.5 shrink-0 ${key === 'pro' ? 'text-ink' : 'text-muted'}`} aria-hidden="true">{key === 'pro' ? '✓' : '–'}</span>
                            {p}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

    return (
        <div className={`grid items-center ${compact ? 'grid-cols-2 gap-x-4 gap-y-6' : 'grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-8'}`}>
            {side('diy', diyRef, BEFORE_AFTER.diy, 'Do it yourself', BEFORE_AFTER.diyPoints)}
            <div className={`flex items-center justify-center gap-4 ${compact ? 'col-span-2 order-last' : 'md:flex-col'}`}>
                {!compact && <span className="w-16 h-16 rounded-full border border-ink/15 grid place-items-center font-bold text-ink-soft">vs</span>}
                <button
                    type="button"
                    onClick={() => setBoth(!playing)}
                    className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-dark text-on-accent font-bold px-6 py-3.5 rounded-full transition-all"
                >
                    {!playing && (
                        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
                    )}
                    {playing ? 'Pause' : 'Play both'}
                </button>
            </div>
            {side('pro', proRef, BEFORE_AFTER.pro, 'With ApexDesk', BEFORE_AFTER.proPoints)}
        </div>
    );
}

// Grid of finished videos: tap one to play it with sound, tap again to pause.
export function ReelGrid() {
    const refs = useRef([]);
    const [current, setCurrent] = useState(null);

    function toggle(i) {
        refs.current.forEach((v) => v && v.pause());
        if (current === i) { setCurrent(null); return; }
        const v = refs.current[i];
        v.muted = false;
        v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
        setCurrent(i);
    }

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {REELS.map((r, i) => (
                <button
                    key={r.video}
                    type="button"
                    onClick={() => toggle(i)}
                    aria-pressed={current === i}
                    aria-label={`Play ${r.title}`}
                    className="reveal group relative block aspect-[9/16] rounded-2xl overflow-hidden border border-ink/10 bg-black text-left"
                    style={{ transitionDelay: `${i * 80}ms` }}
                >
                    <video
                        ref={(el) => (refs.current[i] = el)}
                        src={contentMedia(r.video)}
                        poster={contentMedia(r.poster)}
                        muted
                        loop
                        playsInline
                        preload="none"
                        className="w-full h-full object-cover"
                    />
                    <span className={`absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold tracking-[0.15em] ${current === i ? 'text-[var(--color-rec)]' : 'text-white'}`}>
                        <RecDot className="!w-1.5 !h-1.5" />
                        {current === i ? 'PLAYING' : 'PLAY'}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-black/85 to-transparent text-sm">
                        <b className="block text-white">{r.title}</b>
                        <span className="text-ink-soft">{r.meta}</span>
                    </span>
                </button>
            ))}
        </div>
    );
}
