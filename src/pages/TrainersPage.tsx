import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import TrainerCard from '../components/ui/TrainerCard';
import { trainers } from '../data/trainers';

export default function TrainersPage() {
  return (
    <>
      <SeoHead
        title="Traineri Fitness & Kinetoterapeut Galați | FightClub Galați"
        description="Cunoaște echipa FightClub Galați: Narcisa Dorin (Master Trainer), Ionuț Cocoș (Personal Trainer & Kinetoterapeut), Ștefu Veronica, Dinu Gabriel și Ana Serebrianska."
        path="/traineri"
      />

      <div className="pt-32 pb-12 bg-surface text-center px-4">
        <span className="text-gold text-sm font-bold uppercase tracking-widest">
          Echipa noastră
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
          Trainerii <span className="text-gold">Noștri</span>
        </h1>
        <p className="text-white/75 mt-4 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
          Instructori certificați și kinetoterapeut dedicați progresului tău.
        </p>
      </div>

      <div className="bg-dark py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-6">
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/antrenament-personal-kinetoterapie"
              className="inline-block bg-gold text-dark font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-gold-dark transition-colors"
            >
              Află despre Antrenament Personal & Kinetoterapie →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
