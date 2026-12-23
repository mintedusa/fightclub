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

      <div className="pt-32 pb-10 max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
          Prețuri și abonamente
        </h1>
        <p className="text-white/75 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
          Fără taxe ascunse. Abonamentele se activează direct la recepție (Strada Saturn 34) sau prin WhatsApp.
        </p>
      </div>

      <PlanRecommender />
      <PricingSection hideHeader />
    </>
  );
}
