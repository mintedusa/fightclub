import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../data/clubInfo';
import {
  FITNESS_MONTHLY_PRICE,
  STUDENT_MONTHLY_PRICE,
  multiMonthOffers,
} from '../../data/pricing';
import { trackEvent } from '../../lib/analytics';

type Goal = 'test' | 'fitness' | 'classes' | 'both' | 'student';
type Horizon = '1m' | '3m' | '6m' | '12m';
type Frequency = '2x' | '3x' | 'unlimited';

function computeRecommendation(goal: Goal, horizon: Horizon, frequency: Frequency) {
  if (goal === 'test') {
    return {
      title: '7 zile Experience — 59 RON',
      subtitle: 'sau 14 zile Experience — 119 RON',
      reason: 'Încerci sala, atmosfera și clasele fără angajament lunar înainte de a alege un abonament.',
      planSlug: '7 zile Experience (59 RON)',
      savings: null as string | null,
    };
  }

  if (goal === 'student') {
    const monthlySavings = FITNESS_MONTHLY_PRICE - STUDENT_MONTHLY_PRICE;
    return {
      title: `Elevi & Studenți Full Fitness All Day — ${STUDENT_MONTHLY_PRICE} RON / lună`,
      subtitle: 'Acces complet în sala de fitness la tarif preferențial',
      reason: `Economisești ${monthlySavings} RON în fiecare lună față de abonamentul standard de fitness (${FITNESS_MONTHLY_PRICE} RON).`,
      planSlug: `Elevi și Studenți (${STUDENT_MONTHLY_PRICE} RON/lună)`,
      savings: `Economisești ${monthlySavings} RON / lună`,
    };
  }

  if (goal === 'fitness') {
    const fitnessOffer = multiMonthOffers.find((o) => o.id === 'fitness')!;
    const rowForMonths = (months: number) => fitnessOffer.rows.find((r) => r.months === months)!;
    const formatLongTerm = (months: number) => {
      const row = rowForMonths(months);
      const diff = fitnessOffer.baseMonthly * months - row.total;
      const suffix = months === 12 ? 'pe an' : 'față de plata lunară';
      return {
        title: `Fitness ${row.period} — ${row.total} RON (${row.monthly} RON / lună)`,
        savings: diff > 0 ? `Economisești ${diff} RON ${suffix}` : null,
      };
    };
    const map: Record<Horizon, { title: string; savings: string | null }> = {
      '1m': { title: `Fitness Lunar — ${FITNESS_MONTHLY_PRICE} RON / lună`, savings: null },
      '3m': formatLongTerm(3),
      '6m': formatLongTerm(6),
      '12m': formatLongTerm(12),
    };
    const pick = map[horizon];
    return {
      title: pick.title,
      subtitle: 'Acces în zona de aparate și greutăți (L–V 06–22, S–D 08–20)',
      reason: 'Ideal dacă preferi să te antrenezi la propriul program pe aparatele moderne din sală.',
      planSlug: pick.title,
      savings: pick.savings,
    };
  }

  if (goal === 'classes') {
    if (horizon === '1m') {
      if (frequency === '2x') {
        return {
          title: 'Clase de Grup 8 ședințe / lună — 259 RON',
          subtitle: 'Ideal pentru 2 clase pe săptămână',
          reason: 'Plătești doar pentru ritmul de 2 clase/săptămână, fără costuri în plus.',
          planSlug: 'Clase 8 ședințe (259 RON)',
          savings: 'Economisești 40 RON/lună față de Full Access',
        };
      }
      if (frequency === '3x') {
        return {
          title: 'Clase de Grup 12 ședințe / lună — 279 RON',
          subtitle: 'Ideal pentru 3 clase pe săptămână',
          reason: 'Cel mai echilibrat plan dacă vii constant de 3 ori pe săptămână la clasele de grup.',
          planSlug: 'Clase 12 ședințe (279 RON)',
          savings: 'Economisești 20 RON/lună față de Full Access',
        };
      }
      return {
        title: 'Clase de Grup Full Access — 299 RON / lună',
        subtitle: 'Zilnic, luni – sâmbătă',
        reason: 'Libertate totală să participi la orice clasă (Mortal Kombat, Bosu, Pilates, SuperFit, Body Pump).',
        planSlug: 'Clase Full Access (299 RON)',
        savings: null,
      };
    }

    const map: Record<Exclude<Horizon, '1m'>, { title: string; savings: string }> = {
      '3m': { title: 'Clase de Grup 3 Luni — 849 RON (283 RON / lună)', savings: 'Economisești 48 RON' },
      '6m': { title: 'Clase de Grup 6 Luni — 1599 RON (266 RON / lună)', savings: 'Economisești 195 RON' },
      '12m': { title: 'Clase de Grup 12 Luni — 2799 RON (233 RON / lună)', savings: 'Economisești 789 RON pe an' },
    };
    const pick = map[horizon];
    return {
      title: pick.title,
      subtitle: 'Acces nelimitat la clasele de grup Luni–Sâmbătă',
      reason: 'Prețul lunar scade semnificativ când alegi continuitatea pe 3–12 luni.',
      planSlug: pick.title,
      savings: pick.savings,
    };
  }

  // goal === 'both'
  const comboMap: Record<Horizon, { title: string; savings: string | null }> = {
    '1m': { title: 'Clase de Grup + Fitness Full Access — 329 RON / lună', savings: 'Doar +30 RON în plus față de clasele Full Access pentru acces complet și la sală' },
    '3m': { title: 'Clase + Fitness 3 Luni — 899 RON (299 RON / lună)', savings: 'Economisești 88 RON față de plata lunară' },
    '6m': { title: 'Clase + Fitness 6 Luni — 1699 RON (283 RON / lună)', savings: 'Economisești 275 RON față de plata lunară' },
    '12m': { title: 'Clase + Fitness 12 Luni — 2999 RON (249 RON / lună)', savings: 'Economisești 949 RON pe an' },
  };
  const combo = comboMap[horizon];
  return {
    title: combo.title,
    subtitle: 'Combinația completă: toate clasele de grup + sala de fitness zilnic',
    reason: 'Poți combina clasele de grup cu antrenamente suplimentare în zona de aparate și cardio.',
    planSlug: combo.title,
    savings: combo.savings,
  };
}

