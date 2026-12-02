import { Link } from 'react-router';

export function TermsPage() {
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
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">Legal Agreement</span>
                    <h1 className="text-4xl font-extrabold text-ink mt-2 mb-3">Terms of Service</h1>
                    <p className="text-ink-soft text-sm">Last updated: December 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Service Overview</h2>
                        <p>
                            ApexDesk runs a system that finds small local shops with no website
                            (or a weak one), builds each one a one-page website, and writes a
                            message to the owner on your behalf. By running the free sample or
                            purchasing a paid plan, you agree to these Terms of Service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. No Promise of Results</h2>
                        <p>
                            We do not promise sales, replies, or income. The system finds shops,
                            builds pages, and writes messages. Sending the messages, answering
                            replies, and closing any sale is entirely your responsibility.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. The Free Sample Run</h2>
                        <p>
                            The sample examples shown on this site demonstrate what the system
                            produces. They are illustrative output, not a live search of shops
                            near a specific location, and are provided for evaluation purposes
                            only.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. Billing & Cancellations</h2>
                        <p className="mb-3">
                            Paid plans require a one-time setup payment followed by a recurring
                            monthly charge tied to your plan's shop limit. You may cancel the
                            monthly charge at any time; the setup payment is non-refundable once
                            the system has been configured for you.
                        </p>
                        <p>
                            Billing is processed securely through our payment provider. We do not
                            store your full payment details on our own servers.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Fair Use</h2>
                        <p>
                            The system is intended for identifying shops that genuinely lack a
                            website and for sending honest, relevant outreach. Using it to spam
                            unrelated contacts or to misrepresent who is sending the message is
                            not permitted and may result in your access being revoked.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">6. Limitation of Liability</h2>
                        <p>
                            ApexDesk provides the system on an "as-is" basis. We are not liable
                            for any indirect, incidental, or consequential damages resulting from
                            downtime, inaccurate listings data, or third-party API dependencies.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
}
