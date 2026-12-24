// ApexDesk case studies, shown on the home page (short cards) and on /work (full write-ups).
// Screenshots live in public/work/<id>.jpg (1440x900). Add a project by adding an object here.
//
// Texts are in Swedish (the site's language). `kind` is shown on every card so visitors
// can tell real client work from studio builds:
//   'Kundprojekt'    built for a client (Northwind is rebranded, the client is under NDA)
//   'Egen produkt'   something we build and sell to many businesses
//   'Konceptbygge'   a full working site made for a business type, used in pitches

export const STUDIO_EMAIL = 'contact@getapexdesk.com';

export const WORK = [
    {
        id: 'dot-and-dapper',
        color: '#f0546a',
        // Customer-facing copy for /work: the result, what it does for the business, who it suits.
        result: "Kunderna bokar själva, dygnet runt, och det blir aldrig dubbelbokat.",
        points: ["Bara tider som verkligen är lediga går att välja", "Kunden får en bekräftelse och kan avboka själv", "Färre samtal mitt i en klippning"],
        fits: "Barberare, frisörer, salonger och studios",
        package: 'Boka',
        name: 'Dot & Dapper',
        kind: 'Konceptbygge',
        category: 'Bokningssystem',
        year: '2026',
        tagline: 'Onlinebokning för en barberare, utan dubbelbokningar, någonsin.',
        summary:
            'Vi byggde ett komplett bokningssystem för en retrobarberare i Malmö. Kunden väljer tjänst, barberare (eller "vem som helst") och en tid som verkligen är ledig, och får en biljett med en privat länk för att se eller avboka. Databasen själv garanterar att två personer aldrig kan boka samma stol.',
        built: [
            'Tidsmotor med 15-minuterspass, varje barberares arbetstider, tjänstens längd och sommar-/vintertid',
            'Dubbelbokningar stoppas av databasen: 20 personer som bokar samma tid samtidigt ger exakt en bokning',
            'Bokningsflöde på svenska och engelska, tillgängligt ner till 320 px breda mobiler',
            'Automatiska tester körs vid varje ändring, för både hemsidan och API:et',
        ],
        stack: ['React', 'TypeScript', 'ASP.NET Core', 'C#', 'SQL Server', 'Docker'],
        live: 'https://sp1zy.github.io/dot-and-dapper/',
        repo: 'https://github.com/Sp1zy/dot-and-dapper',
    },
    {
        id: 'halo-residences',
        color: '#d4b483',
        result: "Låt köparna känna platsen innan de har varit där.",
        points: ["Kliv in i varje rum och se det i dagsljus, i solnedgång och på kvällen", "Scrolla upp genom huset som i en film", "En egen länk per bostad att skicka till intressenter"],
        fits: "Fastighetsutvecklare, mäklare, hotell och eventlokaler",
        name: 'Halo Residences',
        kind: 'Konceptbygge',
        category: 'Filmisk scrollsida',
        year: '2026',
        tagline: 'Scrolla upp i ett 27 våningar högt torn, lyft taket och kliv in i takvåningen.',
        summary:
            'En lanseringssida för ett fiktivt lyxtorn i Malmö, berättad som en film. När du scrollar flyger kameran från gatan till översta våningen, taket lyfts bort och takvåningen blir en planritning där varje rum öppnas med sin egen utsikt och detaljer. Byggd för fastighetsutvecklare, hotell och lokaler som vill att köpare ska känna platsen innan de besöker den.',
        built: [
            'Scrollstyrd kameraflygning med våningsräknare och kapiteltexter',
            'Planritning med klickbara rum som zoomar in, helt navigerbar med tangentbordet',
            'Våningsväljare för alla 93 bostäder: tornets våningsplan, filter, aktuell tillgänglighet, en rundtur i varje bostad med den riktiga utsikten för dess våning och sida, och en delbar länk per bostad',
            'Återanvändbar motor som spelar AI-genererat filmmaterial som bildrutor, med en lättare version för mobiler',
            'Håller motivet i bild på alla skärmformat och respekterar inställningen för reducerad rörelse',
        ],
        stack: ['JavaScript', 'Canvas', 'HTML', 'CSS', 'ffmpeg'],
        live: 'https://getapexdesk.com/showcase/halo-residences/',
        repo: 'https://github.com/Sp1zy/mitt-saas-projekt/tree/main/public/showcase/halo-residences',
    },
    {
        id: 'bouquet-studio',
        color: '#f472b6',
        result: "Kunderna bygger sin egen bukett och ser den innan de köper.",
        points: ["Välj blommor, vas och färg och se resultatet direkt", "Går smidigt även på enklare mobiler", "Varje butik får egna färger och egen logga"],
        fits: "Florister, presentbutiker och inredningsbutiker",
        name: 'Atelier Flora',
        kind: 'Egen produkt',
        category: '3D-produktkonfigurator',
        year: '2026',
        tagline: 'Florister säljer egna buketter på nätet, byggda live i 3D.',
        summary:
            'En blomsterateljé i webbläsaren. Kunden bygger en bukett stjälk för stjälk, väljer vasform och glasyr och ser resultatet i 3D i realtid. En och samma kod driver många floristvarumärken, så varje butik får sina egna färger och sin egen logga.',
        built: [
            '3D-scen i realtid med mjuka skuggor och realistiska material',
            'Blommor, grönt, omslag och vas är separata lager som kunden blandar fritt',
            'White label: ett nytt floristvarumärke är en rad i en konfiguration, inte ett nytt bygge',
            'Byggd för mobilen först och flyter på även på enklare telefoner',
        ],
        stack: ['React', 'Three.js', 'React Three Fiber', 'Tailwind CSS', 'Vite'],
        live: 'https://3dflowersonhere.netlify.app',
        repo: 'https://github.com/Sp1zy/atelier-flora-3d-configurator',
    },
    {
        id: 'ruyton-store',
        color: '#f59e5b',
        result: "Ta emot beställningar på nätet utan en dyr webbshop.",
        points: ["Kunden väljer varor, betalar med kort och hämtar i butiken", "Sidan visar själv om butiken är öppen just nu", "Ägaren uppdaterar sortimentet utan hjälp"],
        fits: "Gårdsbutiker, delikatessbutiker och bagerier",
        package: 'Växa',
        name: 'Ruyton XI Towns Store',
        kind: 'Konceptbygge',
        category: 'Klicka och hämta-butik',
        year: '2026',
        tagline: 'Beställning på nätet för en bybutik, utan egen server.',
        summary:
            'En hemsida för en bybutik i Shropshire, England. Kunderna bläddrar bland lokalt kött, ost och paket från namngivna leverantörer, betalar via butikens SumUp-shop och hämtar på plats. Butiken får beställningar på nätet utan att betala för en egen server.',
        built: [
            'Klicka och hämta-flöde som lämnar över varukorg och kortbetalning till SumUp',
            'Live-status "Öppet nu / Stängt, öppnar …" och en öppettidstabell som markerar dagens tider',
            'Alla produkter i en datafil, så ägaren enkelt uppdaterar sortimentet',
            'Varm, redaktionell känsla med butiksbilder och mobilmeny',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SumUp'],
        live: 'https://sp1zy.github.io/ruytonstore/',
        repo: 'https://github.com/Sp1zy/ruytonstore',
    },
    {
        id: 'munamii-cakery',
        color: '#5fd3c3',
        result: "Kunden designar sin tårta och ser priset direkt.",
        points: ["Storlek, smak och dekor ritas upp medan kunden väljer", "Beställningar följer bageriets egna regler för hämtning", "Färre samtal med frågan ”vad kostar det?”"],
        fits: "Bagerier, konditorier och caterare",
        package: 'Växa',
        name: 'Munamii Cakery',
        kind: 'Konceptbygge',
        category: 'Bagerisida och tårtbyggare',
        year: '2026',
        tagline: 'Kunderna designar sin egen tårta och ser priset medan de bygger.',
        summary:
            'En hemsida för ett litet bageri i Malmö. Kunderna bläddrar i menyn, designar en festtårta med live-bild och pris, samlar allt i en varukorg över alla sidor och skickar en beställning för avhämtning.',
        built: [
            'Tårtbyggare: storlek, smak, dekor och text ritar om tårtan och priset live',
            'En gemensam varukorg på alla sidor som räknar om priset vid laddning, så priser inte kan manipuleras',
            'Beställningsformulär som följer bageriets riktiga hämtregler (2 dagars framförhållning, tis–lör)',
            'Snabb och lätt: inget ramverk, inget byggsteg, automatiskt testad',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
        live: 'https://sp1zy.github.io/cakery/',
        repo: 'https://github.com/Sp1zy/cakery',
    },
    {
        id: 'northwind-intranet',
        color: '#a78bfa',
        result: "Ett ställe för personalens nyheter, dokument och frågor.",
        points: ["AI-assistent som visar var svaret kommer ifrån", "Personalen publicerar själv, utan teknisk kunskap", "På svenska och engelska"],
        fits: "Företag med fler än tio anställda",
        name: 'Northwind Intranet',
        kind: 'Kundprojekt',
        category: 'Intranät',
        year: '2026',
        tagline: 'Ett hem för företagets nyheter, dokument och verktyg, med en AI-assistent.',
        summary:
            'Ett intranät som ger de anställda ett ställe för nyheter, dokument, verktyg och diskussioner, med en AI-assistent som svarar med källhänvisningar och ett adminläge så att personal utan teknisk bakgrund kan publicera säkert. Vi byggde det åt en kund; den här publika versionen är omdöpt till det fiktiva företaget Northwind.',
        built: [
            'AI-assistent som visar sina källor, med sparade chattar du kan öppna igen',
            'Adminläge: personalen låser upp redigering direkt på sidan, med en banner för liveändringar',
            'Anslagstavla, kunskapsbank och marknadsföringsnav med sök, filter och förhandsvisning av filer',
            'Svenska och engelska, ljust och mörkt läge, kortkommandon och en guidad visning',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
        live: 'https://sp1zy.github.io/northwind/',
        repo: 'https://github.com/Sp1zy/sp1zy.github.io/tree/main/northwind',
    },
    {
        id: 'arkiv',
        color: '#5b8cff',
        result: "Viktiga papper och jobbilder som bara du kan öppna.",
        points: ["Allt krypteras direkt i telefonen", "Lås upp med PIN-kod eller Face ID", "Fungerar utan internet"],
        fits: "Hantverkare, frilansare och privatpersoner",
        name: 'Arkiv',
        kind: 'Egen produkt',
        category: 'Krypterad valvapp',
        year: '2026',
        tagline: 'En app för id-handlingar, avtal och jobbilder som ingen annan kan läsa.',
        summary:
            'Säker lagring av viktiga dokument, bilder och videor som installeras direkt från webbläsaren. Varje fil krypteras på telefonen med en nyckel som bara ägarens PIN-kod eller Face ID kan låsa upp. Ingen server, inget konto, och inget läsbart sparas någonsin.',
        built: [
            'AES-256-kryptering av varje fil, miniatyrbild och filnamn, direkt på enheten',
            'Upplåsning med Face ID via passkeys, plus en lock-PIN som öppnar ett separat valv',
            'Krypterade säkerhetskopior som kan återställas på en ny telefon',
            'Fungerar offline och installeras som en vanlig app',
        ],
        stack: ['JavaScript', 'Web Crypto API', 'WebAuthn', 'IndexedDB', 'PWA'],
        live: 'https://sp1zy.github.io/stash/',
        repo: 'https://github.com/Sp1zy/sp1zy.github.io/tree/main/stash',
    },
];

export function workImage(project) {
    return `/work/${project.id}.jpg`;
}
