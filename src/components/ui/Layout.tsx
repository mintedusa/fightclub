import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useLayoutEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './Navbar';
import Footer from './Footer';
import BottomNav from './BottomNav';
import CookieBanner from './CookieBanner';
import FloatingWhatsApp from './FloatingWhatsApp';

type LenisInstance = InstanceType<typeof Lenis>;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function Layout() {
  const location = useLocation();

  useIsomorphicLayoutEffect(() => {
    window.scrollTo(0, 0);
    const lenis = (window as Window & { __lenis?: LenisInstance }).__lenis;
    lenis?.scrollTo(0, { immediate: true });
  }, [location.pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[400] bg-gold text-dark font-bold px-4 py-2 rounded-lg text-sm shadow-lg"
      >
        Sari la conținut
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <CookieBanner />
      <FloatingWhatsApp />
    </>
  );
}
