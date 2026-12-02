// Static, hand-written example leads for the Lead Demo showcase.
// These ship with the app so the showcase works with ZERO API calls and
// zero ongoing cost (no Google Places, no Anthropic/Claude usage at runtime).
// Swap in real AI-generated output later if you want to refresh the examples.
//
// Design intent: clean, editorial local-business sites (off-white/warm
// neutral or dark surfaces, serif headline + sans body, restrained single
// accent color per trade, subtle borders) rather than generic bright
// "AI SaaS template" gradients.

const ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-3.5 h-3.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5" stroke-linecap="round"/></svg>',
    starFilled: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M12 2.5l2.9 6.17 6.8.63-5.13 4.6 1.52 6.7L12 17.9l-6.09 2.7 1.52-6.7-5.13-4.6 6.8-.63L12 2.5Z"/></svg>',
    starOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2.5l2.9 6.17 6.8.63-5.13 4.6 1.52 6.7L12 17.9l-6.09 2.7 1.52-6.7-5.13-4.6 6.8-.63L12 2.5Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0"><path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7"/></svg>',
};

function starRow(rating, accent, mutedHex) {
    const full = Math.round(rating);
    let out = '';
    for (let i = 0; i < 5; i++) {
        out += i < full
            ? `<span class="text-[${accent}]">${ICONS.starFilled}</span>`
            : `<span class="text-[${mutedHex}]">${ICONS.starOutline}</span>`;
    }
    return out;
}

