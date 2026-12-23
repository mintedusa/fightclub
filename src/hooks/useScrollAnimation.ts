import { useRef } from 'react';

/** Secțiunile sunt statice: conținutul e vizibil imediat, fără fade la scroll. */
export function useScrollAnimation<T extends HTMLElement = HTMLElement>() {
  return useRef<T>(null);
}
