// ApexDesk case studies, shown on the home page (short cards) and on /work (full write-ups).
// Screenshots live in public/work/<id>.jpg (1440x900). Add a project by adding an object here.
//
// `kind` is shown on every card so visitors can tell real client work from studio builds:
//   'Client project'  built for a client (Northwind is rebranded, the client is under NDA)
//   'Studio product'  something we build and sell to many businesses
//   'Concept build'   a full working site made for a business type, used in pitches

export const STUDIO_EMAIL = 'contact@getapexdesk.com';

export const WORK = [
    {
        id: 'dot-and-dapper',
        name: 'Dot & Dapper',
        kind: 'Concept build',
        category: 'Booking system',
        year: '2026',
        tagline: 'Online booking for a barbershop, with no double bookings, ever.',
        summary:
            'We built a full booking system for a retro barbershop in Malmö. Customers pick a service, a barber (or "any barber") and a time that is really free, and get a ticket with a private link to view or cancel. The database itself guarantees two people can never book the same chair.',
        built: [
            'Availability engine with 15-minute slots, each barber\'s hours, service length and summer/winter time',
            'Double bookings blocked by the database: 20 people booking the same slot at once gives exactly one booking',
            'Booking flow in English and Swedish, accessible down to 320 px wide phones',
            'Automated tests run on every change, for both the website and the API',
        ],
        stack: ['React', 'TypeScript', 'ASP.NET Core', 'C#', 'SQL Server', 'Docker'],
        live: 'https://sp1zy.github.io/dot-and-dapper/',
        repo: 'https://github.com/Sp1zy/dot-and-dapper',
    },
    {
        id: 'halo-residences',
        name: 'Halo Residences',
        kind: 'Concept build',
        category: 'Cinematic scroll site',
        year: '2026',
        tagline: 'Scroll up a 27-floor tower, lift the roof and walk into the penthouse.',
        summary:
            'A launch site for a fictional luxury tower in Malmö, told like a film. Scrolling flies the camera from the street to the top floor, the roof lifts away, and the penthouse turns into a floor plan where every room opens up with its own view and details. Built for property developers, hotels and venues that want buyers to feel the place before they visit.',
        built: [
            'Scroll-driven camera flight with a live floor counter and chapter captions',
            'Floor plan with room hotspots that zoom into each room, with full keyboard navigation',
            'Floor picker for all 93 homes: a stacking plan of the tower, filters, live availability, a walk-through of every home with the real view for its floor and side, and a shareable link per home',
            'Reusable engine that plays AI-generated footage as image frames, with a lighter set for phones',
            'Keeps the subject in view on any screen shape, and respects reduced-motion settings',
        ],
        stack: ['JavaScript', 'Canvas', 'HTML', 'CSS', 'ffmpeg'],
        live: 'https://getapexdesk.com/showcase/halo-residences/',
        repo: 'https://github.com/Sp1zy/mitt-saas-projekt/tree/main/public/showcase/halo-residences',
    },
    {
        id: 'bouquet-studio',
        name: 'Atelier Flora',
        kind: 'Studio product',
        category: '3D product configurator',
        year: '2026',
        tagline: 'Florists sell custom bouquets online, built live in 3D.',
        summary:
            'A flower studio in the browser. Customers build a bouquet stem by stem, pick a vase shape and glaze, and see the result in real-time 3D. One codebase runs many florist brands, so each shop gets its own colours and logo.',
        built: [
            'Real-time 3D scene with soft shadows and realistic materials',
            'Flowers, greenery, wrapping and vase are separate layers the customer mixes freely',
            'White-label: a new florist brand is a config entry, not a new build',
            'Mobile-first and tuned to stay smooth on mid-range phones',
        ],
        stack: ['React', 'Three.js', 'React Three Fiber', 'Tailwind CSS', 'Vite'],
        live: 'https://3dflowersonhere.netlify.app',
        repo: 'https://github.com/Sp1zy/atelier-flora-3d-configurator',
    },
    {
        id: 'ruyton-store',
        name: 'Ruyton XI Towns Store',
        kind: 'Concept build',
        category: 'Click & collect shop',
        year: '2026',
        tagline: 'Online ordering for a village shop, without a custom backend.',
        summary:
            'A website for a village shop in Shropshire, UK. Customers browse local meat, cheese and bundles from named suppliers, pay through the shop\'s SumUp store and collect in person. The shop gets online orders without paying for a custom backend.',
        built: [
            'Click & collect flow that hands the basket and card payment to SumUp',
            'Live "Open now / Closed, opens …" status and an opening-hours table that highlights today',
            'Products in one data file, so the owner\'s range is easy to update',
            'Warm editorial look with shopfront photography and a mobile menu',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SumUp'],
        live: 'https://sp1zy.github.io/ruytonstore/',
        repo: 'https://github.com/Sp1zy/ruytonstore',
    },
    {
        id: 'munamii-cakery',
        name: 'Munamii Cakery',
        kind: 'Concept build',
        category: 'Bakery site & cake builder',
        year: '2026',
        tagline: 'Customers design their own cake and see the price as they go.',
        summary:
            'A website for a small bakery in Malmö. Customers browse the menu, design a celebration cake with a live drawing and price, keep everything in one bag across pages, and send an order request for pickup.',
        built: [
            'Cake builder: size, flavour, finish and message redraw the cake and the price live',
            'A shared bag on every page that re-prices on load, so prices can\'t be tampered with',
            'Order form that follows the bakery\'s real pickup rules (2 days\' notice, Tue–Sat)',
            'Fast and light: no framework, no build step, tested automatically',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
        live: 'https://sp1zy.github.io/cakery/',
        repo: 'https://github.com/Sp1zy/cakery',
    },
    {
        id: 'northwind-intranet',
        name: 'Northwind Intranet',
        kind: 'Client project',
        category: 'Company intranet',
        year: '2026',
        tagline: 'One home for a company\'s news, documents and tools, with an AI assistant.',
        summary:
            'A company intranet that gives employees one place for news, documents, tools and discussions, with an AI assistant that answers from cited sources and an Admin Mode so non-technical staff can publish safely. We built it for a client; this public version is rebranded as the fictional company Northwind.',
        built: [
            'AI assistant that shows its sources, with saved chats you can reopen',
            'Admin Mode: staff unlock editing in place, with a live-changes banner',
            'Bulletin board, knowledge hub and marketing hub with search, filters and file previews',
            'English and Swedish, light and dark mode, keyboard shortcuts and a guided tour',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
        live: 'https://sp1zy.github.io/northwind/',
        repo: 'https://github.com/Sp1zy/sp1zy.github.io/tree/main/northwind',
    },
    {
        id: 'arkiv',
        name: 'Arkiv',
        kind: 'Studio product',
        category: 'Encrypted vault app',
        year: '2026',
        tagline: 'An app for IDs, contracts and work photos that nobody else can read.',
        summary:
            'Secure storage for important documents, photos and videos that installs straight from the browser. Every file is encrypted on the phone with a key only the owner\'s PIN or Face ID can unlock. No server, no account, and nothing readable is ever stored.',
        built: [
            'AES-256 encryption of every file, thumbnail and file name, done on the device',
            'Face ID unlock through passkeys, plus a decoy PIN that opens a separate vault',
            'Encrypted backups that restore on a new phone',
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
