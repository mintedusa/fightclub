import { ExternalLink, Star } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { reviewHighlights } from '../../data/testimonials';
import { CLUB_INFO } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

export default function TestimonialsSection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 max-w-2xl mx-auto">
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Comunitatea FightClub Galați
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Ce apreciază <span className="text-gold">membrii noștri</span>
          </h2>
          <p className="text-white/75 mt-4 leading-relaxed">
            Transparent și real: consultă recenziile verificate direct pe Google Maps pentru a vedea
            părerile celor care se antrenează zilnic pe Strada Saturn 34.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {reviewHighlights.map((item) => (
            <article
              key={item.id}
              className="bg-dark/60 border border-white/10 rounded-2xl p-6 flex flex-col gap-3"
            >
              <span className="text-gold text-xs font-bold uppercase tracking-widest">
                {item.tag}
              </span>
              <h3 className="text-white text-xl font-bold">{item.title}</h3>
              <p className="text-white/75 text-sm leading-relaxed">{item.summary}</p>
            </article>
          ))}
        </div>

        <div className="bg-dark border border-gold/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-1 mb-2" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold fill-gold" />
              ))}
            </div>
            <h3 className="text-white text-2xl font-bold">
              Recenzii reale pe Google Maps
            </h3>
            <p className="text-white/75 text-sm mt-1 max-w-xl leading-relaxed">
              Vezi toate părerile membrilor noștri direct pe profilul oficial Google sau lasă-ne un feedback după antrenament.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={CLUB_INFO.maps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_maps_reviews_click', { location: 'testimonials' })}
              className="inline-flex items-center gap-2 bg-gold text-dark font-bold text-sm px-6 py-3 rounded-xl hover:bg-gold-dark transition-colors"
            >
              <span>Citește recenziile pe Google</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CLUB_INFO.maps.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 hover:border-gold text-white hover:text-gold font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
            >
              Lasă o recenzie
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
