import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import type { Trainer } from '../../types';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

interface TrainerCardProps {
  trainer: Trainer;
  /** Primii doi antrenori ocupă jumătate de rând pe desktop. */
  large?: boolean;
}

export default function TrainerCard({ trainer, large = false }: TrainerCardProps) {
  const [showBio, setShowBio] = useState(false);

  return (
    <article className={`bg-surface rounded-xl overflow-hidden border border-white/10 ${
        large ? 'lg:col-span-3' : 'lg:col-span-2'
      }`}>
      {!showBio ? (
        <div className={`relative overflow-hidden h-80 ${large ? 'lg:h-[28rem]' : ''}`}>
          <img
            src={trainer.avatar}
            alt={`${trainer.name} — ${trainer.specialty}`}
            width={400}
            height={480}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="text-white font-medium text-xl">{trainer.name}</h3>
            <p className="text-white/75 text-sm mt-0.5">{trainer.specialty}</p>
            <button
              type="button"
              onClick={() => setShowBio(true)}
              aria-expanded={showBio}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-gold transition-colors"
            >
              <span>Despre</span>
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className={`p-6 flex flex-col justify-between min-h-80 ${large ? 'lg:min-h-[28rem]' : ''}`}>
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h3 className="text-white font-medium text-xl">{trainer.name}</h3>
                <p className="text-white/75 text-sm">{trainer.specialty}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowBio(false)}
                aria-label={`Înapoi la fotografia lui ${trainer.name}`}
                className="text-white/75 hover:text-gold text-xs font-medium shrink-0 py-1 px-2 rounded border border-white/15"
              >
                Foto
              </button>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mt-3">{trainer.bio}</p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs text-white/70">
              {trainer.certifications.join(' · ')}
            </p>
            <div className="flex items-center justify-between gap-3">
              {trainer.id === 'ionut-cocos' && (
                <Link
                  to="/antrenament-personal-kinetoterapie"
                  className="text-gold text-xs font-medium hover:underline"
                >
                  Antrenament 1-la-1 & Kineto
                </Link>
              )}
              <div className="flex gap-3 ml-auto">
                {trainer.socials.instagram && (
                  <a
                    href={trainer.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 hover:text-gold transition-colors"
                    aria-label={`Instagram ${trainer.name}`}
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                )}
                {trainer.socials.facebook && (
                  <a
                    href={trainer.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 hover:text-gold transition-colors"
                    aria-label={`Facebook ${trainer.name}`}
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
