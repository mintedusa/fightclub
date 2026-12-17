import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../../data/faq';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface FaqSectionProps {
  limit?: number;
  hideHeader?: boolean;
}

export default function FaqSection({ limit, hideHeader = false }: FaqSectionProps) {
  const ref = useScrollAnimation<HTMLElement>();
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const items = limit ? faqItems.slice(0, limit) : faqItems;

  return (
    <section ref={ref} className="py-20 bg-dark border-t border-white/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {!hideHeader && (
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Întrebări frecvente
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white mt-2">
              Tot ce vrei să știi <span className="text-gold">înainte să vii</span>
            </h2>
          </div>
        )}

        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="bg-surface border border-white/10 rounded-2xl overflow-hidden"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left text-white font-bold text-base hover:text-gold transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="px-5 pb-5 text-white/80 text-sm leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {limit && faqItems.length > limit && (
          <div className="text-center mt-8">
            <Link
              to="/intrebari-frecvente"
              className="text-gold text-sm font-semibold hover:underline"
            >
              Vezi toate întrebările frecvente ({faqItems.length}) →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
