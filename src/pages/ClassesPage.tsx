import { useState } from 'react';
import SeoHead from '../components/ui/SeoHead';
import ClassCard from '../components/ui/ClassCard';
import { classes } from '../data/classes';
import type { GymClass } from '../types';

type Filter = 'Toate' | GymClass['level'];

const filters: Filter[] = [
  'Toate',
  'Începător',
  'Intermediar',
  'Avansat',
  'Toate nivelele',
];

export default function ClassesPage() {
  const [active, setActive] = useState<Filter>('Toate');

  const filtered = classes.filter(
    (c) =>
      active === 'Toate' ||
      c.level === active ||
      (active !== 'Toate nivelele' && c.level === 'Toate nivelele'),
  );

  return (
    <>
      <SeoHead
        title="Clase Fitness & Aerobic Galați | FightClub Galați"
        description="Toate cele 11 clase de fitness și aerobic din Galați: Mortal Kombat, Body Kombat, Bosu, Tabata, Body Pump, Pilates, SuperFit, Functional Step, Aerobic Stretching."
        path="/clase"
      />

      <div className="pt-32 pb-10 bg-surface text-center px-4">
        <span className="text-gold text-sm font-bold uppercase tracking-widest">
          Programele noastre
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
          Clase & <span className="text-gold">Programe</span>
        </h1>
        <p className="text-white/75 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Clase de grup pentru începători (zilnic la 16:30) și avansați, conduse de instructori certificați.
        </p>
      </div>

      <div className="bg-surface pb-10 flex flex-wrap justify-center gap-2.5 px-4">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
              active === f
                ? 'bg-gold text-dark border-gold'
                : 'border-white/20 text-white/75 hover:border-gold hover:text-gold'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-dark py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cls) => (
              <ClassCard key={cls.id} gymClass={cls} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
