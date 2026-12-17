import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import Lenis from '@studio-freight/lenis';
import './index.css';
import App from './App.tsx';
import { initTheme } from './store/useThemeStore.ts';

initTheme();

const lenis = new Lenis({
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

(window as Window & { __lenis?: typeof lenis }).__lenis = lenis;

const rootEl = document.getElementById('root')!;
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
