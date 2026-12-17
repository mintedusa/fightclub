import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, User } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';
import { getArticleBySlug, guideArticles } from '../data/articles';
import { getClassById } from '../data/classes';
import { CLUB_INFO } from '../data/clubInfo';
import NotFoundPage from './NotFoundPage';

export default function GuideArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedClasses = (article.relatedClassIds || [])
    .map((id) => getClassById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const otherArticles = guideArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: CLUB_INFO.name,
      url: CLUB_INFO.domain,
    },
    mainEntityOfPage: `${CLUB_INFO.domain}/ghid/${article.slug}`,
  };

  return (
    <>
      <SeoHead
        title={`${article.title} | Ghid FightClub Galați`}
        description={article.excerpt}
        path={`/ghid/${article.slug}`}
        ogType="article"
        jsonLd={schema}
      />

      <div className="bg-surface pt-32 pb-12 px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <Link
            to="/ghid"
            className="inline-flex items-center gap-2 text-gold text-sm font-semibold hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Toate articolele</span>
          </Link>

          <p className="text-gold text-xs font-bold uppercase tracking-widest">
            {article.category}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            {article.title}
          </h1>
          <p className="text-white/80 text-base sm:text-lg leading-relaxed">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>
                <strong className="text-white">{article.authorName}</strong> — {article.authorRole}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="bg-dark py-14 px-4">
        <article className="max-w-3xl mx-auto space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-white/80 text-base leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 list-disc list-inside text-white/80 text-base leading-relaxed pt-1">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {relatedClasses.length > 0 && (
            <section className="pt-8 border-t border-white/10 space-y-4">
              <h2 className="text-xl font-bold text-white">Clase recomandate din acest ghid</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedClasses.map((cls) => (
                  <Link
                    key={cls.id}
                    to={`/clase/${cls.id}`}
                    className="bg-surface border border-white/10 hover:border-gold/50 rounded-xl p-4 transition-colors block"
                  >
                    <p className="text-gold text-xs font-bold uppercase tracking-wider">{cls.level}</p>
                    <p className="text-white font-bold text-lg mt-0.5">{cls.title}</p>
                    <p className="text-white/70 text-xs mt-1">{cls.schedule}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="bg-surface border border-gold/40 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-gold text-xs font-bold uppercase tracking-widest">Pasul următor</p>
              <p className="text-white text-lg font-bold mt-1">
                Vino să testezi sala FightClub Galați pe Strada Saturn 34
              </p>
            </div>
            <Link
              to={article.ctaHref}
              className="bg-gold text-dark font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-gold-dark transition-colors shrink-0 text-center"
            >
              {article.ctaLabel}
            </Link>
          </div>

          <section className="pt-8 border-t border-white/10 space-y-4">
            <h2 className="text-xl font-bold text-white">Citește în continuare</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherArticles.map((other) => (
                <Link
                  key={other.slug}
                  to={`/ghid/${other.slug}`}
                  className="bg-surface border border-white/10 hover:border-gold/40 rounded-xl p-5 transition-colors block"
                >
                  <p className="text-gold text-xs font-bold uppercase tracking-wider">{other.category}</p>
                  <p className="text-white font-bold text-base mt-1 leading-snug">{other.title}</p>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </>
  );
}
