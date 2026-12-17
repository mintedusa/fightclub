import SeoHead from '../components/ui/SeoHead';
import HeroSection from '../components/sections/HeroSection';
import WhyFightClubSection from '../components/sections/WhyFightClubSection';
import AppBannerSection from '../components/sections/AppBannerSection';
import ClassesSection from '../components/sections/ClassesSection';
import ScheduleSection from '../components/sections/ScheduleSection';
import TrainersSection from '../components/sections/TrainersSection';
import PricingSection from '../components/sections/PricingSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import GallerySection from '../components/sections/GallerySection';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';
import { faqItems } from '../data/faq';

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.slice(0, 5).map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <SeoHead
        title="FightClub Galați — Sală de Fitness & Aerobic | Strada Saturn 34"
        description="Sală de fitness și aerobic în Galați (Str. Saturn 34). Clase de Mortal Kombat, Body Pump, Pilates, Tabata, Bosu și SuperFit. 7 zile Experience la 59 lei, abonamente de la 149 lei/lună."
        path="/"
        jsonLd={homeFaqSchema}
      />

      <HeroSection />
      <WhyFightClubSection />
      <AppBannerSection />
      <ClassesSection />
      <ScheduleSection />
      <TrainersSection />
      <PricingSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection limit={5} />
      <ContactSection />
    </>
  );
}
