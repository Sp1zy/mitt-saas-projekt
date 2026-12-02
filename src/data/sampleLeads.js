// Static, hand-written example leads for the Lead Demo showcase.
// These ship with the app so the showcase works with ZERO API calls and
// zero ongoing cost (no Google Places, no Anthropic/Claude usage at runtime).
// Swap in real AI-generated output later if you want to refresh the examples.

function buildLandingHtml({ name, niche, tagline, city, phone, rating, ratingCount, accent, services, about }) {
    const accentMap = {
        emerald: { grad: 'from-emerald-600 to-teal-500', chip: 'bg-emerald-100 text-emerald-700', btn: 'bg-emerald-500 hover:bg-emerald-400', soft: 'bg-emerald-50' },
        rose: { grad: 'from-rose-600 to-pink-500', chip: 'bg-rose-100 text-rose-700', btn: 'bg-rose-500 hover:bg-rose-400', soft: 'bg-rose-50' },
        amber: { grad: 'from-amber-600 to-orange-500', chip: 'bg-amber-100 text-amber-700', btn: 'bg-amber-500 hover:bg-amber-400', soft: 'bg-amber-50' },
        sky: { grad: 'from-sky-600 to-cyan-500', chip: 'bg-sky-100 text-sky-700', btn: 'bg-sky-500 hover:bg-sky-400', soft: 'bg-sky-50' },
        violet: { grad: 'from-violet-600 to-fuchsia-500', chip: 'bg-violet-100 text-violet-700', btn: 'bg-violet-500 hover:bg-violet-400', soft: 'bg-violet-50' },
    };
    const c = accentMap[accent] || accentMap.sky;
    const phoneHref = (phone || '').replace(/[^0-9+]/g, '');
    const full = Math.round(rating);
    const stars = Array.from({ length: 5 }, (_, i) => (i < full ? '★' : '☆')).join('');

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${name} | ${city}</title>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-800 font-sans">

  <nav class="bg-white border-b border-slate-200 sticky top-0 z-10">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <span class="text-xl font-bold tracking-tight text-slate-900">${name}</span>
      <a href="tel:${phoneHref}" class="hidden sm:inline-block ${c.btn} text-white px-5 py-2 rounded-full text-sm font-semibold transition">Call Now</a>
    </div>
  </nav>

  <header class="bg-gradient-to-br ${c.grad} text-white">
    <div class="max-w-6xl mx-auto px-6 py-24 text-center">
      <span class="inline-block ${c.chip} text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-5">${niche}</span>
      <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">${name}</h1>
      <p class="mt-4 text-lg text-white/85">${tagline}</p>
      <div class="mt-3 flex items-center justify-center gap-2 text-amber-200 text-sm">
        <span>${stars}</span>
        <span class="text-white/80">${rating.toFixed(1)} (${ratingCount} reviews)</span>
      </div>
      <div class="mt-8 flex flex-wrap justify-center gap-4">
        <a href="tel:${phoneHref}" class="bg-white text-slate-900 px-6 py-3 rounded-full font-semibold hover:bg-slate-100 transition">Call ${phone}</a>
        <a href="#contact" class="border border-white/50 px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition">Get a Free Quote</a>
      </div>
    </div>
  </header>

  <section class="max-w-6xl mx-auto px-6 py-20">
    <h2 class="text-3xl font-bold text-center text-slate-900">Why choose ${name}</h2>
    <div class="mt-12 grid sm:grid-cols-3 gap-8">
      ${services.map((s, i) => `
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
        <div class="w-12 h-12 rounded-xl ${c.soft} flex items-center justify-center font-bold text-slate-900">${i + 1}</div>
        <h3 class="mt-4 font-semibold text-lg">${s.title}</h3>
        <p class="mt-2 text-slate-600 text-sm">${s.body}</p>
      </div>`).join('')}
    </div>
  </section>

  <section class="bg-white border-y border-slate-200">
    <div class="max-w-4xl mx-auto px-6 py-16 text-center">
      <h2 class="text-2xl font-bold text-slate-900">About ${name}</h2>
      <p class="mt-4 text-slate-600 leading-relaxed">${about}</p>
    </div>
  </section>

  <section id="contact" class="max-w-4xl mx-auto px-6 py-20 text-center">
    <h2 class="text-3xl font-bold text-slate-900">Ready to get started?</h2>
    <p class="mt-3 text-slate-600">Reach ${name} directly &mdash; based in ${city}.</p>
    <div class="mt-6">
      <a href="tel:${phoneHref}" class="inline-block ${c.btn} text-white px-8 py-4 rounded-full font-semibold text-lg transition">${phone}</a>
    </div>
  </section>

  <footer class="bg-slate-900 text-slate-400 text-center text-sm py-8">
    <p>&copy; ${name}. Demo page &mdash; not an official website.</p>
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
        pitch: "Hi Riverside Plumbing team, I noticed you don't have a website yet, just word of mouth and reviews around Austin. I put together a free sample page for you showing how customers could find and book you online in two taps. Given your 4.8-star reputation, a real site could turn a lot more of those late-night leak calls into booked jobs \u2014 want a quick look?",
        html: buildLandingHtml({
            name: 'Riverside Plumbing Co.',
            niche: 'Plumbing',
            tagline: 'Fast, Reliable Plumbing for South Austin',
            city: 'Austin, TX',
            phone: '(512) 555-0142',
            rating: 4.8,
            ratingCount: 96,
            accent: 'sky',
            services: [
                { title: '24/7 Emergency Calls', body: 'Burst pipe at 2am? We pick up and show up, every time.' },
                { title: 'Upfront Flat Pricing', body: 'No surprise invoices. You approve the price before we start.' },
                { title: 'Licensed & Insured', body: 'Fully licensed Texas plumbers with 12+ years in Austin.' },
            ],
            about: 'Riverside Plumbing Co. has served South Austin homeowners for over a decade, handling everything from clogged drains to full repipes with the same friendly, no-nonsense service.',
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
        pitch: "Hey Sweet Magnolia team, your Facebook page is full of amazing photos but there's no actual website for people to find your hours or order a custom cake. I built a free sample landing page that would let visitors see today's menu and call you directly, no social login needed. With your 4.9-star rating in Marfa, this could be an easy way to pick up more out-of-towners and custom orders \u2014 happy to share it.",
        html: buildLandingHtml({
            name: 'Sweet Magnolia Bakery',
            niche: 'Bakery',
            tagline: 'Fresh-Baked Pies, Bread & Custom Cakes Daily',
            city: 'Marfa, TX',
            phone: '(432) 555-0118',
            rating: 4.9,
            ratingCount: 61,
            accent: 'rose',
            services: [
                { title: 'Daily Fresh Bakes', body: 'Bread, pastries, and pies baked fresh every morning.' },
                { title: 'Custom Cake Orders', body: 'Birthdays, weddings, and everything in between.' },
                { title: 'Local Ingredients', body: 'Sourced from West Texas farms whenever we can.' },
            ],
            about: 'Sweet Magnolia Bakery is a family-run bakery in the heart of Marfa, known locally for sourdough, kolaches, and cakes made to order for every occasion.',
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
        pitch: "Hi Elite Auto Repair, I came across your shop in Tulsa and noticed you're relying only on your Google listing, no dedicated website. I put together a free demo page with your hours, services, and a tap-to-call button, built to turn more searchers into booked appointments. With over 200 reviews at 4.6 stars you clearly have the trust already \u2014 want me to send the link over?",
        html: buildLandingHtml({
            name: 'Elite Auto Repair',
            niche: 'Auto Repair',
            tagline: 'Honest, Fast Auto Repair You Can Trust',
            city: 'Tulsa, OK',
            phone: '(918) 555-0199',
            rating: 4.6,
            ratingCount: 212,
            accent: 'amber',
            services: [
                { title: 'Same-Day Service', body: 'Most repairs completed the same day you drop off.' },
                { title: 'Free Diagnostics', body: 'No-obligation inspection before any work begins.' },
                { title: 'ASE Certified Techs', body: 'Certified mechanics working on every vehicle.' },
            ],
            about: 'Elite Auto Repair has kept Tulsa drivers on the road for 18 years, offering everything from oil changes to full engine diagnostics with transparent pricing.',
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
        pitch: "Hi Bloom & Co., your Instagram arrangements are gorgeous but there's no website where customers can see pricing or place a same-day order. I built a free sample site for you with a photo gallery and a simple call-to-order button, designed to capture Charleston shoppers searching \"florist near me.\" Would you like to see the demo before deciding if it's worth doing for real?",
        html: buildLandingHtml({
            name: 'Bloom & Co. Flowers',
            niche: 'Florist',
            tagline: 'Same-Day Flowers & Custom Arrangements',
            city: 'Charleston, SC',
            phone: '(843) 555-0164',
            rating: 4.7,
            ratingCount: 84,
            accent: 'violet',
            services: [
                { title: 'Same-Day Delivery', body: 'Order by 2pm for delivery anywhere in Charleston.' },
                { title: 'Weddings & Events', body: 'Custom arrangements for your big day, any size.' },
                { title: 'Subscription Bouquets', body: 'Fresh flowers delivered weekly or monthly.' },
            ],
            about: 'Bloom & Co. Flowers is a boutique Charleston florist specializing in seasonal, locally-sourced arrangements for everyday moments and major celebrations alike.',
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
        pitch: "Hi Summit Landscaping, I noticed Boise homeowners can find you on Google but there's no website to show off your project photos or get a quote online. I put together a free demo landing page with a before/after gallery and a simple quote request button. With 143 reviews at 4.5 stars you've already earned the trust \u2014 a real site could help convert a lot more of that search traffic into booked jobs.",
        html: buildLandingHtml({
            name: 'Summit Landscaping',
            niche: 'Landscaping',
            tagline: 'Full-Service Landscape Design & Maintenance',
            city: 'Boise, ID',
            phone: '(208) 555-0127',
            rating: 4.5,
            ratingCount: 143,
            accent: 'emerald',
            services: [
                { title: 'Design & Install', body: 'Full yard transformations from concept to finished install.' },
                { title: 'Seasonal Maintenance', body: 'Mowing, pruning, and cleanup on a schedule that fits you.' },
                { title: 'Free On-Site Quotes', body: 'We walk your property and quote on the spot, no pressure.' },
            ],
            about: 'Summit Landscaping has transformed yards across the Boise area for over a decade, combining practical maintenance with design work that actually holds up through Idaho winters.',
        }),
    },
];
