import { Link } from 'react-router';
import { StudioLogo } from '../components/StudioChrome.jsx';
import { STUDIO_EMAIL } from '../data/work.js';

// English, written for the website packages on the home page (Start / Grow / Booking).
// Keep in step with PACKAGES in StudioPage.jsx and apexdesk/outreach/quote-template.md.
export function TermsPage() {
    return (
        <div className="min-h-screen w-full bg-cream text-ink font-display antialiased">
            <header className="border-b border-ink/10 sticky top-0 bg-cream/90 backdrop-blur-md z-50">
                <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
                    <StudioLogo />
                    <Link to="/" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                        &larr; Back to home
                    </Link>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 py-16">
                <div className="mb-10 pb-6 border-b border-ink/15">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">Terms</span>
                    <h1 className="text-4xl font-extrabold text-ink mt-2 mb-3">Terms for websites</h1>
                    <p className="text-ink-soft text-sm">Last updated: December 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Who we are</h2>
                        <p>ApexDesk is run by Christian Stråhle in Malmö. We design and build websites and web services for businesses. Contact: <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. Quote and agreement</h2>
                        <p>Before we start, you get a fixed price and a description of what is included. The agreement applies once you have accepted the quote in writing, for example by email. The packages and prices on the home page apply unless the quote says otherwise.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. 14 days free (Start and Grow)</h2>
                        <p>We build the site on a test link and you get one round of changes. Within 14 days you decide whether you want to continue. If you say no, we take the site down and it costs you nothing. If you say yes, you pay the one-time fee and the site is moved to your own domain.</p>
                        <p>The Booking package has no free period. With it, you pay half the price when you order and the rest at launch.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. Payment</h2>
                        <p>The one-time fee is invoiced when the site launches (Booking: half when you order, half at launch). The monthly fee is invoiced in advance. Payment terms are 15 days unless the invoice says otherwise.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Monthly fee and cancellation</h2>
                        <p>The monthly fee covers hosting, SSL certificate, domain and the changes included in your package. There is no minimum term. You cancel with one month's notice by email. Work beyond what is included costs 500 SEK per hour, and we always tell you before.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">6. Who owns what</h2>
                        <p>Once everything is paid, you own the site's content, design and domain. If you want to move the site to another provider, we help you take the files with you. You must have the right to use any texts, images and logos you give us.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">7. Liability</h2>
                        <p>We do our best to keep the site up and working, but we cannot promise it will never be down, since it runs on external providers. We are not liable for indirect losses, such as lost sales. Our liability is at most what you have paid us over the last twelve months.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">8. Proposals we have made for you</h2>
                        <p>If you have received an email or text message with a link to a proposed website, it is an example we made free of charge, and you owe nothing. The proposal is marked “not an official website” and does not appear on Google. If you want us to remove it, just reply to the message.</p>
                    </section>
                </div>
            </main>
        </div>
    );
}
