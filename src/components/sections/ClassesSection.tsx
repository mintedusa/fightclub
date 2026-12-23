import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import ClassCard from '../ui/ClassCard';
import { classes } from '../../data/classes';

const INITIAL = 4;
const initial = classes.slice(0, INITIAL);
const rest = classes.slice(INITIAL);

export default function ClassesSection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="clase" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="mb-12 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
            Unsprezece clase, de la Pilates la Mortal Kombat
          </h2>
          <p className="text-white/75 mt-4 leading-relaxed">
            Dacă ești la început, vino de luni până vineri la 16:30. Restul claselor de seară sunt pentru intermediari și avansați.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {initial.map((cls) => (
            <ClassCard key={cls.id} gymClass={cls} />
          ))}

          {showAll &&
            rest.map((cls) => <ClassCard key={cls.id} gymClass={cls} />)}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {!showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="bg-surface-2 text-white font-medium px-5 py-3 rounded-lg hover:bg-white/15 transition-colors"
            >
              Arată toate cele {classes.length} clase
            </button>
          )}
          <Link
            to="/clase"
            className={`inline-block font-medium px-5 py-3 rounded-lg transition-colors ${
              showAll
                ? 'bg-surface-2 text-white hover:bg-white/15'
                : 'text-white/75 hover:text-white'
            }`}
          >
            Filtrează după nivel
          </Link>
        </div>
      </div>
    </section>
  );
}
