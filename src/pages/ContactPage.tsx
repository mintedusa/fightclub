import SeoHead from '../components/ui/SeoHead';
import ContactSection from '../components/sections/ContactSection';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact & Locație Galați | FightClub — Strada Saturn 34"
        description="Găsește-ne la Strada Saturn 34, Galați. Sună la 0752 960 301, scrie pe WhatsApp sau trimite un mesaj. Program fitness: L–V 07:00–22:00, S 07:00–17:00 (Duminică închis)."
        path="/contact"
      />

      <div className="pt-32 pb-8 bg-surface text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-black text-white">
          Hai la <span className="text-gold">FightClub Galați</span>
        </h1>
        <p className="text-white/75 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Strada Saturn 34, Galați · Tel: 0752 960 301 · L–V 07:00–22:00, S 07:00–17:00 (Duminică închis)
        </p>
      </div>

      <ContactSection hideHeader />
    </>
  );
}
