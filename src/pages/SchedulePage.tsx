import SeoHead from '../components/ui/SeoHead';
import ScheduleGrid from '../components/ui/ScheduleGrid';

export default function SchedulePage() {
  return (
    <>
      <SeoHead
        title="Orar Clase Fitness Galați 2026 | FightClub Galați"
        description="Orarul săptămânal al claselor de fitness și aerobic din Galați (Str. Saturn 34). Luni–Sâmbătă dimineața (08:10) și seara (16:30–20:30). Zona de fitness: L–V 06–22, S–D 08–20."
        path="/orar"
      />

      <div className="pt-32 pb-12 bg-surface text-center px-4">
        <span className="text-gold text-sm font-bold uppercase tracking-widest">
          Program
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4">
          Orar <span className="text-gold">Săptămânal</span>
        </h1>
        <p className="text-white/75 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Clasele de grup de luni până sâmbătă. Zona de fitness este deschisă zilnic (L–V 06:00–22:00, S–D 08:00–20:00).
        </p>
      </div>

      <div className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScheduleGrid />
        </div>
      </div>
    </>
  );
}
