import SeoHead from '../components/ui/SeoHead';
import ScheduleGrid from '../components/ui/ScheduleGrid';

export default function SchedulePage() {
  return (
    <>
      <SeoHead
        title="Orar Clase Fitness Galați 2026 | FightClub Galați"
        description="Orarul săptămânal al claselor de fitness și aerobic din Galați (Str. Saturn 34). Luni–Sâmbătă dimineața (08:10) și seara (16:30–20:30). Zona de fitness: L–V 07:00–22:00, S 07:00–17:00 (Duminică închis)."
        path="/orar"
      />

      <div className="pt-32 pb-12 bg-surface text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
          Orar <span className="text-gold">Săptămânal</span>
        </h1>
        <p className="text-white/75 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Clasele de grup de luni până sâmbătă. Zona de fitness este deschisă L–V 07:00–22:00 și Sâmbătă 07:00–17:00 (Duminică închis).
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
