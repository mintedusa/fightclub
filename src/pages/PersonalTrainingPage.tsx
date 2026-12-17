import { Link } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';
import ionutImg from '../assets/Ionut.webp';
import { CLUB_INFO, getWhatsAppUrl } from '../data/clubInfo';
import { trackEvent } from '../lib/analytics';

const focusAreas = [
  'Evaluare inițială posturală și a nivelului de condiție fizică',
  'Programe 1-la-1 pentru slăbire, tonifiere sau masă musculară în siguranță',
  'Exerciții adaptate persoanelor cu dureri de spate, genunchi sau umeri',
  'Recuperare medicală / kinetoterapie și reintegrare în efort după accidentări',
];

export default function PersonalTrainingPage() {
  return (
    <>
      <SeoHead
        title="Personal Trainer & Kinetoterapeut Galați — Ionuț Cocoș | FightClub"
        description="Antrenament personal 1-la-1 și kinetoterapie în Galați cu Ionuț Cocoș (FEFS, Kinetoterapie, Personal Trainer) la FightClub Strada Saturn 34."
        path="/antrenament-personal-kinetoterapie"
      />

      <div className="bg-surface pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-gold text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
              Antrenament 1-la-1 & Recuperare · {CLUB_INFO.streetAddress}
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              Personal Trainer & <span className="text-gold">Kinetoterapie</span> în Galați
            </h1>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl">
              Lucrează individual cu <strong>Ionuț Cocoș</strong> — absolvent al Facultății de Educație Fizică și Sport,
              kinetoterapeut și antrenor personal — pentru rezultate sigure, adaptate corpului și ritmului tău.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={getWhatsAppUrl('Bună! Aș dori detalii despre ședințele 1-la-1 de Personal Training / Kinetoterapie cu Ionuț Cocoș.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('pt_whatsapp_click', { trainer: 'ionut_cocos' })}
                className="inline-flex items-center gap-2 bg-gold text-dark font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-gold-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Programează o discuție pe WhatsApp</span>
              </a>
              <Link
                to="/contact?plan=Personal%20Training%20%26%20Kinetoterapie%20(Ionu%C8%9B%20Coco%C8%99)"
                className="inline-flex items-center border border-white/25 hover:border-gold text-white hover:text-gold font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                Solicită ofertă prin formular
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto bg-dark">
              <img
                src={ionutImg}
                alt="Ionuț Cocoș — Personal Trainer și Kinetoterapeut FightClub Galați"
                width={400}
                height={500}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-dark py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-black text-white">Ce lucrăm în sesiunile individuale</h2>
            <ul className="space-y-3">
              {focusAreas.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-white/80 text-sm leading-relaxed">
                  <Check className="w-4 h-4 text-gold mt-1 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-black text-white">Cum începi</h2>
            <ol className="space-y-3 text-white/80 text-sm leading-relaxed list-decimal list-inside">
              <li>Ne trimiți un mesaj pe WhatsApp sau ne suni la {CLUB_INFO.phoneDisplay}.</li>
              <li>Stabilim obiectivul și o scurtă evaluare la sală pe Strada Saturn 34.</li>
              <li>Primești programul tău personalizat și frecvența optimă de antrenament.</li>
            </ol>
            <div className="pt-2">
              <Link to="/ghid/5-greseli-la-inceput-de-sala-kinetoterapeut" className="text-gold text-sm font-semibold hover:underline">
                Citește articolul lui Ionuț: 5 greșeli la început de sală →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
