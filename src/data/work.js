// ApexDesk case studies, shown on the home page (short cards) and on /work (full write-ups).
// Screenshots live in public/work/<id>.jpg (1440x900). Add a project by adding an object here.
//
// Texts are in English (the site's language). `kind` is shown on every card so visitors
// can tell real client work from studio builds:
//   'Client project' built for a client (Northwind is rebranded, the client is under NDA)
//   'Our product'    something we build and sell to many businesses
//   'Concept build'  a full working site made for a business type, used in pitches

export const STUDIO_EMAIL = 'contact@getapexdesk.com';

export const WORK = [
    {
        id: 'dot-and-dapper',
        color: '#f0546a',
        // Customer-facing copy for /work: the result, what it does for the business, who it suits.
        result: "Customers book themselves, day and night, and nothing ever gets double-booked.",
        points: ["Only times that are actually free can be picked", "The customer gets a confirmation and can cancel on their own", "Fewer calls in the middle of a haircut"],
        fits: "Barbers, hairdressers, salons and studios",
        package: 'Booking',
        name: 'Dot & Dapper',
        kind: 'Concept build',
        category: 'Booking system',
        year: '2026',
        tagline: 'Online booking for a barber, with no double bookings, ever.',
        summary:
            'We built a complete booking system for a retro barber in Malmö. The customer picks a service, a barber (or "anyone") and a time that is actually free, and gets a ticket with a private link to view or cancel. The database itself makes sure two people can never book the same chair.',
        built: [
            'Scheduling engine with 15-minute slots, each barber\'s working hours, service length and daylight saving time',
            'Double bookings are stopped by the database: 20 people booking the same time at once gives exactly one booking',
            'Booking flow in Swedish and English, accessible down to 320 px wide phones',
            'Automated tests run on every change, for both the website and the API',
        ],
        stack: ['React', 'TypeScript', 'ASP.NET Core', 'C#', 'SQL Server', 'Docker'],
        live: 'https://sp1zy.github.io/dot-and-dapper/',
        repo: 'https://github.com/Sp1zy/dot-and-dapper',
    },
    {
        id: 'halo-residences',
        color: '#d4b483',
        result: "Let buyers feel the place before they have been there.",
        points: ["Step into every room and see it in daylight, at sunset and in the evening", "Scroll up through the building like in a film", "A separate link for each home to send to interested buyers"],
        fits: "Property developers, estate agents, hotels and event venues",
        name: 'Halo Residences',
        kind: 'Concept build',
        category: 'Cinematic scroll site',
        year: '2026',
        tagline: 'Scroll up a 27-storey tower, lift the roof and step into the penthouse.',
        summary:
            'A launch site for a fictional luxury tower in Malmö, told like a film. As you scroll, the camera flies from the street to the top floor, the roof lifts off and the penthouse becomes a floor plan where every room opens with its own view and details. Built for property developers, hotels and venues that want buyers to feel the place before they visit.',
        built: [
            'Scroll-driven camera flight with a floor counter and chapter captions',
            'Floor plan with clickable rooms that zoom in, fully usable with the keyboard',
            'Home finder for all 93 homes: the tower\'s floor plans, filters, live availability, a tour of every home with the real view for its floor and side, and a shareable link per home',
            'Reusable engine that plays AI-generated footage as frames, with a lighter version for phones',
            'Keeps the subject in frame on every screen shape and respects the reduced motion setting',
        ],
        stack: ['JavaScript', 'Canvas', 'HTML', 'CSS', 'ffmpeg'],
        live: 'https://getapexdesk.com/showcase/halo-residences/',
        repo: 'https://github.com/Sp1zy/mitt-saas-projekt/tree/main/public/showcase/halo-residences',
    },
    {
        id: 'bouquet-studio',
        color: '#f472b6',
        result: "Customers build their own bouquet and see it before they buy.",
        points: ["Pick flowers, vase and colour and see the result right away", "Runs smoothly even on basic phones", "Every shop gets its own colours and logo"],
        fits: "Florists, gift shops and interior shops",
        name: 'Atelier Flora',
        kind: 'Our product',
        category: '3D product configurator',
        year: '2026',
        tagline: 'Florists sell their own bouquets online, built live in 3D.',
        summary:
            'A flower studio in the browser. The customer builds a bouquet stem by stem, picks a vase shape and glaze and sees the result in 3D in real time. One codebase runs many florist brands, so every shop gets its own colours and its own logo.',
        built: [
            'Real-time 3D scene with soft shadows and realistic materials',
            'Flowers, greenery, wrapping and vase are separate layers the customer mixes freely',
            'White label: a new florist brand is one line in a config, not a new build',
            'Built mobile first and runs smoothly even on basic phones',
        ],
        stack: ['React', 'Three.js', 'React Three Fiber', 'Tailwind CSS', 'Vite'],
        live: 'https://3dflowersonhere.netlify.app',
        repo: 'https://github.com/Sp1zy/atelier-flora-3d-configurator',
    },
    {
        id: 'ruyton-store',
        color: '#f59e5b',
        result: "Take orders online without an expensive web shop.",
        points: ["The customer picks items, pays by card and collects in the shop", "The site shows on its own whether the shop is open right now", "The owner updates the product range without help"],
        fits: "Farm shops, delis and bakeries",
        package: 'Grow',
        name: 'Ruyton XI Towns Store',
        kind: 'Concept build',
        category: 'Click and collect shop',
        year: '2026',
        tagline: 'Online ordering for a village shop, with no server of its own.',
        summary:
            'A website for a village shop in Shropshire, England. Customers browse local meat, cheese and bundles from named suppliers, pay through the shop\'s SumUp store and collect in person. The shop gets online orders without paying for its own server.',
        built: [
            'Click and collect flow that hands the basket and card payment over to SumUp',
            'Live status "Open now / Closed, opens …" and an opening hours table that highlights today\'s hours',
            'All products in one data file, so the owner can easily update the range',
            'Warm, editorial feel with shop photos and a mobile menu',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SumUp'],
        live: 'https://sp1zy.github.io/ruytonstore/',
        repo: 'https://github.com/Sp1zy/ruytonstore',
    },
    {
        id: 'munamii-cakery',
        color: '#5fd3c3',
        result: "The customer designs their cake and sees the price right away.",
        points: ["Size, flavour and decoration are drawn as the customer picks", "Orders follow the bakery's own pickup rules", "Fewer calls asking “how much does it cost?”"],
        fits: "Bakeries, patisseries and caterers",
        package: 'Grow',
        name: 'Munamii Cakery',
        kind: 'Concept build',
        category: 'Bakery site and cake builder',
        year: '2026',
        tagline: 'Customers design their own cake and see the price as they build.',
        summary:
            'A website for a small bakery in Malmö. Customers browse the menu, design a party cake with a live picture and price, collect everything in one basket across all pages and send an order for pickup.',
        built: [
            'Cake builder: size, flavour, decoration and text redraw the cake and the price live',
            'One shared basket on every page that recalculates the price on load, so prices can\'t be tampered with',
            'Order form that follows the bakery\'s real pickup rules (2 days\' notice, Tue–Sat)',
            'Fast and light: no framework, no build step, automatically tested',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
        live: 'https://sp1zy.github.io/cakery/',
        repo: 'https://github.com/Sp1zy/cakery',
    },
    {
        id: 'northwind-intranet',
        color: '#a78bfa',
        result: "One place for staff news, documents and questions.",
        points: ["AI assistant that shows where each answer comes from", "Staff publish on their own, no technical skills needed", "In Swedish and English"],
        fits: "Companies with more than ten employees",
        name: 'Northwind Intranet',
        kind: 'Client project',
        category: 'Intranet',
        year: '2026',
        tagline: 'A home for company news, documents and tools, with an AI assistant.',
        summary:
            'An intranet that gives employees one place for news, documents, tools and discussions, with an AI assistant that answers with sources and an admin mode so staff without a technical background can publish safely. We built it for a client; this public version is renamed to the fictional company Northwind.',
        built: [
            'AI assistant that shows its sources, with saved chats you can reopen',
            'Admin mode: staff unlock editing right on the page, with a banner for live changes',
            'Notice board, knowledge base and marketing hub with search, filters and file previews',
            'Swedish and English, light and dark mode, keyboard shortcuts and a guided tour',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
        live: 'https://sp1zy.github.io/northwind/',
        repo: 'https://github.com/Sp1zy/sp1zy.github.io/tree/main/northwind',
    },
    {
        id: 'arkiv',
        color: '#5b8cff',
        result: "Important papers and job photos that only you can open.",
        points: ["Everything is encrypted right on the phone", "Unlock with a PIN or Face ID", "Works without internet"],
        fits: "Tradespeople, freelancers and private individuals",
        name: 'Arkiv',
        kind: 'Our product',
        category: 'Encrypted vault app',
        year: '2026',
        tagline: 'An app for ID documents, contracts and job photos that no one else can read.',
        summary:
            'Secure storage for important documents, photos and videos that installs straight from the browser. Every file is encrypted on the phone with a key that only the owner\'s PIN or Face ID can unlock. No server, no account, and nothing readable is ever stored.',
        built: [
            'AES-256 encryption of every file, thumbnail and file name, right on the device',
            'Face ID unlock via passkeys, plus a decoy PIN that opens a separate vault',
            'Encrypted backups that can be restored on a new phone',
            'Works offline and installs like a normal app',
        ],
        stack: ['JavaScript', 'Web Crypto API', 'WebAuthn', 'IndexedDB', 'PWA'],
        live: 'https://sp1zy.github.io/stash/',
        repo: 'https://github.com/Sp1zy/sp1zy.github.io/tree/main/stash',
    },
];

export function workImage(project) {
    return `/work/${project.id}.jpg`;
}
