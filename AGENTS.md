# FightClub Galați — reguli și context pentru agenți

Acest fișier e sursa unică de reguli, folosită de Claude Code (prin `CLAUDE.md`) și de Antigravity. Modificările se fac doar aici.

## Reguli de bază
1. Vorbim în română. Textele de pe site sunt în română, cu diacritice.
2. Lucrăm local. Modificările vizuale se verifică în browser, pe mobil și pe desktop.
3. Commit și push se fac **doar la cererea explicită a utilizatorului**. `dist/` e în git și de acolo se face deploy-ul, deci un push poate ajunge pe site-ul live.
4. Înainte de commit, `npm run build` și `npm run lint` trebuie să treacă fără erori.
5. Nu se inventează prețuri, orare, antrenori, certificări sau recenzii. Datele vin de la utilizator.
6. Când se schimbă un preț, orarul sau programul, se caută valoarea veche în tot proiectul și se actualizează peste tot (vezi „Date”).
7. Se face doar ce s-a cerut: fără redesign, refactorizări sau pachete noi neanunțate.
8. `gym-members/` nu se modifică decât la cerere explicită.
9. Nu se lucrează cu doi agenți în același timp. Înainte de trecerea de la unul la altul, modificările se pun în commit, cu acordul utilizatorului. La început de sesiune se verifică `git status` și `git log`.

## Proiect
Site de prezentare pentru sala de fitness **FightClub Galați** (https://fightclubgalati.ro).
Owner: Narcisa Dorin.

În același repo există `gym-members/`, o aplicație separată pentru membri (React + Supabase), cu propriul `package.json`.

## Stack
- React 19 + Vite 5 + TypeScript + Tailwind CSS v4 (CSS-first, `@theme {}` în `src/index.css`)
- Framer Motion v12, GSAP, Lenis
- React Router v7, rutele în `src/routes.tsx`
- SEO per pagină prin `src/components/ui/SeoHead.tsx`

## Comenzi
Node-ul de sistem (v26) e suficient, nu trebuie modificat `PATH`.
```bash
npm run dev      # server local, implicit http://localhost:5173
npm run lint
npm run build    # typecheck + build + SSR + prerender în dist/
```
**Nu** folosi doar `npx vite build`: sare peste prerender și `dist/` rămâne fără paginile HTML pentru Google.

## Deploy
- Hosting cPanel. `.cpanel.yml` copiază `dist/` din repo-ul de pe server în rădăcina site-ului.
- `dist/` se generează cu `npm run build` și nu se editează manual.
- `mail()` este dezactivat pe server. Formularul trimite prin SMTP cu `fsockopen`, în `public/contact.php`.
- `.htaccess` ține imaginile și video-urile în cache 1 an. Când înlocuiești un fișier din `public/`, dă-i un nume nou, altfel vizitatorii văd versiunea veche.

## Design
- Paletă dark navy + auriu, nu beige:
```
--color-gold: #ffcb93
--color-gold-dark: #e8a855
--color-dark: #0a0e13
--color-white: #f3f1ec
--color-surface: #121a22
--color-surface-2: #1d2a36
--color-muted: #F3BD68
--color-whatsapp: #128540
```
- Se folosesc variabilele din `@theme`, nu culori scrise direct.
- Fonturi: Oswald (titluri) + Inter (text), din Google Fonts, în `index.html`.
- Stil „unslop”: greutate maximă 500, fără majuscule spațiate, fără al doilea cuvânt auriu în titluri, fără umbre colorate, zoom la hover sau apariții la scroll. Titlurile se aliniază la stânga.
- Auriul e accent: butonul principal, elementul activ și orele claselor. Butoanele secundare folosesc `bg-surface-2`.
- WhatsApp e verde cu alb: iconiță în `BottomNav` pe mobil, buton flotant pe desktop.

## Structură
```
src/
  routes.tsx        rutele + lista de pagini pentru prerender
  entry-server.tsx  randarea pe server, folosită la build
  data/             conținutul site-ului
  pages/            paginile
  components/
    sections/       secțiuni de pagină
    ui/             Layout, Navbar, BottomNav, Footer, carduri, SeoHead etc.
scripts/prerender.mjs
public/             contact.php, .htaccess, sitemap.xml, robots.txt, galerie, video hero
```

La o pagină nouă: ruta în `appRoutes`, calea în `getPrerenderPaths()` și URL-ul în `public/sitemap.xml`.

Paginile sunt randate și pe server la build, deci `window`, `document` și `localStorage` se folosesc doar în efecte sau handlere.

## Date
| Ce | Unde |
|---|---|
| Prețuri | `src/data/pricing.ts` |
| Contact, program, linkuri | `src/data/clubInfo.ts` |
| Clase | `src/data/classes.ts` |
| Orar clase | `src/data/schedule.ts` |
| Antrenori | `src/data/trainers.ts` |
| FAQ, ghid, recenzii, galerie | `faq.ts`, `articles.ts`, `testimonials.ts`, `gallery.ts` din `src/data/` |

**Atenție:** prețurile și programul sunt scrise și direct în alte locuri: `index.html` (meta + date structurate), `PlanRecommender.tsx`, `ContactSection.tsx`, `PricingSection.tsx`, `HeroSection.tsx`, `Navbar.tsx`, `ScheduleGrid.tsx`, `faq.ts`, `articles.ts` și descrierile SEO din `src/pages/`. Lista poate fi incompletă, caută mereu în tot proiectul.
