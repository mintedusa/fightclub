import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, Check, MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import {
  FITNESS_MONTHLY_PRICE,
  STUDENT_MONTHLY_PRICE,
  multiMonthOffers,
  experienceOffers,
  groupClassPlans,
  studentBenefits,
} from '../../data/pricing';
import { CLUB_INFO, getWhatsAppUrl } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

interface PricingSectionProps {
  hideHeader?: boolean;
}

export default function PricingSection({ hideHeader = false }: PricingSectionProps) {
  const titleRef = useScrollAnimation<HTMLDivElement>();

  const planActionHref = (planName: string) =>
    getWhatsAppUrl(`Bună! Vreau informații / activare pentru abonamentul: ${planName}.`);

  return (
    <section className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {!hideHeader && (
          <div ref={titleRef} className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Abonamente
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-2">
              Planuri & <span className="text-gold">Prețuri</span>
            </h2>
            <p className="text-white/75 text-sm sm:text-base mt-3 leading-relaxed">
              Abonamentele se activează direct la recepție (Strada Saturn 34) sau rapid prin WhatsApp și telefon.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Abonamente Lunare */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gold mb-6 text-center lg:text-left">
              Abonamente Lunare & Experience
            </h3>

            <div className="flex flex-col gap-4">
              {/* FITNESS */}
              <div className="bg-surface border border-white/10 rounded-2xl p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gold mb-1">Fitness</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-black text-white">{FITNESS_MONTHLY_PRICE}</span>
                    <span className="text-white/75 text-sm">RON / lună</span>
                  </div>
                </div>
                <a
                  href={planActionHref(`Fitness — ${FITNESS_MONTHLY_PRICE} RON / lună`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('pricing_cta_click', { plan: `Fitness ${FITNESS_MONTHLY_PRICE}` })}
                  className="text-xs font-bold text-gold border border-gold/40 hover:bg-gold hover:text-dark px-4 py-2.5 rounded-xl transition-colors shrink-0"
                >
                  Alege planul
                </a>
              </div>

              {/* OFERTĂ EXPERIENCE */}
              <div className="bg-surface border border-gold/30 rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <p className="text-xs font-black uppercase tracking-widest text-gold">
                    Ofertă Experience (pentru prima vizită)
                  </p>
                  <Link to="/experience" className="text-xs font-semibold text-white/80 hover:text-gold underline">
                    Detalii
                  </Link>
                </div>
                <div className="flex flex-col gap-3">
                  {experienceOffers.map((exp, idx) => (
                    <Fragment key={exp.id}>
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <span className="text-white font-semibold text-sm block">{exp.label}</span>
                          <span className="text-white/65 text-xs">{exp.summary}</span>
                        </div>
                        <div className="flex items-baseline gap-1 shrink-0">
                          <span className="text-2xl font-black text-gold">{exp.price}</span>
                          <span className="text-white/75 text-xs">RON</span>
                        </div>
                      </div>
                      {idx === 0 && <div className="h-px bg-white/10" />}
                    </Fragment>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href={planActionHref('Ofertă Experience (7 zile 59 RON / 14 zile 119 RON)')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('pricing_cta_click', { plan: 'Experience' })}
                    className="inline-flex items-center gap-1.5 bg-gold text-dark font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-gold-dark transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Rezervă pe WhatsApp</span>
                  </a>
                  <Link
                    to="/contact?plan=7%20zile%20Experience%20(59%20RON)"
                    className="inline-flex items-center text-white/80 hover:text-gold text-xs font-semibold px-3 py-2"
                  >
                    Sau lasă un mesaj →
                  </Link>
                </div>
              </div>

              {/* CLASE DE GRUP */}
              <div className="bg-surface border border-white/10 rounded-2xl p-6">
                <p className="text-xs font-black uppercase tracking-widest text-gold mb-4">Clase de Grup</p>
                <div className="flex flex-col gap-3">
                  {groupClassPlans.map((plan) => (
                    <Fragment key={plan.label}>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-white text-sm font-medium block">{plan.label}</span>
                          <span className="text-white/60 text-xs">{plan.sessionsPerWeek}</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-black text-white">{plan.price}</span>
                          <span className="text-white/75 text-xs">RON</span>
                        </div>
                      </div>
                      <div className="h-px bg-white/10" />
                    </Fragment>
                  ))}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white text-sm font-semibold">Full Access</p>
                      <p className="text-white/65 text-xs">zilnic, luni – sâmbătă</p>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-white">299</span>
                      <span className="text-white/75 text-xs">RON</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CLASE DE GRUP + FITNESS */}
              <div className="bg-surface border border-white/10 rounded-2xl p-6">
                <p className="text-xs font-black uppercase tracking-widest text-gold mb-3">
                  Clase de Grup + Fitness
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-semibold">Full Access</p>
                    <p className="text-white/65 text-xs">zilnic, luni – sâmbătă + acces complet fitness</p>
                  </div>
                  <div className="flex items-baseline gap-1 shrink-0">
                    <span className="text-2xl font-black text-white">329</span>
                    <span className="text-white/75 text-xs">RON</span>
                  </div>
                </div>
              </div>

              {/* FAMILY */}
              <div className="bg-surface border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                  <p className="text-xs font-black uppercase tracking-widest text-gold">Ofertă Family</p>
                </div>
                <p className="text-white/80 text-sm mb-3 leading-relaxed">
                  Pentru cei cu abonament la clase care vor să aducă și o persoană la fitness — persoana de la fitness plătește doar:
                </p>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-3xl font-black text-white">149</span>
                  <span className="text-white/75 text-sm">RON / lună</span>
                </div>
                <p className="text-white/60 text-xs">
                  Condiție: abonamentele trebuie făcute în același timp.
                </p>
              </div>

              {/* ELEVI ȘI STUDENȚI */}
              <div className="bg-surface border border-gold/40 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                  <p className="text-xs font-black uppercase tracking-widest text-gold">
                    Ofertă Elevi și Studenți · Cea mai bună ofertă
                  </p>
                </div>
                <p className="text-white text-base font-bold mb-2">Full Fitness All Day</p>
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="text-4xl font-black text-gold">{STUDENT_MONTHLY_PRICE}</span>
                  <span className="text-white/75 text-sm">RON / lună</span>
                </div>
                <ul className="flex flex-col gap-2 mb-4">
                  {studentBenefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-white/80 text-xs leading-relaxed">
                      <Check className="w-4 h-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={planActionHref(`Ofertă Elevi și Studenți — ${STUDENT_MONTHLY_PRICE} RON / lună`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('pricing_cta_click', { plan: `Elevi Studenti ${STUDENT_MONTHLY_PRICE}` })}
                  className="inline-flex items-center gap-2 bg-gold text-dark font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-gold-dark transition-colors"
                >
                  Activează oferta elevi/studenți
                </a>
              </div>
            </div>
          </div>

          {/* Right: Oferte 3/6/12 Luni */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gold mb-6 text-center lg:text-left">
              Oferte Abonamente 3, 6 și 12 Luni
            </h3>

            <div className="flex flex-col gap-6">
              {multiMonthOffers.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-surface border border-white/10 rounded-2xl overflow-hidden"
                >
                  <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-2">
                    <p className="text-xs font-black uppercase tracking-widest text-gold">{cat.label}</p>
                    <a
                      href={planActionHref(`Abonament ${cat.label} pe termen lung`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/75 hover:text-gold font-semibold"
                    >
                      Solicită →
                    </a>
                  </div>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-t border-white/10">
                        <th scope="col" className="text-left px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white/60">
                          Perioadă
                        </th>
                        <th scope="col" className="text-right px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white/60">
                          Preț total
                        </th>
                        <th scope="col" className="text-right px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white/60">
                          Echivalent lunar
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {cat.rows.map((row, i) => (
                        <tr
                          key={row.period}
                          className={`border-t border-white/10 ${i === 2 ? 'bg-gold/10' : ''}`}
                        >
                          <td className="px-5 py-3.5 font-semibold text-white">{row.period}</td>
                          <td className="px-5 py-3.5 text-right text-white">{row.total} RON</td>
                          <td className={`px-5 py-3.5 text-right font-bold ${i === 2 ? 'text-gold' : 'text-white/80'}`}>
                            {row.monthly} RON / lună
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}

              <div className="bg-surface border border-white/10 rounded-2xl p-6">
                <h4 className="text-white font-bold text-lg mb-2">
                  Cauți Antrenor Personal sau Kinetoterapie?
                </h4>
                <p className="text-white/75 text-sm leading-relaxed mb-4">
                  Lucrează 1-la-1 cu Ionuț Cocoș (Personal Trainer & Kinetoterapeut) pentru programe adaptate posturii, obiectivelor tale sau recuperării medicale.
                </p>
                <Link
                  to="/antrenament-personal-kinetoterapie"
                  className="inline-block text-gold text-sm font-bold hover:underline"
                >
                  Vezi detalii Antrenament Personal & Kineto →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* GMA CTA */}
        <div className="mt-14 text-center pt-10 border-t border-white/10">
          <p className="text-white/80 text-sm mb-4">
            Descarcă aplicația <span className="text-gold font-semibold">GMA</span> pentru orar, rezervări și gestionarea abonamentului
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <a
              href={CLUB_INFO.gmaApp.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('gma_download_click', { store: 'app_store', location: 'pricing' })}
              className="flex items-center gap-2 bg-surface hover:bg-surface-2 border border-white/15 hover:border-gold/50 text-white px-5 py-2.5 rounded-xl transition-colors text-sm font-semibold"
            >
              App Store
            </a>
            <a
              href={CLUB_INFO.gmaApp.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('gma_download_click', { store: 'google_play', location: 'pricing' })}
              className="flex items-center gap-2 bg-surface hover:bg-surface-2 border border-white/15 hover:border-gold/50 text-white px-5 py-2.5 rounded-xl transition-colors text-sm font-semibold"
            >
              Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
