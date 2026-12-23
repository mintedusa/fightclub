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

      <div className="pt-32 pb-12 max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
          Întrebări Frecvente
        </h1>
        <p className="text-white/75 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
          Tot ce trebuie să știi înainte de primul antrenament la FightClub Galați.
        </p>
      </div>

      <FaqSection hideHeader />

      <div className="bg-surface py-12 px-4 text-center">
        <p className="text-white font-medium mb-4">Mai ai o întrebare care nu este în listă?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-dark font-medium text-sm px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors"
          >
            Întreabă pe WhatsApp
          </a>
          <Link
            to="/contact"
            className="border border-white/25 hover:border-gold text-white hover:text-gold font-medium text-sm px-6 py-3 rounded-lg transition-colors"
          >
            Mergi la Contact
          </Link>
        </div>
      </div>
    </>
  );
}
