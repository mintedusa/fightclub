import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { scheduleClasses, scheduleEntries } from '../../data/schedule';
import type { DayKey } from '../../types';
import { trackEvent } from '../../lib/analytics';

const HERO_VIDEO_DESKTOP = `${import.meta.env.BASE_URL}hero-desktop.mp4`;
const HERO_VIDEO_MOBILE = `${import.meta.env.BASE_URL}hero-mobile.mp4`;
const HERO_POSTER_DESKTOP = `${import.meta.env.BASE_URL}hero-poster.jpg`;
const HERO_POSTER_MOBILE = `${import.meta.env.BASE_URL}hero-mobile-poster.jpg`;

const WEEK: { key: DayKey; label: string }[] = [
  { key: 'duminica', label: 'duminică' },
  { key: 'luni', label: 'luni' },
  { key: 'marti', label: 'marți' },
  { key: 'miercuri', label: 'miercuri' },
  { key: 'joi', label: 'joi' },
  { key: 'vineri', label: 'vineri' },
  { key: 'sambata', label: 'sâmbătă' },
];

const classTitles = Object.fromEntries(scheduleClasses.map((c) => [c.id, c.title]));

export default function HeroSection() {
  // null la prerender: ziua se află abia în browser, până atunci arătăm lunea
  const [todayIdx, setTodayIdx] = useState<number | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [posterSrc, setPosterSrc] = useState<string>(HERO_POSTER_DESKTOP);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTodayIdx(new Date().getDay());
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPosterSrc(isMobile ? HERO_POSTER_MOBILE : HERO_POSTER_DESKTOP);
    if (!prefersReducedMotion) {
      setVideoSrc(isMobile ? HERO_VIDEO_MOBILE : HERO_VIDEO_DESKTOP);
    }
  }, []);

  const isOpenToday = todayIdx !== null && todayIdx !== 0;
  const day = WEEK[isOpenToday ? todayIdx : 1];
  const dayClasses = scheduleEntries
    .filter((e) => e.day === day.key)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <section
      id="hero"
      className="relative min-h-svh flex flex-col overflow-hidden bg-dark"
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

        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/60 to-dark/20" />
      </div>

      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-10 w-full">
        <div className="max-w-2xl">
          <h1 className="text-[40px] sm:text-6xl lg:text-7xl font-medium leading-[1.08] text-white mb-5 text-balance">
            Clase de grup și sală de fitness în Galați
          </h1>

          <p className="text-white/85 text-base sm:text-xl leading-relaxed mb-8 max-w-xl">
            Mortal Kombat, Bosu, Body Pump, Pilates și SuperFit, pe Strada Saturn 34.
            De luni până vineri, clasa de la 16:30 e pentru începători.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/experience"
              onClick={() => trackEvent('hero_cta_click', { target: 'experience' })}
              className="bg-gold text-dark font-medium px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors"
            >
              Încearcă 7 zile cu 59 RON
            </Link>

            <Link
              to="/orar"
              onClick={() => trackEvent('hero_cta_click', { target: 'schedule' })}
              className="bg-surface-2/90 text-white font-medium px-5 py-3 rounded-lg hover:bg-surface-2 transition-colors"
            >
              Vezi orarul
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-dark/85 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-28 md:pb-6 md:flex md:items-center md:gap-10">
          <h2 className="text-white text-xl font-medium shrink-0 mb-3 md:mb-0">
            {isOpenToday ? `Azi, ${day.label}` : 'Clasele de luni'}
          </h2>
          <ol className="flex-1 grid md:grid-flow-col md:auto-cols-fr gap-x-6 md:max-w-5xl">
            {dayClasses.map((e) => (
              <li key={e.startTime} className="flex md:block items-baseline gap-4 py-1">
                <span className="block w-14 text-gold font-display text-lg md:text-2xl font-medium tabular-nums">
                  {e.startTime}
                </span>
                <span className="block text-white/85 text-sm">{classTitles[e.classId]}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
