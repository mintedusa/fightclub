import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { updateAnalyticsConsent } from '../../lib/analytics';

const STORAGE_KEY = 'fc_cookie_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setVisible(true), 1500);
        return () => clearTimeout(t);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignore
    }
    updateAnalyticsConsent(true);
    setVisible(false);
  }

  function decline() {
    try {
      localStorage.setItem(STORAGE_KEY, 'declined');
    } catch {
      // Ignore
    }
    updateAnalyticsConsent(false);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Preferințe cookie-uri"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-24 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-sm z-[70]"
        >
          <div className="bg-surface border border-white/15 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                <Cookie className="w-4 h-4 text-gold" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm mb-1">Cookie-uri & Statistici</p>
                <p className="text-white/75 text-xs leading-relaxed">
                  Folosim stocare esențială pentru preferințe și, cu acordul tău, Google Analytics anonim.{' '}
                  <Link to="/politica-confidentialitate" className="text-gold underline hover:text-white">
                    Detalii
                  </Link>
                </p>
              </div>
              <button
                type="button"
                onClick={decline}
                className="text-white/60 hover:text-white transition-colors shrink-0 -mt-0.5 p-1"
                aria-label="Refuză și închide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={accept}
                className="flex-1 bg-gold hover:bg-gold-dark text-dark font-bold text-xs py-2.5 rounded-xl transition-colors"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={decline}
                className="flex-1 border border-white/20 hover:border-gold/50 text-white/80 hover:text-white font-semibold text-xs py-2.5 rounded-xl transition-colors"
              >
                Doar esențiale
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
