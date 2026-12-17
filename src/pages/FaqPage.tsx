import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import FaqSection from '../components/sections/FaqSection';
import { faqItems } from '../data/faq';
import { getWhatsAppUrl } from '../data/clubInfo';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <SeoHead
        title="Întrebări Frecvente (FAQ) | FightClub Galați"
        description="Răspunsuri rapide despre prima vizită, clasele de începători de la 16:30, aplicația GMA, oferta 7 zile Experience, Elevi & Studenți și programul sălii."
        path="/intrebari-frecvente"
        jsonLd={faqSchema}
      />

      <div className="pt-32 pb-12 bg-surface text-center px-4">
        <span className="text-gold text-sm font-bold uppercase tracking-widest">
          Informații utile
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
          Întrebări <span className="text-gold">Frecvente</span>
        </h1>
        <p className="text-white/75 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Tot ce trebuie să știi înainte de primul antrenament la FightClub Galați.
        </p>
      </div>

      <FaqSection hideHeader />

      <div className="bg-surface py-12 px-4 text-center">
        <p className="text-white font-semibold mb-4">Mai ai o întrebare care nu este în listă?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-dark font-bold text-sm px-6 py-3 rounded-xl hover:bg-gold-dark transition-colors"
          >
            Întreabă pe WhatsApp
          </a>
          <Link
            to="/contact"
            className="border border-white/25 hover:border-gold text-white hover:text-gold font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Mergi la Contact
          </Link>
        </div>
      </div>
    </>
  );
}
