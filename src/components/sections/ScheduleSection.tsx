import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import ScheduleGrid from '../ui/ScheduleGrid';

export default function ScheduleSection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="py-20 bg-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="mb-12 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl leading-tight font-medium text-white mb-4">
            Orarul săptămânii
          </h2>
          <p className="text-white/75 text-base leading-relaxed">
            Clase de luni până sâmbătă. Apasă pe o clasă ca să vezi ce presupune și ce să aduci.
          </p>
        </div>

        <ScheduleGrid hideToday />

        <div className="mt-8">
          <Link
            to="/orar"
            className="inline-block bg-surface-2 text-white font-medium px-5 py-3 rounded-lg hover:bg-white/15 transition-colors"
          >
            Deschide orarul complet
          </Link>
        </div>
      </div>
    </section>
  );
}