function buildLandingHtml({
    name,
    niche,
    tagline,
    heroBody,
    city,
    address,
    serviceArea,
    phone,
    rating,
    ratingCount,
    hours,
    trustPoints,
    services,
    quoteNote,
    initials,
    surface, // 'light' | 'dark'
    bg,
    accent,
}) {
    const phoneHref = (phone || '').replace(/[^0-9+]/g, '');
    const ink = surface === 'dark' ? '#F4F1EC' : '#211D18';
    const muted = surface === 'dark' ? '#A7A9AF' : '#6B6358';
    const card = surface === 'dark' ? '#1E2025' : '#FFFFFF';

    const btnPrimary = `inline-flex items-center justify-center rounded-md bg-[${accent}] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition`;
    const btnSecondary = `inline-flex items-center justify-center rounded-md border border-[${ink}]/15 px-5 py-2.5 text-sm font-semibold text-[${ink}] hover:bg-[${ink}]/5 transition`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${name} | ${city}</title>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[${bg}] text-[${ink}]" style="font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;">

  <header class="sticky top-0 z-10 border-b border-[${ink}]/10 bg-[${bg}]/95 backdrop-blur">
    <div class="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full border border-[${accent}]/40 bg-[${accent}]/10 flex items-center justify-center text-[13px] font-semibold text-[${accent}]" style="font-family: ui-serif, Georgia, serif;">${initials}</div>
        <div class="leading-tight">
          <p class="font-semibold text-[15px]">${name}</p>
          <p class="text-xs text-[${muted}]">${niche} &middot; ${city}</p>
        </div>
      </div>
      <nav class="hidden md:flex items-center gap-6 text-sm text-[${muted}]">
        <a href="#services" class="hover:text-[${ink}] transition">Services</a>
        <a href="#why-us" class="hover:text-[${ink}] transition">Why Us</a>
        <a href="#contact" class="hover:text-[${ink}] transition">Contact</a>
      </nav>
      <a href="tel:${phoneHref}" class="${btnPrimary} text-xs sm:text-sm px-4 py-2">Call Now</a>
    </div>
  </header>

  <section class="mx-auto max-w-6xl px-6 py-16 md:py-20 grid md:grid-cols-2 gap-12 md:gap-10 items-center">
    <div>
      <p class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[${accent}] mb-4">
        ${ICONS.pin} Serving ${serviceArea}
      </p>
      <h1 class="text-3xl sm:text-4xl md:text-[2.5rem] leading-[1.15] font-semibold" style="font-family: ui-serif, Georgia, 'Times New Roman', serif;">${tagline}</h1>
      <p class="mt-4 text-[15px] text-[${muted}] leading-relaxed max-w-md">${heroBody}</p>

      <div class="mt-5 flex items-center gap-2 text-sm">
        <span class="flex items-center gap-0.5">${starRow(rating, accent, muted)}</span>
        <span class="font-semibold">${rating.toFixed(1)}</span>
        <span class="text-[${muted}]">(${ratingCount} reviews)</span>
      </div>

      <div class="mt-8 flex flex-wrap gap-3">
        <a href="tel:${phoneHref}" class="${btnPrimary}">Call ${phone}</a>
        <a href="#contact" class="${btnSecondary}">Request a Quote</a>
      </div>
    </div>

    <div class="relative">
      <div class="rounded-2xl border border-[${ink}]/10 bg-[${accent}]/[0.06] p-10 md:p-14 flex flex-col items-center justify-center gap-4 min-h-[260px]">
        <div class="w-20 h-20 rounded-full border-2 border-[${accent}]/40 flex items-center justify-center text-2xl font-semibold text-[${accent}]" style="font-family: ui-serif, Georgia, serif;">${initials}</div>
        <p class="text-xs uppercase tracking-widest text-[${muted}]">${niche} &middot; ${city}</p>
      </div>
      <div class="absolute -bottom-5 left-6 bg-[${card}] rounded-xl shadow-md border border-[${ink}]/10 px-4 py-3 flex items-center gap-2">
        <span class="text-[${accent}]">${ICONS.starFilled}</span>
        <span class="font-semibold text-sm">${rating.toFixed(1)}</span>
        <span class="text-xs text-[${muted}]">(${ratingCount})</span>
      </div>
    </div>
  </section>

  <section id="services" class="py-16 md:py-20 border-t border-[${ink}]/10">
    <div class="mx-auto max-w-6xl px-6">
      <h2 class="text-2xl md:text-3xl font-semibold" style="font-family: ui-serif, Georgia, serif;">Our Services</h2>
      <div class="mt-10 grid sm:grid-cols-2 ${services.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6">
        ${services.map((s, i) => `
        <div class="rounded-xl border border-[${ink}]/10 bg-[${card}] p-6">
          <div class="w-9 h-9 rounded-full bg-[${accent}]/10 flex items-center justify-center text-[${accent}] font-semibold text-sm">0${i + 1}</div>
          <h3 class="mt-4 font-semibold text-[15px]">${s.title}</h3>
          <p class="mt-2 text-sm text-[${muted}] leading-relaxed">${s.body}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section id="why-us" class="py-16 md:py-20 border-t border-[${ink}]/10">
    <div class="mx-auto max-w-6xl px-6 grid md:grid-cols-[1.1fr_0.9fr] gap-12">
      <div>
        <h2 class="text-2xl md:text-3xl font-semibold" style="font-family: ui-serif, Georgia, serif;">Why ${city.split(',')[0]} Chooses ${name}</h2>
        <ul class="mt-6 space-y-4">
          ${trustPoints.map((p) => `
          <li class="flex items-start gap-3">
            <span class="text-[${accent}] mt-0.5">${ICONS.check}</span>
            <span class="text-sm text-[${muted}] leading-relaxed">${p}</span>
          </li>`).join('')}
        </ul>
      </div>
      <div class="rounded-xl border border-[${ink}]/10 bg-[${card}] p-6 space-y-5">
        <div>
          <p class="text-xs uppercase tracking-widest text-[${muted}] mb-1">Hours</p>
          <p class="text-sm font-medium">${hours}</p>
        </div>
        <div class="h-px bg-[${ink}]/10"></div>
        <div>
          <p class="text-xs uppercase tracking-widest text-[${muted}] mb-1">Service Area</p>
          <p class="text-sm font-medium">${serviceArea}</p>
        </div>
        <div class="h-px bg-[${ink}]/10"></div>
        <div>
          <p class="text-xs uppercase tracking-widest text-[${muted}] mb-1">Address</p>
          <p class="text-sm font-medium">${address}</p>
        </div>
      </div>
    </div>
  </section>

  <section id="contact" class="py-16 md:py-20 border-t border-[${ink}]/10 bg-[${accent}]/[0.05]">
    <div class="mx-auto max-w-2xl px-6 text-center">
      <h2 class="text-2xl md:text-3xl font-semibold" style="font-family: ui-serif, Georgia, serif;">Ready to get started?</h2>
      <p class="mt-3 text-[15px] text-[${muted}] max-w-md mx-auto">${quoteNote}</p>
      <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a href="tel:${phoneHref}" class="${btnPrimary}">Call ${phone}</a>
        <a href="#contact" class="${btnSecondary}">Request a Quote</a>
      </div>
    </div>
  </section>

  <footer class="border-t border-[${ink}]/10 py-8">
    <div class="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[${muted}]">
      <p>&copy; ${name} &middot; ${address}</p>
      <p>Demo preview &mdash; not an official website.</p>
    </div>
  </footer>

</body>
</html>`;
}

export const SAMPLE_LEADS = [
    {
        name: 'Riverside Plumbing Co.',
        niche: 'Plumbing',
        address: '214 Barton Springs Rd, Austin, TX 78704',
        phone: '(512) 555-0142',
        rating: 4.8,
        ratingCount: 96,
        website: '',
        pitch: "Hi Riverside Plumbing team, I couldn't find a website for your plumbing business in Austin, just reviews and word of mouth. I put together a free preview of what a real site could look like, so customers could call or request a quote in two taps. With your 4.8-star reputation, it could turn a lot more of those late-night leak calls into booked jobs \u2014 want a quick look?",
        html: buildLandingHtml({
            name: 'Riverside Plumbing Co.',
            niche: 'Plumbing',
            tagline: 'Dependable plumbing repairs, same-day in most cases',
            heroBody: 'Leaks, clogs, water heaters, and full repipes \u2014 handled by licensed, background-checked plumbers who show up on time and explain the price before any work starts.',
            city: 'Austin, TX',
            address: '214 Barton Springs Rd, Austin, TX 78704',
            serviceArea: 'South Austin, Round Rock & Kyle',
            phone: '(512) 555-0142',
            rating: 4.8,
            ratingCount: 96,
            hours: 'Mon\u2013Fri 7am\u20136pm, Sat 8am\u20132pm &middot; 24/7 emergency calls',
            trustPoints: [
                'Licensed, bonded & insured Texas plumbers with 12+ years in Austin.',
                'Flat, upfront pricing \u2014 you approve the cost before we start.',
                'Same-day appointments for most repairs, including evenings.',
            ],
            services: [
                { title: 'Emergency Repairs', body: 'Burst pipes, major leaks, and no-hot-water calls answered day or night.' },
                { title: 'Drain & Clog Clearing', body: 'Camera-inspected drain cleaning for kitchens, bathrooms, and main lines.' },
                { title: 'Water Heater Service', body: 'Repair, tank flush, or full replacement \u2014 gas and electric units.' },
                { title: 'Repipe & Fixture Install', body: 'Whole-home repipes, faucet and toilet installs, done to code.' },
            ],
            quoteNote: 'Tell us what\u2019s going on and we\u2019ll get back to you with a straight answer \u2014 no pressure, no hard sell.',
            initials: 'RP',
            surface: 'light',
            bg: '#F8F7F3',
            accent: '#2F5377',
        }),
    },
    {
        name: 'Sweet Magnolia Bakery',
        niche: 'Bakery',
        address: '118 N Highland Ave, Marfa, TX 79843',
        phone: '(432) 555-0118',
        rating: 4.9,
        ratingCount: 61,
        website: 'facebook.com/sweetmagnoliamarfa',
        pitch: "Hey Sweet Magnolia team, your Facebook page is full of great photos but there's no actual website for people to check hours or order a custom cake. I put together a free preview that shows today's menu and a direct call button, no social login needed. With your 4.9-star rating in Marfa, this could be an easy way to pick up more out-of-towners and custom orders \u2014 happy to share it.",
        html: buildLandingHtml({
            name: 'Sweet Magnolia Bakery',
            niche: 'Bakery',
            tagline: 'Fresh bread and custom cakes, baked every morning',
            heroBody: 'A family-run bakery in the heart of Marfa \u2014 sourdough, kolaches, and cakes made to order, using local West Texas ingredients whenever we can.',
            city: 'Marfa, TX',
            address: '118 N Highland Ave, Marfa, TX 79843',
            serviceArea: 'Marfa & Presidio County',
            phone: '(432) 555-0118',
            rating: 4.9,
            ratingCount: 61,
            hours: 'Tue\u2013Sat 7am\u20133pm &middot; Closed Sun\u2013Mon',
            trustPoints: [
                'Everything baked fresh daily \u2014 nothing frozen, nothing shipped in.',
                'Custom cake orders for birthdays, weddings, and local events.',
                'Family-owned and run in Marfa for over a decade.',
            ],
            services: [
                { title: 'Daily Fresh Bakes', body: 'Sourdough, kolaches, and pastries baked fresh starting at 5am.' },
                { title: 'Custom Cakes', body: 'Order ahead for birthdays, weddings, and special occasions.' },
                { title: 'Coffee & Pastry Bar', body: 'Locally roasted coffee paired with a rotating pastry case.' },
            ],
            quoteNote: 'Planning an order for a wedding, party, or event? Give us a call and we\u2019ll talk through flavors and timing.',
            initials: 'SM',
            surface: 'light',
            bg: '#FBF3E7',
            accent: '#AB4F2E',
        }),
    },
    {
        name: 'Elite Auto Repair',
        niche: 'Auto Repair',
        address: '4420 S Yale Ave, Tulsa, OK 74135',
        phone: '(918) 555-0199',
        rating: 4.6,
        ratingCount: 212,
        website: '',
        pitch: "Hi Elite Auto Repair, I came across your shop in Tulsa and noticed you're relying only on your Google listing, no dedicated website. I put together a free preview with your hours, services, and a tap-to-call button, built to turn more searchers into booked appointments. With over 200 reviews at 4.6 stars, a real site could help convert a lot of that traffic \u2014 want me to send the link over?",
        html: buildLandingHtml({
            name: 'Elite Auto Repair',
            niche: 'Auto Repair',
            tagline: 'Honest diagnostics, straightforward repairs',
            heroBody: 'ASE-certified technicians who explain what\u2019s actually wrong, give you a real price, and get your car back to you the same day whenever we can.',
            city: 'Tulsa, OK',
            address: '4420 S Yale Ave, Tulsa, OK 74135',
            serviceArea: 'Tulsa & Broken Arrow',
            phone: '(918) 555-0199',
            rating: 4.6,
            ratingCount: 212,
            hours: 'Mon\u2013Fri 7:30am\u20136pm, Sat 8am\u20131pm',
            trustPoints: [
                '18 years serving Tulsa drivers with transparent, written estimates.',
                'ASE-certified technicians on every vehicle, every repair.',
                'Free drop-off diagnostics \u2014 no charge if you decide not to proceed.',
            ],
            services: [
                { title: 'Diagnostics & Check Engine', body: 'Computer diagnostics with a plain-English explanation of the issue.' },
                { title: 'Brakes & Suspension', body: 'Pads, rotors, struts, and alignments backed by a 12-month warranty.' },
                { title: 'Oil Changes & Maintenance', body: 'Scheduled maintenance to keep your warranty and your car intact.' },
                { title: 'Engine & Transmission', body: 'Major repairs and rebuilds for both domestic and import vehicles.' },
            ],
            quoteNote: 'Drop in or call ahead \u2014 we\u2019ll get your vehicle looked at and give you a straight answer same day.',
            initials: 'EA',
            surface: 'dark',
            bg: '#17181C',
            accent: '#E0953F',
        }),
    },
    {
        name: 'Bloom & Co. Flowers',
        niche: 'Florist',
        address: '77 Broad St, Charleston, SC 29401',
        phone: '(843) 555-0164',
        rating: 4.7,
        ratingCount: 84,
        website: 'instagram.com/bloomandco_chs',
        pitch: "Hi Bloom & Co., your Instagram arrangements are gorgeous but there's no website where customers can see pricing or place a same-day order. I put together a free preview with a simple order-by-call button, built to catch Charleston shoppers searching \"florist near me.\" Would you like to see it before deciding if it's worth doing for real?",
        html: buildLandingHtml({
            name: 'Bloom & Co. Flowers',
            niche: 'Florist',
            tagline: 'Same-day flowers, arranged by hand in Charleston',
            heroBody: 'Seasonal, locally-sourced arrangements for everyday moments and major celebrations \u2014 from a single bouquet to a full wedding order.',
            city: 'Charleston, SC',
            address: '77 Broad St, Charleston, SC 29401',
            serviceArea: 'Downtown Charleston & surrounding islands',
            phone: '(843) 555-0164',
            rating: 4.7,
            ratingCount: 84,
            hours: 'Mon\u2013Sat 9am\u20135:30pm &middot; Closed Sunday',
            trustPoints: [
                'Same-day delivery across Charleston when ordered by 2pm.',
                'Seasonal, locally-sourced flowers \u2014 arranged by hand, same day.',
                'Trusted for weddings and events across the Lowcountry.',
            ],
            services: [
                { title: 'Same-Day Delivery', body: 'Order by 2pm for delivery anywhere in the Charleston area.' },
                { title: 'Weddings & Events', body: 'Custom arrangements and on-site setup for events of any size.' },
                { title: 'Subscription Bouquets', body: 'Fresh flowers delivered to your door weekly or monthly.' },
            ],
            quoteNote: 'Need something for today or planning months ahead? Call us and we\u2019ll walk you through what\u2019s in season.',
            initials: 'BC',
            surface: 'light',
            bg: '#FBF5F3',
            accent: '#A15060',
        }),
    },
    {
        name: 'Summit Landscaping',
        niche: 'Landscaping',
        address: '900 W Main St, Boise, ID 83702',
        phone: '(208) 555-0127',
        rating: 4.5,
        ratingCount: 143,
        website: '',
        pitch: "Hi Summit Landscaping, I noticed Boise homeowners can find you on Google but there's no website to show project photos or request a quote online. I put together a free preview with a service breakdown and a simple quote-request button. With 143 reviews at 4.5 stars you've already earned the trust \u2014 a real site could turn a lot more of that search traffic into booked jobs.",
        html: buildLandingHtml({
            name: 'Summit Landscaping',
            niche: 'Landscaping',
            tagline: 'Yards built for Idaho winters, not just summer photos',
            heroBody: 'Full-service design, install, and seasonal maintenance from a crew that\u2019s worked Boise properties for over a decade \u2014 no subcontractors, no surprises.',
            city: 'Boise, ID',
            address: '900 W Main St, Boise, ID 83702',
            serviceArea: 'Boise, Meridian & Eagle',
            phone: '(208) 555-0127',
            rating: 4.5,
            ratingCount: 143,
            hours: 'Mon\u2013Fri 7am\u20135pm, Sat by appointment',
            trustPoints: [
                'Over a decade transforming yards across the Boise area.',
                'Free on-site quotes \u2014 we walk the property with you, no pressure.',
                'Designs built to hold up through Idaho winters, not just look good in photos.',
            ],
            services: [
                { title: 'Design & Install', body: 'Full yard transformations from initial concept to finished install.' },
                { title: 'Seasonal Maintenance', body: 'Mowing, pruning, and cleanup on a schedule built around your yard.' },
                { title: 'Irrigation & Drainage', body: 'Sprinkler systems and drainage work to protect your investment.' },
            ],
            quoteNote: 'Send us a few details about your property and we\u2019ll set up a free on-site walkthrough.',
            initials: 'SL',
            surface: 'light',
            bg: '#F6F5EE',
            accent: '#3F6B3F',
        }),
    },
];
