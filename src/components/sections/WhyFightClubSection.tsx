import { Wind, QrCode, Dumbbell, Clock } from 'lucide-react';
import { CLUB_ADVANTAGES } from '../../data/clubInfo';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const iconMap = {
  'aer-purificat': Wind,
  'acces-inteligent': QrCode,
  'aparatura-noua': Dumbbell,
  'incepatori-1630': Clock,
} as const;

export default function WhyFightClubSection() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="avantaje" ref={ref} className="py-20 bg-dark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-gold text-sm font-bold uppercase tracking-widest mb-2">
            De ce FightClub Galați
          </p>
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Confort, aer curat și <span className="text-gold">antrenamente reale</span>
          </h2>
          <p className="text-white/75 text-base leading-relaxed mt-4">
            Indiferent dacă vii prima dată la sală sau cauți clase intense de grup,
            găsești un spațiu aerisit, bine organizat și instructori care te ghidează constant.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLUB_ADVANTAGES.map((adv) => {
            const Icon = iconMap[adv.id];
            return (
              <article
                key={adv.id}
                className="bg-surface rounded-2xl p-6 border border-white/10 flex flex-col gap-3"
              >
                <Icon className="w-7 h-7 text-gold shrink-0" aria-hidden="true" />
                <h3 className="text-white text-xl font-bold leading-snug">{adv.title}</h3>
                <p className="text-white/75 text-sm leading-relaxed">{adv.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
