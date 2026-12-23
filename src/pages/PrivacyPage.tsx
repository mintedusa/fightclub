import SeoHead from '../components/ui/SeoHead';
import { CLUB_INFO } from '../data/clubInfo';

export default function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Politică de Confidențialitate — FightClub Galați"
        description="Informații privind prelucrarea datelor personale și preferințele de cookie-uri pe site-ul FightClub Galați."
        path="/politica-confidentialitate"
        noindex
      />

      <div className="min-h-screen bg-dark pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-medium text-white mb-2">
            Politică de Confidențialitate
          </h1>
          <p className="text-white/65 text-sm mb-10">Ultima actualizare: decembrie 2026</p>

          <div className="space-y-8 text-white/80 leading-relaxed">
            <section>
              <h2 className="text-white text-xl font-medium mb-3">1. Cine suntem</h2>
              <p>
                {CLUB_INFO.name}, {CLUB_INFO.address}.<br />
                Contact:{' '}
                <a href={`mailto:${CLUB_INFO.email}`} className="text-gold hover:underline">
                  {CLUB_INFO.email}
                </a>{' '}
                · {CLUB_INFO.phoneDisplay}
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-medium mb-3">2. Ce date colectăm</h2>
              <p>Colectăm date personale doar atunci când:</p>
              <ul className="list-disc list-inside space-y-1.5 mt-2">
                <li>
                  <strong className="text-white">Formularul de contact</strong> — nume, adresă de email,
                  număr de telefon (opțional), abonament/clasă de interes și mesaj.
                </li>
                <li>
                  <strong className="text-white">Preferințe stocate local</strong> — salvăm alegerea ta din
                  bannerul de cookie-uri în browser (<code className="text-gold">fc_cookie_consent</code>).
                </li>
                <li>
                  <strong className="text-white">Statistici anonime de trafic</strong> — dacă apeși „Accept”
                  în bannerul de cookie-uri, activăm Google Analytics (Consent Mode v2) pentru a înțelege ce pagini sunt utile vizitatorilor.
                </li>
              </ul>
              <p className="mt-2">
                Nu colectăm date de plată pe site, nu folosim formulare de înregistrare cu parolă și nu vindem date către terți.
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-medium mb-3">3. Cum folosim datele</h2>
              <ul className="list-disc list-inside space-y-1.5">
                <li>Răspundem la solicitările trimise prin formularul de contact sau WhatsApp.</li>
                <li>Mesajele din formular sunt transmise prin email către recepția sălii și nu sunt publicate.</li>
                <li>Nu transmitem și nu închiriem datele tale către terți în scop publicitar.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-white text-xl font-medium mb-3">4. Cookie-uri și consimțământ</h2>
              <p>
                Implicit, stocarea analitică este setată pe „denied” (refuzată) prin Google Consent Mode v2.
                Preferința ta este păstrată în <code className="text-gold">localStorage</code> sub cheia{' '}
                <code className="text-gold">fc_cookie_consent</code> și poate fi resetată oricând prin ștergerea datelor site-ului din browser.
              </p>
              <p className="mt-2">
                <strong className="text-white">Harta Google Maps.</strong> Pe prima pagină și pe pagina de contact afișăm
                locația sălii printr-o hartă Google Maps. Harta se încarcă direct de pe serverele Google, indiferent de
                alegerea din bannerul de cookie-uri. Google poate primi adresa ta IP și date despre browser și poate folosi
                cookie-uri proprii, conform{' '}
                <a
                  href="https://policies.google.com/privacy?hl=ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline underline-offset-4"
                >
                  politicii de confidențialitate Google
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-medium mb-3">5. Drepturile tale (GDPR)</h2>
              <p>Conform Regulamentului (UE) 2016/679, ai dreptul să:</p>
              <ul className="list-disc list-inside space-y-1.5 mt-2">
                <li>Accesezi datele personale pe care le deținem despre tine.</li>
                <li>Soliciți rectificarea sau ștergerea datelor.</li>
                <li>Te opui prelucrării datelor sau să îți retragi consimțământul.</li>
                <li>
                  Depui o plângere la <strong className="text-white">ANSPDCP</strong> (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal).
                </li>
              </ul>
              <p className="mt-2">
                Pentru orice solicitare, scrie-ne la{' '}
                <a href={`mailto:${CLUB_INFO.email}`} className="text-gold hover:underline">
                  {CLUB_INFO.email}
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-medium mb-3">6. Securitate</h2>
              <p>
                Site-ul folosește conexiune HTTPS (SSL/TLS), iar formularele de contact sunt transmise securizat către adresa oficială a sălii.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
