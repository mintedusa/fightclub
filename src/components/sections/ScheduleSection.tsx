import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import ScheduleGrid from '../ui/ScheduleGrid';

export default function ScheduleSection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 max-w-2xl mx-auto">
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Program
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4">
            Orar <span className="text-gold">Clase</span>
          </h2>
          <p className="text-white/75 text-base leading-relaxed">
            Programul săptămânal al claselor de grup (Luni–Sâmbătă). Apasă pe orice clasă pentru detalii.
          </p>
        </div>

        <ScheduleGrid />

        <div className="text-center mt-10">
          <Link
            to="/orar"
            className="inline-block border border-gold/60 text-gold font-bold px-6 py-3 rounded-xl hover:bg-gold hover:text-dark transition-colors"
          >
            Vezi pagina dedicată de orar →
          </Link>
        </div>
      </div>
    </section>
  );
}
