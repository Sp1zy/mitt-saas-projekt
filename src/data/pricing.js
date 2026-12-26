// Local prices per currency. These are fixed, rounded price points (not a live exchange rate),
// so a visitor in London sees £29 rather than £22.87 that changes every day.
// USD is the base list and matches the internal price list
// (Sigh Business/apexdesk/outreach/quote-template.md): change both together.
// Add a currency = add a row here (+ its time zones in TZ_CURRENCY below).

export const PRICE_KEYS = ['spark', 'flame', 'apex', 'page', 'gbp', 'logo', 'photos', 'move', 'hour'];

export const CURRENCIES = {
    USD: { label: 'USD $', pre: '$', prices: { spark: 29, flame: 59, apex: 99, page: 49, gbp: 99, logo: 149, photos: 49, move: 149, hour: 49 } },
    GBP: { label: 'GBP £', pre: '£', prices: { spark: 29, flame: 59, apex: 99, page: 49, gbp: 99, logo: 149, photos: 49, move: 149, hour: 49 } },
    EUR: { label: 'EUR €', pre: '€', prices: { spark: 29, flame: 59, apex: 99, page: 49, gbp: 99, logo: 149, photos: 49, move: 149, hour: 49 } },
    SEK: { label: 'SEK kr', post: ' kr', prices: { spark: 299, flame: 599, apex: 999, page: 499, gbp: 999, logo: 1490, photos: 499, move: 1490, hour: 499 } },
    NOK: { label: 'NOK kr', post: ' kr', prices: { spark: 299, flame: 599, apex: 999, page: 499, gbp: 999, logo: 1490, photos: 499, move: 1490, hour: 499 } },
    DKK: { label: 'DKK kr', post: ' kr', prices: { spark: 219, flame: 449, apex: 749, page: 349, gbp: 749, logo: 1095, photos: 349, move: 1095, hour: 349 } },
    AED: { label: 'AED', pre: 'AED ', prices: { spark: 109, flame: 219, apex: 369, page: 179, gbp: 369, logo: 549, photos: 179, move: 549, hour: 179 } },
};

export const DEFAULT_CURRENCY = 'USD';

const EURO_TZ = [
    'Dublin', 'Berlin', 'Paris', 'Madrid', 'Rome', 'Amsterdam', 'Brussels', 'Vienna', 'Helsinki', 'Lisbon', 'Athens',
    'Luxembourg', 'Tallinn', 'Riga', 'Vilnius', 'Bratislava', 'Ljubljana', 'Zagreb', 'Malta', 'Nicosia', 'Monaco',
    'Andorra', 'San_Marino', 'Vatican', 'Busingen',
];
const TZ_CURRENCY = {
    'Europe/London': 'GBP', 'Europe/Belfast': 'GBP', 'Europe/Guernsey': 'GBP', 'Europe/Jersey': 'GBP', 'Europe/Isle_of_Man': 'GBP',
    'Europe/Stockholm': 'SEK', 'Europe/Oslo': 'NOK', 'Arctic/Longyearbyen': 'NOK', 'Europe/Copenhagen': 'DKK',
    'Asia/Dubai': 'AED', 'Atlantic/Canary': 'EUR', 'Atlantic/Madeira': 'EUR', 'Atlantic/Azores': 'EUR',
    ...Object.fromEntries(EURO_TZ.map((c) => [`Europe/${c}`, 'EUR'])),
};

/** Best guess from the visitor's time zone (more reliable than the browser language: many people run en-US everywhere). */
export function detectCurrency() {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        return TZ_CURRENCY[tz] || DEFAULT_CURRENCY;
    } catch {
        return DEFAULT_CURRENCY;
    }
}

/** "£29", "1 490 kr", "AED 109". `suffix` e.g. "/mo" or "/h". */
export function formatPrice(code, key, suffix = '') {
    const c = CURRENCIES[code] || CURRENCIES[DEFAULT_CURRENCY];
    const n = c.prices[key];
    const num = c.post ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : n.toLocaleString('en-US');
    return `${c.pre || ''}${num}${c.post || ''}${suffix}`;
}
