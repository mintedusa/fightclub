import { Link, useParams } from 'react-router-dom';
import { Clock, Check, MessageCircle, ArrowLeft } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';
import { classes, getClassById } from '../data/classes';
import { CLUB_INFO, getWhatsAppUrl } from '../data/clubInfo';
import { trackEvent } from '../lib/analytics';
import NotFoundPage from './NotFoundPage';

export default function ClassDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const gymClass = slug ? getClassById(slug) : undefined;

  if (!gymClass) {
    return <NotFoundPage />;
  }

  const related = classes
    .filter((c) => c.id !== gymClass.id && c.category === gymClass.category)
    .slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${CLUB_INFO.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Clase', item: `${CLUB_INFO.domain}/clase` },
      {
        '@type': 'ListItem',
        position: 3,
        name: gymClass.title,
        item: `${CLUB_INFO.domain}/clase/${gymClass.id}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={`${gymClass.title} în Galați — Orar & Detalii | FightClub Galați`}
        description={`${gymClass.title} la FightClub Galați (Str. Saturn 34): ${gymClass.description} Program: ${gymClass.schedule}.`}
        path={`/clase/${gymClass.id}`}
        jsonLd={schema}
      />

      <div className="bg-surface pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/clase"
            className="inline-flex items-center gap-2 text-gold text-sm font-semibold hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Înapoi la toate clasele</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-gold text-xs font-bold uppercase tracking-widest">
                {gymClass.category} · Nivel {gymClass.level} · {gymClass.duration}
              </p>
              <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                {gymClass.title} <span className="text-gold">Galați</span>
              </h1>
              <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl">
                {gymClass.description}
              </p>

              <div className="flex items-center gap-2.5 text-white text-sm bg-dark/60 border border-white/10 rounded-xl px-4 py-3 w-fit">
                <Clock className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>
                  <strong>Program:</strong> {gymClass.schedule}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(`Bună! Aș dori să încerc clasa ${gymClass.title} la FightClub Galați.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'class_detail', class_id: gymClass.id })}
                  className="inline-flex items-center gap-2 bg-gold text-dark font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-gold-dark transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Rezervă / Întreabă pe WhatsApp</span>
                </a>
                <Link
                  to="/experience"
                  className="inline-flex items-center border border-white/25 hover:border-gold text-white hover:text-gold font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  Încearcă 7 zile — 59 RON
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-dark">
                <img
                  src={gymClass.image}
                  alt={`${gymClass.title} la FightClub Galați`}
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-dark py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-black text-white">Ce beneficii ai la {gymClass.title}</h2>
            <ul className="space-y-3">
              {gymClass.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-white/80 text-sm leading-relaxed">
                  <Check className="w-4 h-4 text-gold mt-1 shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-2xl font-black text-white mb-2">Cui i se potrivește</h2>
              <p className="text-white/80 text-sm leading-relaxed">{gymClass.suitableFor}</p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <h3 className="text-gold text-sm font-bold uppercase tracking-wider mb-2">
                Zone lucrate
              </h3>
              <p className="text-white/80 text-sm">{gymClass.focus.join(' · ')}</p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <h3 className="text-gold text-sm font-bold uppercase tracking-wider mb-2">
                Ce aduci cu tine
              </h3>
              <p className="text-white/80 text-sm">{gymClass.whatToBring.join(' · ')}</p>
            </div>
          </section>
        </div>

        {related.length > 0 && (
          <div className="max-w-5xl mx-auto mt-14 pt-12 border-t border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">
              Alte clase din categoria <span className="text-gold">{gymClass.category}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/clase/${r.id}`}
                  className="bg-surface border border-white/10 hover:border-gold/50 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-gold text-xs font-bold uppercase tracking-wider">{r.level}</p>
                    <h3 className="text-white font-bold text-xl mt-1">{r.title}</h3>
                    <p className="text-white/75 text-sm mt-2 line-clamp-2">{r.description}</p>
                  </div>
                  <span className="text-gold text-xs font-semibold">{r.schedule} →</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
