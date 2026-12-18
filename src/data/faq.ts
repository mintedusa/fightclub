export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'incepator-prima-data',
    question: 'Nu am mai făcut sport de mult timp. Pot veni la clasele de grup?',
    answer:
      'Da! De luni până vineri, la ora 16:30 avem clase special gândite pentru începători (Body Kombat, Tabata, Pilates și SuperFit). Instructorii adaptează exercițiile la ritmul tău, iar sâmbăta la 08:30 poți încerca Aerobic Stretching.',
  },
  {
    id: 'ce-aduc',
    question: 'Ce trebuie să aduc la primul antrenament?',
    answer:
      'Ai nevoie doar de încălțăminte sport curată de schimb (pentru interior), echipament lejer, o sticlă cu apă și un prosop. Salteluțele, greutățile, benzile și platformele Bosu sunt disponibile la sală.',
  },
  {
    id: 'cum-rezerv',
    question: 'Cum îmi fac abonament și cum rezerv locul la clase?',
    answer:
      'Abonamentele se activează direct la recepția sălii (Strada Saturn 34, Galați) sau ne poți contacta pe WhatsApp / telefon la 0752 960 301. După activare, folosești aplicația gratuită GMA pentru a vedea abonamentul și a rezerva locul la clasă.',
  },
  {
    id: 'experience-pass',
    question: 'Cum funcționează oferta 7 zile Experience (59 RON)?',
    answer:
      'Este pachetul ideal pentru a testa sala înainte să alegi un abonament lunar: timp de 7 zile consecutive (sau 14 zile la 119 RON) vezi cum te simți la antrenamente, cunoști instructorii și atmosfera din sală.',
  },
  {
    id: 'program-sala-vs-clase',
    question: 'Care este diferența dintre programul sălii de fitness și orarul claselor?',
    answer:
      'Zona de fitness (aparate și greutăți) este deschisă Luni–Vineri 07:00–22:00 și Sâmbătă 07:00–17:00 (Duminică închis). Clasele de grup au loc după orarul fix săptămânal (08:10 dimineața și 16:30–20:30 seara în timpul săptămânii, plus sâmbătă la 08:30).',
  },
  {
    id: 'elevi-studenti',
    question: 'Ce include abonamentul pentru Elevi și Studenți de 129 RON/lună?',
    answer:
      'Include acces Full Fitness All Day în sala dotată cu aparatură modernă, sistem propriu de ventilație cu aer purificat și acces inteligent fără aglomerație, la tarif redus de 129 RON / lună.',
  },
  {
    id: 'family-offer',
    question: 'Cum se aplică Ofertă Family (149 RON)?',
    answer:
      'Dacă tu ai abonament la clase de grup și vrei să aduci o persoană dragă la zona de fitness, acea persoană plătește doar 149 RON/lună pentru fitness. Singura condiție este ca ambele abonamente să fie făcute în același timp.',
  },
  {
    id: 'personal-training',
    question: 'Pot lucra 1-la-1 cu un antrenor personal sau kinetoterapeut?',
    answer:
      'Da. Ionuț Cocoș este personal trainer și kinetoterapeut licențiat în echipa FightClub Galați — ideal dacă vrei un program personalizat de slăbire, masă musculară, corectare posturală sau recuperare după accidentări.',
  },
];
