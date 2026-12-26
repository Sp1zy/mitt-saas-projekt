import { Link } from 'react-router';
import { StudioLogo } from '../components/StudioChrome.jsx';
import { STUDIO_EMAIL } from '../data/work.js';

// English, written for the website plans on the home page (Spark / Flame / Apex, monthly, no setup fee).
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
                    <h1 className="font-serif text-4xl font-semibold text-ink mt-2 mb-3">Terms for websites</h1>
                    <p className="text-ink-soft text-sm">Last updated: December 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Who we are</h2>
                        <p>ApexDesk is run by Christian Stråhle in Malmö. We design and build websites and web services for businesses. Contact: <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. Quote and agreement</h2>
                        <p>Before we start, you get a clear description of what is included and which monthly plan fits. The agreement applies once you have accepted the quote in writing, for example by email. The plans and prices on the home page apply unless the quote says otherwise.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. 14 days free</h2>
                        <p>Every plan (Spark, Flame and Apex) comes with 14 days free, cancel anytime, no contract. We build the site on a test link and you get one round of changes. Within 14 days you decide whether you want to continue. If you say no, we take the site down and it costs you nothing. If you say yes, the monthly plan simply continues and the site is moved to your own domain.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. Payment</h2>
                        <p>There is no upfront or setup fee. The monthly fee is invoiced in advance, starting once your 14 free days are over, and covers the build, hosting and the changes included in your plan. Payment terms are 15 days unless the invoice says otherwise.</p>
                        <p>If you choose the buy-to-own path instead of the standard monthly plan, the agreed build cost is spread over 10&ndash;12 monthly instalments. Once every instalment is paid, the site is yours outright and the monthly fee stops (a smaller hosting-only fee may still apply if you want us to keep hosting it).</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Monthly fee and cancellation</h2>
                        <p>The monthly fee covers hosting, SSL certificate, domain and the changes included in your plan. There is no minimum term and no contract: you cancel anytime with one month's notice by email. Work beyond what is included costs $49 per hour, and we always tell you before.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">6. Who owns what</h2>
                        <p>On a standard monthly plan, we build, host and maintain the site for you for as long as you subscribe; if you cancel, we take the live site down. On the buy-to-own path, once every instalment is paid, you own the site's content, design and domain outright, and if you want to move it to another provider, we help you take the files with you. You must have the right to use any texts, images and logos you give us.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">7. Liability</h2>
                        <p>We do our best to keep the site up and working, but we cannot promise it will never be down, since it runs on external providers. We are not liable for indirect losses, such as lost sales. Our liability is at most what you have paid us over the last twelve months.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">8. Proposals we have made for you</h2>
                        <p>If you have received an email or text message with a link to a proposed website, it is an example we made free of charge, and you owe nothing. The proposal is marked "not an official website" and does not appear on Google. If you want us to remove it, just reply to the message.</p>
                    </section>
                </div>
            </main>
        </div>
    );
}
