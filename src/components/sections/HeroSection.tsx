import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { CLUB_INFO, getWhatsAppUrl } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

const HERO_VIDEO_DESKTOP = `${import.meta.env.BASE_URL}hero-desktop.mp4`;
const HERO_VIDEO_MOBILE = `${import.meta.env.BASE_URL}hero-mobile.mp4`;
const HERO_POSTER_DESKTOP = `${import.meta.env.BASE_URL}hero-poster.jpg`;
const HERO_POSTER_MOBILE = `${import.meta.env.BASE_URL}hero-mobile-poster.jpg`;

export default function HeroSection() {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [posterSrc, setPosterSrc] = useState<string>(HERO_POSTER_DESKTOP);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPosterSrc(isMobile ? HERO_POSTER_MOBILE : HERO_POSTER_DESKTOP);
    if (!prefersReducedMotion) {
      setVideoSrc(isMobile ? HERO_VIDEO_MOBILE : HERO_VIDEO_DESKTOP);
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[640px] h-screen flex items-center overflow-hidden bg-dark"
    >
      <div ref={bgRef} className="absolute inset-0">
        <picture>
          <source media="(max-width: 767px)" srcSet={HERO_POSTER_MOBILE} />
          <img
            src={HERO_POSTER_DESKTOP}
            alt="Antrenament la FightClub Galați"
            width={1280}
            height={720}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>

        {videoSrc && (
          <video
            key={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            poster={posterSrc}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          <p className="text-gold text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3">
            Sală de Fitness & Aerobic · {CLUB_INFO.streetAddress}, {CLUB_INFO.city}
          </p>

          <h1 className="text-5xl sm:text-7xl font-black leading-[1.05] text-white mb-5">
            Forjează-ți <span className="text-gold">Limitele</span>
          </h1>

          <p className="text-white/85 text-base sm:text-xl leading-relaxed mb-8 max-w-xl">
            Clase de grup cu instructori dedicați — Mortal Kombat, Bosu, Body Pump,
            Pilates și SuperFit — plus zonă modernă de fitness cu aer purificat și acces inteligent.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/experience"
              onClick={() => trackEvent('hero_cta_click', { target: 'experience' })}
              className="bg-gold text-dark font-bold px-7 py-3.5 rounded-xl text-base hover:bg-gold-dark transition-colors"
            >
              Încearcă 7 zile — 59 RON
            </Link>

            <Link
              to="/orar"
              onClick={() => trackEvent('hero_cta_click', { target: 'schedule' })}
              className="border border-white/60 text-white font-bold px-6 py-3.5 rounded-xl text-base hover:border-gold hover:text-gold transition-colors"
            >
              Vezi Orar & Clase
            </Link>

            <a
              href={getWhatsAppUrl('Bună! Vreau să încep cu oferta 7 zile Experience (59 RON) la FightClub Galați.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
              className="inline-flex items-center gap-2 text-white/90 hover:text-gold font-semibold px-3 py-3 text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Întreabă pe WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#avantaje"
        aria-label="Derulează în jos"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 text-gold hover:text-white transition-colors hidden md:inline-flex"
      >
        <ChevronDown className="w-7 h-7 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
