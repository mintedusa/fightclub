import { Link } from 'react-router-dom';
import { Check, MessageCircle, Clock } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';
import { CLUB_ADVANTAGES, CLUB_INFO, getWhatsAppUrl } from '../data/clubInfo';
import { faqItems } from '../data/faq';
import { trackEvent } from '../lib/analytics';

const beginnerSchedule = [
  { day: 'Luni', time: '16:30 – 17:30', title: 'Body Kombat (Începători)', slug: 'body-kombat' },
  { day: 'Marți', time: '16:30 – 17:30', title: 'Tabata (Începători)', slug: 'tabata' },
  { day: 'Miercuri', time: '16:30 – 17:30', title: 'Pilates (Toate nivelele)', slug: 'pilates' },
  { day: 'Joi', time: '16:30 – 17:30', title: 'SuperFit (Începători)', slug: 'superfit' },
  { day: 'Vineri', time: '16:30 – 17:30', title: 'Pilates (Toate nivelele)', slug: 'pilates' },
  { day: 'Sâmbătă', time: '08:30 – 09:30', title: 'Aerobic Stretching', slug: 'aerobic-stretching' },
];

export default function ExperiencePage() {
  return (
    <>
      <SeoHead
        title="7 Zile Experience (59 RON) — Începe la FightClub Galați"
        description="Testează FightClub Galați timp de 7 zile cu doar 59 RON (sau 14 zile la 119 RON). Sală modernă pe Strada Saturn 34, ventilație cu aer purificat și clase speciale pentru începători la 16:30."
        path="/experience"
      />

      <div className="bg-surface pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-gold text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
            Ofertă pentru prima vizită · {CLUB_INFO.streetAddress}, {CLUB_INFO.city}
          </p>
          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight">
            Testează FightClub <span className="text-gold">7 zile cu 59 RON</span>
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Vrei să vezi atmosfera, echipamentele și cum te simți la clase înainte să alegi un abonament lunar?
            Începe cu pachetul Experience de 7 zile (59 RON) sau 14 zile (119 RON).
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={getWhatsAppUrl('Bună! Vreau să activez oferta 7 zile Experience (59 RON) la FightClub Galați.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('experience_whatsapp_click', { package: '7_days' })}
              className="inline-flex items-center gap-2 bg-gold text-dark font-bold px-7 py-4 rounded-xl text-base hover:bg-gold-dark transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Activează pe WhatsApp</span>
            </a>
            <Link
              to="/contact?plan=7%20zile%20Experience%20(59%20RON)"
              className="inline-flex items-center border border-white/25 hover:border-gold text-white hover:text-gold font-bold px-7 py-4 rounded-xl text-base transition-colors"
            >
              Sau lasă datele în formular
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-dark py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface border border-gold/40 rounded-2xl p-7 flex flex-col justify-between gap-4">
              <div>
                <p className="text-gold text-xs font-bold uppercase tracking-widest">Opțiunea 1</p>
                <h2 className="text-3xl font-black text-white mt-1">7 Zile Experience — 59 RON</h2>
                <p className="text-white/75 text-sm leading-relaxed mt-2">
                  Ideal pentru prima săptămână: testezi sala modernă și intri în ritmul claselor de grup fără obligații pe termen lung.
                </p>
              </div>
              <a
                href={getWhatsAppUrl('Bună! Vreau oferta 7 zile Experience (59 RON).')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center bg-gold text-dark font-bold text-sm px-5 py-3 rounded-xl hover:bg-gold-dark transition-colors"
              >
                Rezervă 7 zile (59 RON)
              </a>
            </div>

            <div className="bg-surface border border-white/10 rounded-2xl p-7 flex flex-col justify-between gap-4">
              <div>
                <p className="text-gold text-xs font-bold uppercase tracking-widest">Opțiunea 2</p>
                <h2 className="text-3xl font-black text-white mt-1">14 Zile Experience — 119 RON</h2>
                <p className="text-white/75 text-sm leading-relaxed mt-2">
                  Două săptămâni complete în care poți încerca atât clase cardio, cât și Pilates, Bosu sau antrenamentele de fitness.
                </p>
              </div>
              <a
                href={getWhatsAppUrl('Bună! Vreau oferta 14 zile Experience (119 RON).')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center border border-gold/50 text-gold font-bold text-sm px-5 py-3 rounded-xl hover:bg-gold hover:text-dark transition-colors"
              >
                Rezervă 14 zile (119 RON)
              </a>
            </div>
          </div>

          {/* Beginner friendly schedule */}
          <section className="space-y-6">
            <div className="max-w-2xl">
              <p className="text-gold text-xs font-bold uppercase tracking-widest">
                Recomandat pentru prima săptămână
              </p>
              <h2 className="text-3xl font-black text-white mt-1">
                Clase potrivite pentru începători (ora 16:30)
              </h2>
              <p className="text-white/75 text-sm leading-relaxed mt-2">
                Nu trebuie să fii deja în formă ca să începi. La clasele de la 16:30 ritmul este adaptat și fiecare exercițiu este explicat clar.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {beginnerSchedule.map((item) => (
                <Link
                  key={`${item.day}-${item.slug}`}
                  to={`/clase/${item.slug}`}
                  className="bg-surface border border-white/10 hover:border-gold/50 rounded-xl p-4 transition-colors block"
                >
                  <p className="text-gold text-xs font-bold uppercase tracking-wider">{item.day}</p>
                  <p className="text-white font-bold text-base mt-1">{item.title}</p>
                  <p className="text-white/70 text-xs mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    <span>{item.time}</span>
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Benefits */}
          <section className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="text-2xl font-black text-white">Ce găsești la FightClub Galați</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CLUB_ADVANTAGES.map((adv) => (
                <div key={adv.id} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-white font-bold text-sm">{adv.title}</h3>
                    <p className="text-white/75 text-xs leading-relaxed mt-0.5">{adv.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mini FAQ */}
          <section className="space-y-4">
            <h2 className="text-2xl font-black text-white">Întrebări rapide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqItems.slice(0, 4).map((faq) => (
                <div key={faq.id} className="bg-surface border border-white/10 rounded-2xl p-5">
                  <h3 className="text-white font-bold text-sm mb-2">{faq.question}</h3>
                  <p className="text-white/75 text-xs leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
