import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';
import { guideArticles } from '../data/articles';

export default function GuidePage() {
  return (
    <>
      <SeoHead
        title="Ghid Fitness, Aerobic & Kinetoterapie Galați | FightClub Galați"
        description="Articole practice scrise împreună cu trainerii FightClub Galați: cum alegi sala în Galați, ghid pentru începători (ora 16:30), comparații între clase și sfaturi de kinetoterapie."
        path="/ghid"
      />

      <div className="pt-32 pb-12 bg-surface text-center px-4">
        <span className="text-gold text-sm font-bold uppercase tracking-widest">
          Ghid & Articole
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
          Resurse <span className="text-gold">Fitness Galați</span>
        </h1>
        <p className="text-white/75 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Sfaturi practice despre clase de grup, tonifiere, Pilates și antrenament sigur direct de la echipa noastră.
        </p>
      </div>

      <div className="bg-dark py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guideArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-surface border border-white/10 hover:border-gold/40 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-gold font-bold uppercase tracking-wider mb-2">
                  <span>{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-white/60 font-medium normal-case">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="text-white text-xl font-bold leading-snug mb-3">
                  <Link to={`/ghid/${article.slug}`} className="hover:text-gold transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-white/75 text-sm leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="text-xs text-white/65">{article.authorName}</span>
                <Link
                  to={`/ghid/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-gold text-sm font-semibold hover:underline"
                >
                  <span>Citește</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
