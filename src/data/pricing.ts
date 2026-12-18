export const FITNESS_MONTHLY_PRICE = 159;
export const STUDENT_MONTHLY_PRICE = 129;

export interface MultiMonthRow {
  period: string;
  months: number;
  total: number;
  monthly: number;
}

export interface MultiMonthOffer {
  id: 'fitness' | 'clase' | 'combo';
  label: string;
  baseMonthly: number;
  rows: MultiMonthRow[];
}

export const multiMonthOffers: MultiMonthOffer[] = [
  {
    id: 'fitness',
    label: 'Fitness',
    baseMonthly: FITNESS_MONTHLY_PRICE,
    rows: [
      { period: '3 Luni', months: 3, total: 449, monthly: 150 },
      { period: '6 Luni', months: 6, total: 839, monthly: 140 },
      { period: '12 Luni', months: 12, total: 1499, monthly: 125 },
    ],
  },
  {
    id: 'clase',
    label: 'Clase de Grup',
    baseMonthly: 299,
    rows: [
      { period: '3 Luni', months: 3, total: 849, monthly: 283 },
      { period: '6 Luni', months: 6, total: 1599, monthly: 266 },
      { period: '12 Luni', months: 12, total: 2799, monthly: 233 },
    ],
  },
  {
    id: 'combo',
    label: 'Clase de Grup + Fitness',
    baseMonthly: 329,
    rows: [
      { period: '3 Luni', months: 3, total: 899, monthly: 299 },
      { period: '6 Luni', months: 6, total: 1699, monthly: 283 },
      { period: '12 Luni', months: 12, total: 2999, monthly: 249 },
    ],
  },
];

export const experienceOffers = [
  {
    id: 'exp-7',
    label: '7 zile experience',
    price: 59,
    summary: 'Ideal pentru prima săptămână de testare în sală și la clase',
  },
  {
    id: 'exp-14',
    label: '14 zile experience',
    price: 119,
    summary: 'Două săptămâni să încerci mai multe tipuri de clase și fitness',
  },
] as const;

export const groupClassPlans = [
  { label: '8 ședințe / lună', price: 259, sessionsPerWeek: '2 ședințe / săptămână' },
  { label: '12 ședințe / lună', price: 279, sessionsPerWeek: '3 ședințe / săptămână' },
] as const;

export const studentBenefits = [
  'Sală nouă, aparatură modernă',
  'Ventilație proprie cu aer purificat – printre puținele săli din oraș',
  'Sistem de acces inteligent – fără aglomerație',
  'Condiții premium, atenție la detalii',
] as const;
