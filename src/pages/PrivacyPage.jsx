import { Link } from 'react-router';

export function PrivacyPage() {
    return (
        <div className="min-h-screen w-full bg-cream text-ink font-display antialiased">
            <header className="border-b border-ink/10 sticky top-0 bg-cream/90 backdrop-blur-md z-50">
                <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="font-extrabold text-lg tracking-tight text-ink">Apex</span>
                        <span className="font-extrabold text-lg tracking-tight text-ink italic">Desk</span>
                    </Link>
                    <Link to="/" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                        &larr; Back to Home
                    </Link>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 py-16">
                <div className="mb-10 pb-6 border-b border-ink/15">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">Data & Security</span>
                    <h1 className="text-4xl font-extrabold text-ink mt-2 mb-3">Privacy Policy</h1>
                    <p className="text-ink-soft text-sm">Last updated: December 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Information We Collect</h2>
                        <p>
                            We collect the basic information needed to run the system on your
                            behalf: your contact email, your target location and niche, and
                            billing details for paid plans. We also process public business
                            listings data (name, address, phone, rating) used to build the shop
                            pages and messages.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. Payment Processing</h2>
                        <p>
                            Payment information (cards, billing details) is directly handled and
                            stored by our payment provider. ApexDesk never stores full payment
                            credentials on its own servers.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. How We Use Your Data</h2>
                        <p>
                            Your information is used exclusively to run the system for you,
                            process payments, and communicate about your plan. We never sell,
                            rent, or trade your information to third parties.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. Shop & Business Data</h2>
                        <p>
                            The shop names, addresses, phone numbers, and ratings used to build
                            pages and messages come from public map listings. We do not collect
                            or store any private information about the shop owners beyond what
                            is already publicly listed.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Security</h2>
                        <p>
                            We maintain reasonable administrative and technical safeguards to
                            protect the information you share with us.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
}
