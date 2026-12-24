import { Link } from 'react-router';
import { StudioLogo } from '../components/StudioChrome.jsx';
import { STUDIO_EMAIL } from '../data/work.js';

// Swedish, written for the website packages on the home page (Start / Växa / Boka).
// Keep in step with PACKAGES in StudioPage.jsx and apexdesk/outreach/quote-template.md.
export function PrivacyPage() {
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
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">Integritet</span>
                    <h1 className="text-4xl font-extrabold text-ink mt-2 mb-3">Integritetspolicy</h1>
                    <p className="text-ink-soft text-sm">Senast uppdaterad: december 2026</p>
                </div>

                <div className="space-y-8 text-ink-soft text-sm leading-relaxed">
                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">1. Personuppgiftsansvarig</h2>
                        <p>Christian Stråhle (ApexDesk), Malmö, är ansvarig för de personuppgifter som beskrivs här. Kontakt: <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">2. När du kontaktar oss</h2>
                        <p>Skickar du en förfrågan via formuläret eller mejlar oss sparar vi ditt namn, din e-post, ditt företag och det du skriver. Vi använder uppgifterna för att svara dig och ta fram en offert, och för att sköta avtalet om du blir kund. Uppgifterna sparas så länge vi har kontakt och, för kunder, så länge bokföringslagen kräver.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">3. Företag vi kontaktar</h2>
                        <p>Vi letar efter lokala företag som saknar en fungerande hemsida. För det använder vi uppgifter som företaget självt har publicerat, till exempel på Google Maps, hitta.se och Instagram: företagsnamn, adress, telefon, e-post och betyg. Vi gör det med stöd av berättigat intresse, för att erbjuda en tjänst som kan vara relevant för företaget.</p>
                        <p>Säger du ”nej tack” hör vi inte av oss igen och sparar bara det som behövs för att komma ihåg det. Du kan när som helst be oss radera dina uppgifter.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">4. Vi delar inte dina uppgifter</h2>
                        <p>Vi säljer aldrig uppgifter vidare. De lagras hos de tjänster vi använder för att driva verksamheten, som Google (e-post) och vår webbhotelleverantör.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">5. Dina rättigheter</h2>
                        <p>Du har rätt att få veta vilka uppgifter vi har om dig, att få dem rättade eller raderade och att invända mot att vi använder dem. Mejla <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">{STUDIO_EMAIL}</a>. Är du missnöjd kan du klaga hos Integritetsskyddsmyndigheten (IMY).</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-ink mb-3">6. Cookies</h2>
                        <p>Den här sidan använder inga spårningscookies och ingen annonsspårning.</p>
                    </section>
                </div>
            </main>
        </div>
    );
}
