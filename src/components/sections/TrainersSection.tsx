import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import TrainerCard from '../ui/TrainerCard';
import { trainers } from '../../data/trainers';

export default function TrainersSection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 max-w-2xl mx-auto">
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Echipa noastră
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Trainerii <span className="text-gold">Noștri</span>
          </h2>
          <p className="text-white/75 mt-4 leading-relaxed">
            Instructori certificați și kinetoterapeut dedicați rezultatelor tale.
            Apasă pe „Vezi specializări & bio” pe orice card pentru detalii.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {trainers.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/antrenament-personal-kinetoterapie"
            className="inline-block border border-gold/50 text-gold text-sm font-semibold px-6 py-3 rounded-xl hover:bg-gold hover:text-dark transition-colors"
          >
            Cauți antrenament 1-la-1 sau recuperare kineto? →
          </Link>
        </div>
      </div>
    </section>
  );
}
