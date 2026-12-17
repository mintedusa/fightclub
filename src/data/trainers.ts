import type { Trainer } from '../types';
import ionutImg from '../assets/Ionut.webp';
import narcisaImg from '../assets/Narcisa.webp';
import stefuImg from '../assets/Stefu-Veronica.webp';
import gabrielImg from '../assets/Gabriel-Dinu.webp';
import anaImg from '../assets/Ana.webp';

export const trainers: Trainer[] = [
  {
    id: 'narcisa-dorin',
    name: 'Narcisa Dorin',
    specialty: 'Master Trainer & Fondatoare',
    bio: 'Master trainer și fondatoarea FightClub Galați. Conduce cu energie și precizie fiecare sesiune, specializată în clase de aerobic intens și avansați pentru rezultate maxime.',
    avatar: narcisaImg,
    certifications: ['Master Trainer', 'Clase Avansați'],
    socials: {
      instagram: 'https://www.instagram.com/narcisa_fitness/',
      facebook: 'https://www.facebook.com/fightclubgl',
    },
  },
  {
    id: 'ionut-cocos',
    name: 'Ionuț Cocoș',
    specialty: 'Personal Trainer & Kinetoterapeut',
    bio: 'Kinetoterapeut și antrenor personal. Construiește programe eficiente și sigure pentru tonifiere, forță și recuperare, adaptate posturii și obiectivelor fiecărei persoane.',
    avatar: ionutImg,
    certifications: ['Facultatea de Educație Fizică și Sport', 'Kinetoterapie', 'Personal Trainer'],
    socials: {},
  },
  {
    id: 'stefu-veronica',
    name: 'Ștefu Veronica',
    specialty: 'Antrenor Clase Începători & Avansați',
    bio: 'Antrenor dedicat claselor de grup, cu o energie contagioasă care motivează atât începătorii la primele ședințe, cât și sportivii avansați să se depășească.',
    avatar: stefuImg,
    certifications: ['Antrenor Clase Grup', 'Aerobic & Fitness'],
    socials: {},
  },
  {
    id: 'dinu-gabriel',
    name: 'Dinu Gabriel',
    specialty: 'Antrenor Circuit Full Body',
    bio: 'Specialist în antrenamente circuit full body, cu accent pe tonifiere, rezistență și arderea caloriilor. Sesiunile lui sunt structurate, dinamice și eficiente.',
    avatar: gabrielImg,
    certifications: ['Circuit Training', 'Full Body Fitness'],
    socials: {},
  },
  {
    id: 'ana-serebrianska',
    name: 'Ana Serebrianska',
    specialty: 'Antrenor Pilates & Stretching',
    bio: 'Instructor Pilates & Stretching, pasionată de mișcarea controlată și flexibilitate. Sesiunile ei combină tehnica Pilates cu stretching profund pentru postură și recuperare optimă.',
    avatar: anaImg,
    certifications: ['Pilates Instructor', 'Stretching & Mobilitate'],
    socials: {},
  },
];
