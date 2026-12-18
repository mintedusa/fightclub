export interface GuideArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  authorName: string;
  authorRole: string;
  relatedClassIds?: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  ctaLabel: string;
  ctaHref: string;
}

export const guideArticles: GuideArticle[] = [
  {
    slug: 'cum-alegi-sala-fitness-galati',
    title: 'Cum alegi o sală de fitness în Galați: 6 criterii care chiar contează',
    excerpt:
      'Dincolo de pozele de pe Instagram, calitatea aerului, aglomerația la orele de vârf și susținerea instructorilor decid dacă te ții de sport sau renunți după două săptămâni.',
    category: 'Ghid Local Galați',
    readTime: '4 min citire',
    publishedAt: '2026-12-10',
    authorName: 'Narcisa Dorin',
    authorRole: 'Master Trainer & Fondatoare FightClub Galați',
    relatedClassIds: ['superfit', 'full-body'],
    sections: [
      {
        heading: '1. Calitatea aerului și ventilația — detaliul pe care îl simți după 15 minute',
        paragraphs: [
          'Multe persoane renunță la sală nu din lipsă de motivație, ci din cauza aerului închis și a senzației de sufocare la orele aglomerate de seară (17:30–20:00).',
          'La FightClub Galați (Strada Saturn 34), sala a fost gândită cu sistem propriu de ventilație și aer purificat, astfel încât să poți susține inclusiv o clasă cardio intensă fără disconfort.',
        ],
      },
      {
        heading: '2. Organizarea și controlul aglomerației',
        paragraphs: [
          'O sală bună nu înseamnă să aștepți 15 minute la fiecare aparat sau să nu ai loc să îți întinzi salteaua la aerobic. Prin sistemul de acces inteligent și rezervarea locurilor din aplicația GMA, fiecare sesiune de grup rămâne aerisită și bine organizată.',
        ],
      },
      {
        heading: '3. Orele potrivite programului tău real',
        paragraphs: [
          'Verifică din start dacă poți ajunge consecvent de 2–3 ori pe săptămână. Zona noastră de fitness este deschisă L–V între 07:00 și 22:00 și Sâmbătă între 07:00 și 17:00 (Duminică închis), iar clasele de grup sunt împărțite atât dimineața (08:10), cât și seara (16:30–20:30).',
        ],
      },
      {
        heading: '4. Testează înainte să te legi pe un an întreg',
        paragraphs: [
          'Înainte de un abonament pe 6 sau 12 luni, recomandăm pachetul 7 zile Experience (59 RON). Îți oferă timp suficient să cunoști instructorii, să încerci două-trei clase diferite și să vezi cum răspunde corpul tău.',
        ],
        bullets: [
          'Verifică curățenia din vestiare și starea echipamentelor',
          'Întreabă dacă există grupe dedicate începătorilor (la noi, zilnic la 16:30)',
          'Alege o locație ușor accesibilă față de casă sau job (Str. Saturn 34)',
        ],
      },
    ],
    ctaLabel: 'Vezi oferta 7 zile Experience (59 RON)',
    ctaHref: '/experience',
  },
  {
    slug: 'prima-clasa-de-grup-incepatori-1630',
    title: 'Prima ta clasă de grup în Galați: ghid fără emoții pentru ora 16:30',
    excerpt:
      'Te temi că nu o să ții pasul cu restul grupei? Află cum sunt structurate clasele de la 16:30 și ce să aduci în geantă la prima ședință.',
    category: 'Începători',
    readTime: '4 min citire',
    publishedAt: '2026-12-08',
    authorName: 'Ștefu Veronica',
    authorRole: 'Instructor Clase Începători & Avansați',
    relatedClassIds: ['body-kombat', 'tabata', 'pilates', 'superfit'],
    sections: [
      {
        heading: 'De ce am separat clasele de la 16:30 special pentru începători',
        paragraphs: [
          'Cea mai frecventă întrebare pe care o primim este: „Pot veni dacă nu am condiție fizică deloc?”. Răspunsul scurt este da — exact de aceea intervalul 16:30–17:30 de luni până joi (și Pilates vineri la 16:30) este calibrat pentru ritm de inițiere.',
          'Fiecare mișcare este explicată înainte, pauzele sunt adaptate și nimeni nu se așteaptă să execuți totul perfect din prima zi.',
        ],
      },
      {
        heading: 'Ce clasă să alegi în prima săptămână',
        paragraphs: [
          'Poți combina stiluri diferite în funcție de cum te simți mai confortabil:',
        ],
        bullets: [
          'Luni 16:30 — Body Kombat: cardio distractiv cu elemente de arte marțiale, fără contact fizic',
          'Marți 16:30 — Tabata: intervale scurte de 20s lucru / 10s pauză, fără coregrafii complicate',
          'Miercuri & Vineri 16:30 — Pilates: mișcare controlată pentru abdomen, spate și mobilitate',
          'Joi 16:30 — SuperFit Începători: tonifiere și energie pentru tot corpul',
        ],
      },
      {
        heading: 'Checklist simplu pentru prima vizită',
        paragraphs: [
          'Vino cu 10–15 minute mai devreme la recepție pe Strada Saturn 34, adu adidași curați de sală, apă și un prosop mic. Restul echipamentelor sunt deja pregătite în studio.',
        ],
      },
    ],
    ctaLabel: 'Vezi orarul complet al claselor',
    ctaHref: '/orar',
  },
  {
    slug: 'mortal-kombat-vs-body-kombat-vs-tabata',
    title: 'Mortal Kombat vs. Body Kombat vs. Tabata: ce clasă cardio alegi?',
    excerpt:
      'Toate trei ard calorii rapid și te scapă de stresul de peste zi, dar diferă ca ritm, coregrafie și nivel de intensitate. Comparație practică.',
    category: 'Clase Cardio',
    readTime: '5 min citire',
    publishedAt: '2026-12-04',
    authorName: 'Narcisa Dorin',
    authorRole: 'Master Trainer FightClub Galați',
    relatedClassIds: ['mortal-kombat', 'body-kombat', 'tabata'],
    sections: [
      {
        heading: 'Body Kombat — poarta de intrare în aerobic combat',
        paragraphs: [
          'Dacă îți place ideea loviturilor pe muzică dar ești la început, Body Kombat (Luni 16:30) este punctul ideal de start. Înveți postura corectă, seriile sunt accesibile și câștigi rezistență fără presiune.',
        ],
      },
      {
        heading: 'Mortal Kombat — adrenalină și ritm intens',
        paragraphs: [
          'După ce prinzi gustul și coordonarea, Mortal Kombat (Luni 08:10, 17:30, 18:30) urcă intensitatea și viteza combinațiilor. Este una dintre cele mai iubite clase din sală pentru că 60 de minute trec pe nesimțite.',
        ],
      },
      {
        heading: 'Tabata — eficiență pe cronometru (20s / 10s)',
        paragraphs: [
          'Dacă nu rezonezi cu pașii coregrafici și vrei doar exerciții directe (genuflexiuni, fandări, abdomen, cardio funcțional) în reprize scurte de 20 secunde urmate de 10 secunde pauză, Tabata (Marți 16:30) este alegerea cea mai practică.',
        ],
      },
    ],
    ctaLabel: 'Explorează toate clasele cardio',
    ctaHref: '/clase',
  },
  {
    slug: 'pilates-stretching-pentru-dureri-spate-birou',
    title: 'Pilates și Aerobic Stretching pentru munca la birou și postura spatelui',
    excerpt:
      '8 ore pe scaun îți blochează șoldurile și zona lombară. Află cum 2 ore pe săptămână de mișcare controlată pot schimba complet cum te simți.',
    category: 'Wellness & Postură',
    readTime: '4 min citire',
    publishedAt: '2026-11-28',
    authorName: 'Ana Serebrianska',
    authorRole: 'Instructor Pilates & Stretching',
    relatedClassIds: ['pilates', 'aerobic-stretching'],
    sections: [
      {
        heading: 'De ce nu este suficient doar cardio-ul când stai mult jos',
        paragraphs: [
          'Dacă vii direct de la birou și sari direct în antrenamente intense cu musculatura contractată, riști disconfort lombar sau cervical. Pilates-ul lucrează exact stabilizatorii profunzi ai coloanei și abdomenului care susțin postura corectă.',
        ],
      },
      {
        heading: 'Combinația ideală: Pilates (Mi/V) + Aerobic Stretching (Sâmbătă)',
        paragraphs: [
          'La FightClub Galați ai Pilates miercurea și vinerea de la 16:30–17:30, iar sâmbăta dimineața (08:30–09:30) poți completa cu Aerobic Stretching pentru detensionare și mobilitate generală.',
        ],
        bullets: [
          'Respirație conștientă și reducerea tensiunii din umeri și gât',
          'Tonifiere abdominală profundă fără presiune pe zona cervicală',
          'Flexibilitate crescută pentru antrenamentele de forță și cardio',
        ],
      },
    ],
    ctaLabel: 'Vezi detalii despre clasa de Pilates',
    ctaHref: '/clase/pilates',
  },
  {
    slug: 'body-pump-bosu-sau-full-body-tonifiere',
    title: 'Body Pump, Bosu sau Full Body? Cum alegi clasa pentru tonifiere',
    excerpt:
      'Vrei brațe definite, fesieri tonifiați și un abdomen mai ferm? Iată diferența reală dintre antrenamentul cu bară, platforma instabilă și circuitul full body.',
    category: 'Tonifiere & Forță',
    readTime: '4 min citire',
    publishedAt: '2026-11-21',
    authorName: 'Dinu Gabriel',
    authorRole: 'Instructor Circuit Full Body',
    relatedClassIds: ['body-pump', 'bosu', 'full-body'],
    sections: [
      {
        heading: 'Full Body (Luni 19:30) — baza echilibrată a săptămânii',
        paragraphs: [
          'Lucrezi toate grupele musculare mari într-o succesiune logică de exerciții. Este ideal pentru oricine vrea condiție fizică completă și consum caloric bun într-o oră de seară.',
        ],
      },
      {
        heading: 'Bosu (Marți 08:10 / 17:30 / 18:30 / 19:30) — echilibru și core profund',
        paragraphs: [
          'Suprafața instabilă obligă corpul să recruteze fibre musculare pe care aparatele clasice nu le activează ușor. Excelent pentru stabilitatea genunchilor, abdomen și fesieri.',
        ],
      },
      {
        heading: 'Body Pump (Miercuri 19:30) — sculptare cu bară și greutăți',
        paragraphs: [
          'Dacă vrei tonus muscular vizibil fără să improvizezi singur în sala de forță, Body Pump folosește bare și discuri reglabile pe muzică, astfel încât să progresezi controlat de la o săptămână la alta.',
        ],
      },
    ],
    ctaLabel: 'Calculează ce abonament ți se potrivește',
    ctaHref: '/preturi',
  },
  {
    slug: '5-greseli-la-inceput-de-sala-kinetoterapeut',
    title: '5 greșeli la început de sală care îți încetinesc progresul — sfatul kinetoterapeutului',
    excerpt:
      'De la supra-antrenamentul din prima săptămână până la ignorarea mobilității, iată cum să obții rezultate constante fără dureri articulare.',
    category: 'Kinetoterapie & PT',
    readTime: '5 min citire',
    publishedAt: '2026-11-15',
    authorName: 'Ionuț Cocoș',
    authorRole: 'Personal Trainer & Kinetoterapeut',
    relatedClassIds: ['full-body', 'pilates', 'body-pump'],
    sections: [
      {
        heading: '1. Prea mult prea repede în prima săptămână',
        paragraphs: [
          'Entuziasmul din primele zile îi face pe mulți să vină 6 zile la rând la intensitate maximă. Corpul are nevoie de 3–4 ședințe constante pe săptămână și zile de refacere ca să se adapteze și să ardă grăsime eficient.',
        ],
      },
      {
        heading: '2. Copierea exercițiilor fără să ții cont de postura proprie',
        paragraphs: [
          'Fiecare persoană are o mobilitate diferită la șolduri, umeri și coloană. Dacă simți durere ascuțită într-o articulație (nu efort muscular normal), exercițiul trebuie ajustat — exact aici intervine ghidajul unui antrenor sau al unui kinetoterapeut.',
        ],
      },
      {
        heading: '3. Săritul peste încălzire și stretching',
        paragraphs: [
          '5–10 minute de pregătire articulară și o clasă săptămânală de mobilitate (Pilates sau Aerobic Stretching) reduc drastic riscul de întinderi și te ajută să ridici mai eficient la fitness.',
        ],
      },
      {
        heading: 'Când merită să lucrezi 1-la-1 cu un Personal Trainer & Kinetoterapeut',
        paragraphs: [
          'Dacă revii după o accidentare, ai dureri de spate sau vrei un plan structurat strict pe corpul și obiectivul tău, câteva sesiuni individuale la început îți construiesc tehnica corectă pentru tot restul anului.',
        ],
      },
    ],
    ctaLabel: 'Descoperă Antrenamentul Personal & Kinetoterapie',
    ctaHref: '/antrenament-personal-kinetoterapie',
  },
];

export function getArticleBySlug(slug: string): GuideArticle | undefined {
  return guideArticles.find((a) => a.slug === slug);
}
