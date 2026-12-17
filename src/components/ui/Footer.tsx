import { Link } from 'react-router-dom';
import { Star, ExternalLink } from 'lucide-react';
import { CLUB_INFO, getWhatsAppUrl } from '../../data/clubInfo';
import { classes } from '../../data/classes';
import { trackEvent } from '../../lib/analytics';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

const navLinks = [
  { label: 'Acasă', href: '/' },
  { label: '7 Zile Experience', href: '/experience' },
  { label: 'Clase', href: '/clase' },
  { label: 'Orar', href: '/orar' },
  { label: 'Traineri', href: '/traineri' },
  { label: 'Personal Training & Kineto', href: '/antrenament-personal-kinetoterapie' },
  { label: 'Prețuri', href: '/preturi' },
  { label: 'Ghid & Articole', href: '/ghid' },
  { label: 'Întrebări frecvente', href: '/intrebari-frecvente' },
  { label: 'Galerie Video', href: '/galerie' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <>
      <div className="bg-surface border-t border-white/10 py-8 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-1 mb-1.5" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <p className="text-white font-semibold text-base">
              Te antrenezi deja la FightClub Galați?
            </p>
            <p className="text-white/75 text-sm">
              Părerea ta ajută alți gălățeni să ne descopere.
            </p>
          </div>
          <a
            href={CLUB_INFO.maps.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('google_review_click', { location: 'footer_banner' })}
            className="inline-flex items-center gap-2 bg-gold text-dark font-bold text-sm px-6 py-3 rounded-xl hover:bg-gold-dark transition-colors shrink-0"
          >
            Lasă o recenzie pe Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <footer className="bg-dark border-t-2 border-gold pt-14 pb-28 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="mb-4">
                <img src="/logo.png" alt="FightClub Galați" width={160} height={95} loading="lazy" className="h-[88px] w-auto" />
              </div>
              <p className="text-white/75 text-sm leading-relaxed mb-5">
                Sală de fitness și aerobic în Galați cu aer purificat, acces inteligent și instructori dedicați.
              </p>
              <div className="flex flex-col gap-1.5">
                <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="nofollow noopener noreferrer">
                  <img
                    src="https://etamade-com.github.io/anpc-sal-sol-logo/anpc-sal.svg"
                    alt="Soluționarea Alternativă a Litigiilor"
                    width={180}
                    height={45}
                    loading="lazy"
                    className="w-[180px]"
                  />
                </a>
                <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="nofollow noopener noreferrer">
                  <img
                    src="https://etamade-com.github.io/anpc-sal-sol-logo/anpc-sol.svg"
                    alt="Soluționarea Online a Litigiilor"
                    width={180}
                    height={45}
                    loading="lazy"
                    className="w-[180px]"
                  />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                Navigare
              </h4>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      className="text-white/75 text-sm hover:text-gold transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                Clase
              </h4>
              <ul className="space-y-2">
                {classes.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={`/clase/${c.id}`}
                      className="text-white/75 text-sm hover:text-gold transition-colors"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                Contact
              </h4>
              <ul className="space-y-2.5 text-white/75 text-sm mb-5">
                <li>
                  <a
                    href={CLUB_INFO.maps.placeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors"
                  >
                    {CLUB_INFO.address}
                  </a>
                </li>
                <li>
                  <a
                    href={CLUB_INFO.phoneHref}
                    onClick={() => trackEvent('phone_click', { location: 'footer' })}
                    className="hover:text-gold transition-colors"
                  >
                    {CLUB_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CLUB_INFO.email}`}
                    className="hover:text-gold transition-colors"
                  >
                    {CLUB_INFO.email}
                  </a>
                </li>
                <li>Fitness: {CLUB_INFO.hoursSummary}</li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                    className="text-gold font-semibold hover:underline"
                  >
                    Scrie-ne pe WhatsApp →
                  </a>
                </li>
              </ul>
              <div className="flex gap-4">
                <a
                  href={CLUB_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-gold transition-colors"
                  aria-label="Facebook FightClub Galați"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a
                  href={CLUB_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-gold transition-colors"
                  aria-label="Instagram Narcisa Fitness"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/65 text-sm">
            <span>© 2026 FightClub Galați. Toate drepturile rezervate.</span>
            <Link to="/politica-confidentialitate" className="hover:text-gold transition-colors">
              Politică de Confidențialitate
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
