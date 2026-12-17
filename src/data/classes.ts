import type { GymClass } from '../types';
import bosuImg from '../assets/bosu.jpg';

export const classes: GymClass[] = [
  {
    id: 'mortal-kombat',
    title: 'Mortal Kombat',
    level: 'Intermediar',
    schedule: 'L  08:10 / 17:30 / 18:30',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&q=80',
    description:
      'Clasă de aerobic cu elemente de arte marțiale — combinații dinamice de lovituri pe muzică energică.',
    category: 'Cardio',
    duration: '60 minute',
    focus: ['Cardio intens', 'Brațe & umeri', 'Core & rotație', 'Coordonare'],
    benefits: [
      'Ardere ridicată de calorii prin combinații fluide fără contact fizic',
      'Eliberare rapidă de stres și creșterea rezistenței cardiovasculare',
      'Tonifierea părții superioare și a abdomenului prin lovituri controlate',
    ],
    whatToBring: ['Încălțăminte sport curată de sală', 'Apă (minimum 500 ml)', 'Prosop mic'],
    suitableFor:
      'Persoane cu minimă experiență la clasele de grup care vor un antrenament cardio ritmat și energic.',
  },
  {
    id: 'body-kombat',
    title: 'Body Kombat',
    level: 'Începător',
    schedule: 'L  16:30 - 17:30',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80',
    description:
      'Variantă accesibilă de aerobic combat — perfectă pentru cei care vor să înceapă activ și distractiv.',
    category: 'Cardio',
    duration: '60 minute',
    focus: ['Cardio progresiv', 'Mobilitate', 'Tehnică de bază', 'Rezistență'],
    benefits: [
      'Ritm accesibil, cu explicații clare pentru fiecare combinație de pași și brațe',
      'Fără contact fizic sau sparring — doar fitness pe muzică',
      'Crește condiția fizică pas cu pas fără să te simți copleșit la prima vizită',
    ],
    whatToBring: ['Adidași curați pentru interior', 'Echipament lejer', 'Apă și prosop'],
    suitableFor:
      'Începători și persoane care revin după o pauză de mișcare și vor să prindă ritmul în siguranță.',
  },
  {
    id: 'full-body',
    title: 'Full Body',
    level: 'Toate nivelele',
    schedule: 'L  19:30 - 20:30',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
    description:
      'Antrenament complet care lucrează toate grupele musculare — forță, rezistență și condiție fizică generală.',
    category: 'Funcțional',
    duration: '60 minute',
    focus: ['Picioare & fesieri', 'Spate & piept', 'Abdomen', 'Rezistență musculară'],
    benefits: [
      'Stimulează uniform toate grupele musculare într-o singură oră',
      'Îmbunătățește tonusul general și postura zilnică',
      'Greutățile și intensitatea se pot adapta ușor nivelului fiecărui participant',
    ],
    whatToBring: ['Încălțăminte stabilă de sală', 'Apă', 'Prosop'],
    suitableFor:
      'Oricine dorește o sesiune echilibrată de seară care combină forța funcțională și tonifierea completă.',
  },
  {
    id: 'bosu',
    title: 'Bosu',
    level: 'Intermediar',
    schedule: 'M  08:10 / 17:30 / 18:30 / 19:30',
    image: bosuImg,
    description:
      'Antrenament pe platforma Bosu pentru echilibru, stabilitate și tonifiere musculară profundă.',
    category: 'Funcțional',
    duration: '60 minute',
    focus: ['Echilibru & propriocepție', 'Core profund', 'Fesieri & coapse', 'Stabilitate articulară'],
    benefits: [
      'Activează musculatura profundă a trunchiului și stabilizează gleznele și genunchii',
      'Impact mai blând asupra articulațiilor comparativ cu săriturile pe podea dură',
      'Varietate mare de exerciții cardio și de tonifiere pe cupolă sau platformă',
    ],
    whatToBring: ['Încălțăminte cu aderență bună', 'Apă', 'Prosop'],
    suitableFor:
      'Cei care vor să-și îmbunătățească echilibrul, abdomenul și tonifierea picioarelor printr-o clasă dinamică.',
  },
  {
    id: 'tabata',
    title: 'Tabata',
    level: 'Începător',
    schedule: 'M  16:30 - 17:30',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80',
    description:
      'Antrenament HIIT structurat pe intervale de 20 secunde efort / 10 secunde pauză — ardere maximă în timp minim.',
    category: 'Cardio',
    duration: '60 minute',
    focus: ['Intervale 20s/10s', 'Ardere calorică', 'Rezistență metabolică', 'Tonifiere'],
    benefits: [
      'Fiecare își dozează viteza în cele 20 de secunde de lucru, fiind ideal la 16:30 pentru începători',
      'Îmbunătățește rapid capacitatea cardio și accelerează metabolismul post-antrenament',
      'Exerciții simple, ușor de urmărit, fără coregrafii complicate',
    ],
    whatToBring: ['Încălțăminte sport de interior', 'Apă', 'Prosop'],
    suitableFor:
      'Persoane care preferă exerciții directe, pe cronometru, în locul coregrafiilor de dans sau aerobic.',
  },
  {
    id: 'functional-step',
    title: 'Functional Step',
    level: 'Avansat',
    schedule: 'Mi  08:10 / 17:30 / 18:30',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    description:
      'Step aerobic cu exerciții funcționale integrat — cardio intens combinat cu lucru de forță și coordonare.',
    category: 'Funcțional',
    duration: '60 minute',
    focus: ['Step cardio', 'Picioare & fesieri', 'Coordonare', 'Forță funcțională'],
    benefits: [
      'Combină ritmul alert al stepper-ului cu exerciții funcționale pentru tot corpul',
      'Crește semnificativ rezistența la efort și agilitatea',
      'Lucrează intens zona inferioară și trunchiul în același antrenament',
    ],
    whatToBring: ['Adidași cu amortizare bună', 'Apă', 'Prosop'],
    suitableFor:
      'Participanți cu experiență care caută un antrenament provocator și ritmat de mijloc de săptămână.',
  },
  {
    id: 'pilates',
    title: 'Pilates',
    level: 'Toate nivelele',
    schedule: 'Mi / V  16:30 - 17:30',
    image: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?w=600&q=80',
    description:
      'Antrenament de core și mobilitate bazat pe tehnica Pilates — postură, flexibilitate și recuperare activă.',
    category: 'Wellness',
    duration: '60 minute',
    focus: ['Postură & coloană', 'Abdomen profund', 'Respirație controlată', 'Mobilitate'],
    benefits: [
      'Reduce rigiditatea acumulată din munca de birou și susține sănătatea spatelui',
      'Întărește musculatura profundă fără impact articular',
      'Condusă de Ana Serebrianska într-un ritm calm, atent la alinierea corpului',
    ],
    whatToBring: ['Haine comode', 'Șosete curate sau antiderapante', 'Apă și prosop personal'],
    suitableFor:
      'Oricine dorește o postură mai bună, abdomen ferm și recuperare fără sărituri — de la începători la sportivi.',
  },
  {
    id: 'body-pump',
    title: 'Body Pump',
    level: 'Intermediar',
    schedule: 'Mi  19:30 - 20:30',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    description:
      'Clasă de forță cu bara și greutăți pe muzică — tonifiere completă și creștere a masei musculare.',
    category: 'Funcțional',
    duration: '60 minute',
    focus: ['Forță cu bară & discuri', 'Tonifiere completă', 'Tehnică corectă', 'Rezistență musculară'],
    benefits: [
      'Sculptează musculatura prin repetări controlate pe grupe mari (spate, picioare, piept, brațe)',
      'Îți alegi greutatea potrivită pe bară astfel încât să progresezi săptămânal',
      'Alternative excelentă la antrenamentul individual din sala de forță dacă preferi energia de grup',
    ],
    whatToBring: ['Încălțăminte plată/stabilă', 'Apă', 'Prosop pentru bancă/saltea'],
    suitableFor:
      'Persoane care vor definire musculară, creștere a forței și ghidaj de grup pe muzică.',
  },
  {
    id: 'superfit',
    title: 'SuperFit',
    level: 'Toate nivelele',
    schedule: 'J  08:10 / 16:30 / 17:30 / 18:30 / 19:30',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80',
    description:
      'Clasă de fitness de intensitate înaltă cu exerciții variate — disponibilă pentru toate nivelele de pregătire.',
    category: 'Cardio',
    duration: '60 minute',
    focus: ['Condiție fizică generală', 'Cardio + forță', 'Ardere grăsimi', 'Rezistență'],
    benefits: [
      '5 intervale orare joia — ușor de integrat indiferent de programul de lucru sau facultate',
      'Slotul de la 16:30 este adaptat începătorilor, iar restul orelor cresc intensitatea',
      'Antrenament variat care combină exerciții cardio și de tonifiere',
    ],
    whatToBring: ['Încălțăminte sport de interior', 'Apă', 'Prosop'],
    suitableFor:
      'Toate nivelele: alege ora 16:30 pentru ritm de inițiere sau orele de dimineață/seară pentru ritm avansat.',
  },
  {
    id: 'surpriza',
    title: 'Surpriza',
    level: 'Avansat',
    schedule: 'V  08:10 / 17:30 / 18:30',
    image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&q=80',
    description:
      'Clasă cu conținut diferit în fiecare săptămână — antrenament surpriză care îți provoacă limitele.',
    category: 'Cardio',
    duration: '60 minute',
    focus: ['Varietate totală', 'Anduranță', 'Provocare săptămânală', 'Energie'],
    benefits: [
      'Previne rutina și platoul de progres prin combinații noi în fiecare vineri',
      'Testează și îmbunătățește atât anduranța cardio, cât și forța musculară',
      'Încheie săptămâna de lucru cu un boost real de energie',
    ],
    whatToBring: ['Încălțăminte sport curată', 'Apă', 'Prosop'],
    suitableFor:
      'Membri activi și sportivi care stăpânesc deja bazele și vor un final de săptămână intens.',
  },
  {
    id: 'aerobic-stretching',
    title: 'Aerobic Stretching',
    level: 'Toate nivelele',
    schedule: 'S  08:30 - 09:30',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
    description:
      'Clasă de stretching aerobic pentru recuperare, flexibilitate și relaxare — ideală după o săptămână intensă.',
    category: 'Wellness',
    duration: '60 minute',
    focus: ['Flexibilitate', 'Relaxare musculară', 'Mobilitate articulară', 'Recuperare'],
    benefits: [
      'Întinde grupele musculare solicitate peste săptămână și reduce febra musculară',
      'Îmbunătățește amplitudinea mișcărilor pentru performanțe mai bune la celelalte clase',
      'Început perfect și liniștit pentru dimineața de sâmbătă',
    ],
    whatToBring: ['Îmbrăcăminte flexibilă', 'Apă', 'Prosop mare pentru saltea'],
    suitableFor:
      'Oricine — atât începători care vor mobilitate, cât și membri avansați care au nevoie de recuperare activă.',
  },
];

export function getClassById(id: string): GymClass | undefined {
  return classes.find((c) => c.id === id);
}
