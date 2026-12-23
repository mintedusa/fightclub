import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import TrainerCard from '../ui/TrainerCard';
import { trainers } from '../../data/trainers';

export default function TrainersSection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="py-20 bg-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="mb-12 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
            Cine te antrenează
          </h2>
          <p className="text-white/75 mt-4 leading-relaxed">
            Narcisa Dorin a fondat sala și conduce clasele. Ionuț Cocoș e kinetoterapeut și lucrează 1 la 1.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {trainers.map((trainer, i) => (
            <TrainerCard key={trainer.id} trainer={trainer} large={i < 2} />
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/antrenament-personal-kinetoterapie"
            className="inline-block bg-surface-2 text-white font-medium px-5 py-3 rounded-lg hover:bg-white/15 transition-colors"
          >
            Antrenament personal și kinetoterapie
          </Link>
        </div>
      </div>
    </section>
  );
}
