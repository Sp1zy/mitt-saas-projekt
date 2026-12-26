import { useEffect, useState } from 'react';
import { CURRENCIES, detectCurrency } from '../data/pricing.js';

// The visitor's currency: their own pick (saved) wins, otherwise a guess from their time zone.
const KEY = 'apexdesk-currency-v1';

export function useCurrency() {
    const [currency, setCurrency] = useState(() => {
        try {
            const saved = localStorage.getItem(KEY);
            if (saved && CURRENCIES[saved]) return saved;
        } catch { /* private mode: fall through */ }
        return detectCurrency();
    });

    function choose(code) {
        if (!CURRENCIES[code]) return;
        setCurrency(code);
        try { localStorage.setItem(KEY, code); } catch { /* ignore */ }
    }

    // Keep several mounted users of the hook (and other tabs) in sync.
    useEffect(() => {
        const onStorage = (e) => { if (e.key === KEY && CURRENCIES[e.newValue]) setCurrency(e.newValue); };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    return [currency, choose];
}
