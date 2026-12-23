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
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 ${
          hideHeader ? '' : 'lg:grid lg:grid-cols-[1fr_2fr] lg:gap-x-16'
        }`}
      >
        {!hideHeader && (
          <div className="mb-10">
            <h2 className="text-3xl sm:text-5xl leading-tight font-medium text-white">
              Înainte să vii
            </h2>
          </div>
        )}

        <div className="border-y border-white/10 divide-y divide-white/10">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="overflow-hidden"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-white font-medium text-base hover:text-gold transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-white/60 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="pb-6 max-w-2xl text-white/80 text-sm leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {limit && faqItems.length > limit && (
          <div className="mt-6 lg:col-start-2">
            <Link
              to="/intrebari-frecvente"
              className="text-gold text-sm font-medium hover:underline"
            >
              Vezi toate întrebările frecvente ({faqItems.length})
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
