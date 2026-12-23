import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, CalendarDays, Dumbbell, Tag, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';
import WhatsAppIcon from './WhatsAppIcon';

const items = [
  { href: '/', label: 'Acasă', Icon: Home },
  { href: '/clase', label: 'Clase', Icon: Dumbbell },
  { href: '/orar', label: 'Orar', Icon: CalendarDays },
  { href: '/preturi', label: 'Prețuri', Icon: Tag },
  { href: '/contact', label: 'Contact', Icon: Phone },
];

export default function BottomNav() {
  return (
    <nav
      aria-label="Navigare rapidă mobil"
      className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md"
    >
      <div
        className="flex items-center justify-between gap-0.5 min-[360px]:gap-1 px-1 py-1 rounded-full"
        style={{
          background: 'rgba(18, 26, 34, 0.98)',
          border: '1px solid rgba(243,241,236,0.1)',
        }}
      >
        {items.map(({ href, label, Icon }) => (
          <NavLink
            key={href}
            to={href}
            end={href === '/'}
            className={({ isActive }) =>
              `relative flex-1 min-w-0 h-11 flex flex-col items-center justify-center rounded-full transition-colors duration-200 ${
                isActive ? 'text-gold' : 'text-white/70 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="bottomNavBubble"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <Icon
                  className={`relative w-[18px] h-[18px] transition-transform duration-200 ${
                    isActive ? 'scale-105' : ''
                  }`}
                  strokeWidth={isActive ? 2.4 : 1.8}
                />
                <span className="relative text-[11px] leading-4 font-medium">
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Scrie-ne pe WhatsApp"
          onClick={() => trackEvent('whatsapp_click', { location: 'bottom_nav' })}
          className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-whatsapp text-[#fff] active:bg-whatsapp/90 transition-colors"
        >
          <WhatsAppIcon className="w-[22px] h-[22px]" />
        </a>
      </div>
    </nav>
  );
}
