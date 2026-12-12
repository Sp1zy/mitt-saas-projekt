import { useEffect, useRef, useState } from 'react';

// Scroll-story engine for the home page (same idea as the CV page):
//   - the chapter whose [data-chapter] element crosses the middle of the viewport
//     becomes the current chapter (shown in the header pill and the side dots);
//   - every .reveal element gets the class "in" the first time it scrolls into view;
//   - a fixed progress bar (progressRef) is scaled to how far the page is scrolled;
//   - `scrolled` turns true after the first few pixels (header gets its blurred band);
//   - parallaxRef (optional) slowly drifts/rotates the hero logo mark.
// Everything only touches opacity/transform, so the page height never changes.
// Under prefers-reduced-motion the CSS shows .reveal at once and the parallax is skipped.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useScrollStory(firstChapter) {
    const [chapter, setChapter] = useState(firstChapter);
    const [scrolled, setScrolled] = useState(false);
    const progressRef = useRef(null);
    const parallaxRef = useRef(null);

    useEffect(() => {
        const chapters = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setChapter(e.target.dataset.chapter)),
            { rootMargin: '-45% 0px -50% 0px' },
        );
        document.querySelectorAll('[data-chapter]').forEach((el) => chapters.observe(el));

        const reveal = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in');
                        reveal.unobserve(e.target);
                    }
                }),
            { rootMargin: '0px 0px -8% 0px' },
        );
        document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

        let ticking = false;
        const update = () => {
            ticking = false;
            const y = window.scrollY;
            setScrolled(y > 12);
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
            const mark = parallaxRef.current;
            if (mark && !reducedMotion() && y < window.innerHeight * 1.5) {
                mark.style.transform = `translate3d(0, ${y * 0.18}px, 0) rotate(${y * 0.04}deg)`;
            }
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', update);
        update();

        return () => {
            chapters.disconnect();
            reveal.disconnect();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', update);
        };
    }, []);

    return { chapter, scrolled, progressRef, parallaxRef };
}

// Index of the [data-step] child of `containerRef` that sits in the middle band of
// the viewport. Drives the sticky visuals in the services and process chapters.
export function useActiveStep(containerRef) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const root = containerRef.current;
        if (!root) return undefined;
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.step))),
            { rootMargin: '-40% 0px -55% 0px' },
        );
        root.querySelectorAll('[data-step]').forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [containerRef]);

    return active;
}
