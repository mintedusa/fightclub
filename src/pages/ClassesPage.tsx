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

      <div className="pt-32 pb-10 max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
          Clase de grup
        </h1>
        <p className="text-white/75 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
          Clase de grup pentru începători (zilnic la 16:30) și avansați, conduse de instructori certificați.
        </p>
      </div>

      <div className="max-w-7xl mx-auto pb-2 flex flex-wrap gap-2 px-4 sm:px-6">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
              active === f
                ? 'bg-gold text-dark border-gold'
                : 'border-white/20 text-white/75 hover:border-gold hover:text-gold'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-dark pt-8 pb-20">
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
