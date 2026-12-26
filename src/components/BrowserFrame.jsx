// A screenshot inside a frame. Plain browser-window chrome by default; pass `polaroid` for the
// tilted, hand-pinned photo look used on the home page (thick paper border + caption strip).
export function BrowserFrame({ src, alt, url, eager = false, className = '', polaroid = false, caption, rotate = 0 }) {
    if (polaroid) {
        return (
            <div
                className={`polaroid rounded-sm p-3 pb-5 ${className}`}
                style={{ transform: `rotate(${rotate}deg)` }}
            >
                <div className="overflow-hidden rounded-[2px] border border-ink/10">
                    <img
                        src={src}
                        alt={alt}
                        width="1440"
                        height="900"
                        loading={eager ? 'eager' : 'lazy'}
                        className="block w-full aspect-[16/10] object-cover object-top"
                    />
                </div>
                {caption && (
                    <p className="mt-3 text-center font-serif italic text-ink-soft text-sm">{caption}</p>
                )}
            </div>
        );
    }
    return (
        <div className={`rounded-xl overflow-hidden border border-ink/15 bg-white shadow-[0_18px_40px_-24px_rgba(43,35,24,0.45)] ${className}`}>
            <div className="flex items-center gap-1.5 px-3 h-7 bg-cream-soft border-b border-ink/10">
                <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
                {url && <span className="ml-3 truncate text-[10px] font-medium text-muted">{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>}
            </div>
            <img
                src={src}
                alt={alt}
                width="1440"
                height="900"
                loading={eager ? 'eager' : 'lazy'}
                className="block w-full aspect-[16/10] object-cover object-top"
            />
        </div>
    );
}
