import { useEffect } from 'react';
import { useLocation } from 'react-router';

// react-router does not scroll to #anchors on navigation. This does: to the
// element named in the hash, or to the top of the page when there is none.
export function useScrollToHash() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
            return;
        }
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) target.scrollIntoView();
    }, [pathname, hash]);
}
