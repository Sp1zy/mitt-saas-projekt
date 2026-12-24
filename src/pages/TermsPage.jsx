import { Link } from 'react-router';
import { StudioLogo } from '../components/StudioChrome.jsx';
import { STUDIO_EMAIL } from '../data/work.js';

// Swedish, written for the website packages on the home page (Start / Växa / Boka).
// Keep in step with PACKAGES in StudioPage.jsx and apexdesk/outreach/quote-template.md.
export function TermsPage() {
    return (
        <div className="min-h-screen w-full bg-cream text-ink font-display antialiased">
            <header className="border-b border-ink/10 sticky top-0 bg-cream/90 backdrop-blur-md z-50">
                <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
                    <StudioLogo />
                    <Link to="/" className="text-sm font-bold text-ink border-b-2 border-accent pb-0.5">
                        &larr; Till startsidan
                    </Link>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 py-16">
                <div className="mb-10 pb-6 border-b border-ink/15">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">Villkor</span>
                    <h1 className="text-4xl font-extrabold text-ink mt-2 mb-3">Villkor för hemsidor</h1>
                    <p className="text-ink-soft text-sm">Senast uppdaterad: december 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Vem vi är</h2>
                        <p>ApexDesk drivs av Christian Stråhle i Malmö. Vi designar och bygger hemsidor och webbtjänster åt företag. Kontakt: <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. Offert och avtal</h2>
                        <p>Innan vi börjar får du ett fast pris och en beskrivning av vad som ingår. Avtalet gäller när du har sagt ja till offerten skriftligen, till exempel via mejl. Paketen och priserna på startsidan gäller om inget annat står i offerten.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. 14 dagar gratis (Start och Växa)</h2>
                        <p>Vi bygger sidan på en testlänk och du får en runda ändringar. Inom 14 dagar bestämmer du om du vill fortsätta. Säger du nej tar vi ner sidan och det kostar dig ingenting. Säger du ja betalar du engångskostnaden och sidan flyttas till din egen domän.</p>
                        <p>Boka-paketet har ingen gratisperiod. Där betalar du halva priset vid beställning och resten vid lansering.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. Betalning</h2>
                        <p>Engångskostnaden faktureras när sidan lanseras (Boka: halva vid beställning, halva vid lansering). Månadskostnaden faktureras i förskott. Betalningsvillkor är 15 dagar om inget annat står på fakturan.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Månadskostnad och uppsägning</h2>
                        <p>Månadskostnaden täcker webbhotell, SSL-certifikat, domän och de ändringar som ingår i ditt paket. Det finns ingen bindningstid. Du säger upp med en månads varsel via mejl. Mer arbete än det som ingår kostar 500 kr per timme, och vi säger alltid till innan.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">6. Vem äger vad</h2>
                        <p>När allt är betalt äger du sidans innehåll, design och domän. Vill du flytta sidan till en annan leverantör hjälper vi dig att få med dig filerna. Texter, bilder och logotyper som du ger oss måste du ha rätt att använda.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">7. Ansvar</h2>
                        <p>Vi gör vårt bästa för att sidan ska vara uppe och fungera, men vi kan inte lova att den aldrig ligger nere, eftersom den körs hos externa leverantörer. Vi ansvarar inte för indirekta förluster, till exempel utebliven försäljning. Vårt ansvar är som mest det du har betalat oss de senaste tolv månaderna.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">8. Förslag vi har gjort åt dig</h2>
                        <p>Har du fått ett mejl eller sms med en länk till ett förslag på en hemsida är det ett exempel vi har gjort utan kostnad, och du är inte skyldig något. Förslaget är märkt ”inte en officiell hemsida” och syns inte på Google. Vill du att vi tar bort det räcker det att svara på meddelandet.</p>
                    </section>
                </div>
            </main>
        </div>
    );
}
