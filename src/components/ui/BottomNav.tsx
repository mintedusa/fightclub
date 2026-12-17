import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, CalendarDays, Dumbbell, Tag, Phone } from 'lucide-react';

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
        className="flex items-center justify-between gap-1 px-2 py-2 rounded-full"
        style={{
          background: 'rgba(12, 18, 26, 0.9)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.16)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }}
      >
        {items.map(({ href, label, Icon }) => (
          <NavLink
            key={href}
            to={href}
            end={href === '/'}
            className={({ isActive }) =>
              `relative flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-full transition-colors duration-200 ${
                isActive ? 'text-gold' : 'text-white/70 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="bottomNavBubble"
                    className="absolute inset-0 rounded-full bg-gold/20"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <Icon
                  className={`relative w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-105' : ''
                  }`}
                  strokeWidth={isActive ? 2.4 : 1.8}
                />
                <span className="relative text-[10px] font-semibold tracking-wide">
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
