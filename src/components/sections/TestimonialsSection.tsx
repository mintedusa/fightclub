import { ExternalLink } from 'lucide-react';
import { CLUB_INFO } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-medium text-white">Ce spun membrii, pe Google</h2>
          <p className="text-white/75 mt-3 leading-relaxed">
            Recenziile sunt scrise de oameni care se antrenează aici. Le citești direct pe profilul
            nostru, nefiltrate.
          </p>
        </div>

        <a
          href={CLUB_INFO.maps.placeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('google_maps_reviews_click', { location: 'testimonials' })}
          className="self-start md:self-auto inline-flex items-center gap-2 bg-surface-2 text-white font-medium px-5 py-3 rounded-lg hover:bg-white/15 transition-colors shrink-0"
        >
          <span>Citește recenziile</span>
          <ExternalLink className="w-4 h-4 text-white/60" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
