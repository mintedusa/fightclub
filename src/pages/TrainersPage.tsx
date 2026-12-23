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

      <div className="pt-32 pb-12 max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
          Antrenorii
        </h1>
        <p className="text-white/75 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
          Instructori certificați și kinetoterapeut dedicați progresului tău.
        </p>
      </div>

      <div className="pt-4 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {trainers.map((trainer, i) => (
              <TrainerCard key={trainer.id} trainer={trainer} large={i < 2} />
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/antrenament-personal-kinetoterapie"
              className="inline-block bg-gold text-dark font-medium text-sm px-6 py-3.5 rounded-lg hover:bg-gold-dark transition-colors"
            >
              Află despre Antrenament Personal & Kinetoterapie
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
