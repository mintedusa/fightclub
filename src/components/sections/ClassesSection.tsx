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
        <div ref={titleRef} className="text-center mb-12 max-w-2xl mx-auto">
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Programele noastre
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Clase & <span className="text-gold">Programe</span>
          </h2>
          <p className="text-white/75 mt-4 leading-relaxed">
            Alege din cele 11 programe săptămânale conduse de instructori dedicați —
            de la clase blânde de inițiere la 16:30 până la sesiuni intense cardio și forță.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {initial.map((cls) => (
            <ClassCard key={cls.id} gymClass={cls} />
          ))}

          {showAll &&
            rest.map((cls) => <ClassCard key={cls.id} gymClass={cls} />)}
        </div>

        <div className="text-center mt-10 flex flex-wrap justify-center gap-4">
          {!showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="bg-gold text-dark font-bold px-8 py-3 rounded-xl hover:bg-gold-dark transition-colors"
            >
              Arată toate cele {classes.length} clase
            </button>
          )}
          <Link
            to="/clase"
            className={`inline-block font-bold px-8 py-3 rounded-xl transition-colors ${
              showAll
                ? 'bg-gold text-dark hover:bg-gold-dark'
                : 'border border-gold/60 text-gold hover:bg-gold hover:text-dark'
            }`}
          >
            Filtrează după nivel →
          </Link>
        </div>
      </div>
    </section>
  );
}
