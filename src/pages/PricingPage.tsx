import SeoHead from '../components/ui/SeoHead';
import PricingSection from '../components/sections/PricingSection';
import PlanRecommender from '../components/ui/PlanRecommender';

export default function PricingPage() {
  return (
    <>
      <SeoHead
        title="Prețuri & Abonamente Galați | FightClub Galați"
        description="Abonamente fitness și clase de grup FightClub Galați: 7 zile Experience 59 RON, Fitness 159 RON, Elevi & Studenți 129 RON, Family 149 RON, pachete 3, 6 și 12 luni."
        path="/preturi"
      />

      <div className="pt-32 pb-10 bg-surface text-center px-4">
        <span className="text-gold text-sm font-bold uppercase tracking-widest">
          Abonamente transparente
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
          Prețuri & <span className="text-gold">Abonamente</span>
        </h1>
        <p className="text-white/75 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Fără taxe ascunse. Abonamentele se activează direct la recepție (Strada Saturn 34) sau prin WhatsApp.
        </p>
      </div>

      <PlanRecommender />
      <PricingSection hideHeader />
    </>
  );
}
