import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  X,
  Home,
  Dumbbell,
  CalendarDays,
  Users,
  Tag,
  Film,
  BookOpen,
  Star,
} from 'lucide-react';
import type { NavItem } from '../../types';
import { CLUB_INFO } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

const mobileMenuItems = [
  { label: 'Acasă', href: '/', Icon: Home },
  { label: 'Clase', href: '/clase', Icon: Dumbbell },
  { label: 'Orar', href: '/orar', Icon: CalendarDays },
  { label: 'Traineri', href: '/traineri', Icon: Users },
  { label: 'Prețuri', href: '/preturi', Icon: Tag },
  { label: 'Ghid', href: '/ghid', Icon: BookOpen },
  { label: 'Galerie', href: '/galerie', Icon: Film },
];

const desktopNavItems: NavItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Clase', href: '/clase' },
  { label: 'Orar', href: '/orar' },
  { label: 'Traineri', href: '/traineri' },
  { label: 'Prețuri', href: '/preturi' },
  { label: 'Ghid', href: '/ghid' },
  { label: 'Galerie', href: '/galerie' },
];

function HamburgerIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
      <line x1="0" y1="1" x2="22" y2="1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="4" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="8" y1="15" x2="22" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const glassStyle: React.CSSProperties = {
  background:
    'linear-gradient(160deg, rgba(16, 24, 34, 0.82) 0%, rgba(10, 15, 22, 0.76) 100%)',
  backdropFilter: 'blur(24px) saturate(180%)',
  WebkitBackdropFilter: 'blur(24px) saturate(180%)',
  border: '1px solid rgba(255,255,255,0.18)',
  boxShadow: '0 12px 36px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.18)',
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const [logoVisible, setLogoVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastScrollY.current && y > 60) {
        setLogoVisible(false);
      } else {
        setLogoVisible(true);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    navigate(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[300]">
      {/* Desktop: Floating header bar */}
      <div className="hidden md:grid grid-cols-[auto_1fr_auto] items-center px-6 lg:px-8 pt-4 max-w-7xl mx-auto gap-6">
        <Link
          to="/"
          aria-label="FightClub Galați — Pagina principală"
          className="flex items-center shrink-0 rounded-xl bg-dark/55 px-2.5 py-1 backdrop-blur-md border border-white/10"
        >
          <img
            src="/logo.png"
            alt="FightClub Galați"
            width={132}
            height={68}
            className="h-14 lg:h-16 w-auto"
          />
        </Link>

        <nav
          aria-label="Navigare principală"
          className="flex items-center justify-center px-7 py-3 rounded-full relative overflow-hidden mx-auto"
          style={glassStyle}
        >
          <ul className="relative flex items-center gap-6 lg:gap-7">
            {desktopNavItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `text-[14px] lg:text-[15px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? 'text-gold'
                        : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/experience"
          onClick={() => trackEvent('nav_experience_click', { location: 'header_desktop' })}
          className="shrink-0 text-sm font-bold px-5 py-3 rounded-full transition-colors duration-200 bg-gold text-dark hover:bg-gold-dark whitespace-nowrap shadow-lg"
        >
          7 Zile — 59 RON
        </Link>
      </div>

      {/* Mobile: Logo + Menu trigger */}
      <div className="md:hidden relative h-20 px-4">
        <AnimatePresence>
          {(logoVisible || mobileOpen) && (
            <motion.div
              key="mobile-logo"
              className="absolute left-4 top-1/2 -translate-y-1/2"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                aria-label="FightClub Galați — Acasă"
                className="block rounded-xl bg-dark/65 px-2 py-1 backdrop-blur-md border border-white/10"
              >
                <img
                  src="/logo.png"
                  alt="FightClub Galați"
                  width={110}
                  height={56}
                  className="h-14 w-auto"
                />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
          aria-expanded={mobileOpen}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full px-5 py-3 flex items-center gap-2.5 text-white min-h-[44px]"
          style={glassStyle}
        >
          {mobileOpen ? (
            <span className="flex items-center gap-2">
              <X className="w-5 h-5" />
              <span className="text-xs font-bold tracking-widest uppercase">Închide</span>
            </span>
          ) : (
            <span className="flex items-center gap-2.5">
              <HamburgerIcon />
              <span className="text-xs font-bold tracking-widest uppercase">Meniu</span>
            </span>
          )}
        </button>
      </div>

      {/* Mobile full-screen overlay menu */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-0 z-[200] flex flex-col p-4 pt-24 pb-6 gap-3 overflow-y-auto"
                style={{
                  background: 'rgba(4, 8, 14, 0.96)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                }}
              >
                <nav aria-label="Meniu mobil" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {mobileMenuItems.map(({ href, label, Icon }, i) => (
                    <motion.button
                      key={href}
                      type="button"
                      custom={i}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      onClick={() => handleNav(href)}
                      className="rounded-2xl p-4 text-left flex items-center gap-3 bg-surface border border-white/10 active:scale-[0.98] transition-transform"
                    >
                      <Icon className="w-5 h-5 text-gold shrink-0" strokeWidth={1.8} />
                      <span className="text-white text-base font-bold">{label}</span>
                    </motion.button>
                  ))}
                </nav>

                <Link
                  to="/experience"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center text-base font-bold py-4 rounded-2xl bg-gold text-dark hover:bg-gold-dark transition-colors"
                >
                  Încearcă 7 Zile Experience — 59 RON
                </Link>

                <a
                  href={CLUB_INFO.maps.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl flex items-center justify-center gap-3 px-5 py-4 bg-surface border border-white/10 text-white hover:border-gold/40 transition-colors"
                >
                  <div className="flex items-center gap-1 text-gold" aria-hidden="true">
                    <Star className="w-4 h-4 fill-gold" />
                    <Star className="w-4 h-4 fill-gold" />
                    <Star className="w-4 h-4 fill-gold" />
                    <Star className="w-4 h-4 fill-gold" />
                    <Star className="w-4 h-4 fill-gold" />
                  </div>
                  <span className="text-sm font-semibold">Lasă-ne o recenzie pe Google</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleNav('/contact')}
                  className="w-full text-center text-base font-bold py-4 rounded-2xl border border-gold/40 text-gold bg-surface/60 hover:bg-surface transition-colors mt-auto"
                >
                  Contact & Hartă (Str. Saturn 34)
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
