import { Link } from 'react-router';
import { StudioLogo } from '../components/StudioChrome.jsx';
import { STUDIO_EMAIL } from '../data/work.js';

// English, written for the website packages on the home page (Start / Grow / Booking).
// Keep in step with PACKAGES in StudioPage.jsx and apexdesk/outreach/quote-template.md.
export function PrivacyPage() {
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
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">Privacy</span>
                    <h1 className="font-serif text-4xl font-semibold text-ink mt-2 mb-3">Privacy policy</h1>
                    <p className="text-ink-soft text-sm">Last updated: December 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Data controller</h2>
                        <p>Christian Stråhle (ApexDesk), Malmö, is responsible for the personal data described here. Contact: <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. When you contact us</h2>
                        <p>If you send a request via the form or email us, we save your name, your email address, your company and what you write. We use this data to reply to you and prepare a quote, and to manage the agreement if you become a customer. The data is kept for as long as we are in contact and, for customers, for as long as the Swedish Bookkeeping Act (bokföringslagen) requires.</p>
                        <p>Messages you send via WhatsApp or Instagram are handled the same way as email: we only use them to answer you and do not share them.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. Businesses we contact</h2>
                        <p>We look for local businesses that lack a working website. To do this, we use information the business has published itself, for example on Google Maps, hitta.se and Instagram: business name, address, phone number, email address and ratings. We do this on the basis of legitimate interest, to offer a service that may be relevant to the business.</p>
                        <p>If you say “no thanks”, we will not contact you again and only keep what is needed to remember that. You can ask us to delete your data at any time.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. We do not share your data</h2>
                        <p>We never sell data on. It is stored with the services we use to run the business, such as Google (email) and our hosting provider.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Your rights</h2>
                        <p>You have the right to know what data we hold about you, to have it corrected or deleted, and to object to our use of it. Email <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>. If you are not satisfied, you can complain to the Swedish Authority for Privacy Protection (Integritetsskyddsmyndigheten, IMY).</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">6. Cookies</h2>
                        <p>This site uses no tracking cookies and no ad tracking.</p>
                    </section>
                </div>
            </main>
        </div>
    );
}
