export interface GymClass {
  id: string;
  title: string;
  level: 'Începător' | 'Intermediar' | 'Avansat' | 'Toate nivelele';
  schedule: string;
  image: string;
  description: string;
  category: string;
  duration: string;
  focus: string[];
  benefits: string[];
  whatToBring: string[];
  suitableFor: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  avatar: string;
  certifications: string[];
  socials: { instagram?: string; facebook?: string };
}

export interface ReviewHighlight {
  id: string;
  title: string;
  summary: string;
  tag: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export type DayKey =
  | 'luni'
  | 'marti'
  | 'miercuri'
  | 'joi'
  | 'vineri'
  | 'sambata'
  | 'duminica';

export interface ScheduleEntry {
  classId: string;
  day: DayKey;
  startTime: string;
  endTime: string;
}