export default function PlanRecommender() {
  const [goal, setGoal] = useState<Goal>('classes');
  const [frequency, setFrequency] = useState<Frequency>('3x');
  const [horizon, setHorizon] = useState<Horizon>('1m');

  const rec = computeRecommendation(goal, horizon, frequency);

  const btnCls = (active: boolean) =>
    `px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors text-left ${
      active
        ? 'bg-gold text-dark border-gold'
        : 'bg-dark/60 text-white/80 border-white/15 hover:border-gold/50 hover:text-white'
    }`;

  return (
    <section aria-label="Calculator recomandare abonament" className="py-12 bg-surface border-y border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">
            Selector rapid de abonament
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Nu știi ce plan ți se potrivește? Află în 10 secunde
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-white text-sm font-semibold mb-2.5">1. Ce vrei să faci la sală?</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setGoal('test')} className={btnCls(goal === 'test')}>
                  Vreau doar să testez prima dată
                </button>
                <button type="button" onClick={() => setGoal('classes')} className={btnCls(goal === 'classes')}>
                  Clase de grup (Aerobic / Pilates)
                </button>
                <button type="button" onClick={() => setGoal('fitness')} className={btnCls(goal === 'fitness')}>
                  Doar sală Fitness
                </button>
                <button type="button" onClick={() => setGoal('both')} className={btnCls(goal === 'both')}>
                  Clase + Fitness
                </button>
                <button type="button" onClick={() => setGoal('student')} className={btnCls(goal === 'student')}>
                  Sunt Elev / Student
                </button>
              </div>
            </div>

            {goal === 'classes' && horizon === '1m' && (
              <div>
                <p className="text-white text-sm font-semibold mb-2.5">2. Cât de des poți ajunge?</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setFrequency('2x')} className={btnCls(frequency === '2x')}>
                    2 ori / săptămână
                  </button>
                  <button type="button" onClick={() => setFrequency('3x')} className={btnCls(frequency === '3x')}>
                    3 ori / săptămână
                  </button>
                  <button type="button" onClick={() => setFrequency('unlimited')} className={btnCls(frequency === 'unlimited')}>
                    4+ ori / săptămână
                  </button>
                </div>
              </div>
            )}

            {(goal === 'fitness' || goal === 'classes' || goal === 'both') && (
              <div>
                <p className="text-white text-sm font-semibold mb-2.5">
                  {goal === 'classes' && horizon === '1m' ? '3.' : '2.'} Pe ce durată preferi?
                </p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setHorizon('1m')} className={btnCls(horizon === '1m')}>
                    1 lună
                  </button>
                  <button type="button" onClick={() => setHorizon('3m')} className={btnCls(horizon === '3m')}>
                    3 luni
                  </button>
                  <button type="button" onClick={() => setHorizon('6m')} className={btnCls(horizon === '6m')}>
                    6 luni
                  </button>
                  <button type="button" onClick={() => setHorizon('12m')} className={btnCls(horizon === '12m')}>
                    12 luni (cel mai avantajos)
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-dark rounded-2xl p-6 border border-gold/40 space-y-4">
            <p className="text-gold text-xs font-bold uppercase tracking-widest">Recomandarea potrivită</p>
            <h3 className="text-white text-2xl font-black leading-snug">{rec.title}</h3>
            <p className="text-gold text-sm font-semibold">{rec.subtitle}</p>
            <p className="text-white/75 text-sm leading-relaxed">{rec.reason}</p>
            {rec.savings && (
              <p className="text-emerald-400 text-xs font-bold">{rec.savings}</p>
            )}

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(`Bună! Recomandarea de pe site pentru mine este: ${rec.planSlug}. Aș dori să îl activez.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('recommender_whatsapp_click', { plan: rec.planSlug })}
                className="inline-flex items-center gap-2 bg-gold text-dark font-bold text-sm px-5 py-3 rounded-xl hover:bg-gold-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Rezervă pe WhatsApp</span>
              </a>
              <Link
                to={`/contact?plan=${encodeURIComponent(rec.planSlug)}`}
                className="inline-flex items-center text-white/85 hover:text-gold text-sm font-semibold px-3 py-3"
              >
                Formular contact →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
