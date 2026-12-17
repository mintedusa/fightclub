const BASE = import.meta.env.BASE_URL;

export interface GalleryVideo {
  id: number;
  src: string;
  poster: string;
  title: string;
  category: string;
}

export const galleryVideos: GalleryVideo[] = [
  { id: 1, src: `${BASE}gallery/gallery-1.mp4`, poster: `${BASE}gallery/gallery-1-poster.jpg`, title: 'Antrenament FightClub', category: 'Clase de Grup' },
  { id: 2, src: `${BASE}gallery/gallery-2.mp4`, poster: `${BASE}gallery/gallery-2-poster.jpg`, title: 'Energie la clasele de grup', category: 'Cardio' },
  { id: 3, src: `${BASE}gallery/gallery-3.mp4`, poster: `${BASE}gallery/gallery-3-poster.jpg`, title: 'Antrenament Intensiv', category: 'Cardio' },
  { id: 4, src: `${BASE}gallery/gallery-4.mp4`, poster: `${BASE}gallery/gallery-4-poster.jpg`, title: 'Sesiune de Fitness', category: 'Fitness' },
  { id: 5, src: `${BASE}gallery/gallery-5.mp4`, poster: `${BASE}gallery/gallery-5-poster.jpg`, title: 'Sala de Aerobic', category: 'Studio' },
  { id: 6, src: `${BASE}gallery/gallery-6.mp4`, poster: `${BASE}gallery/gallery-6-poster.jpg`, title: 'Sala de Forță', category: 'Fitness' },
  { id: 7, src: `${BASE}gallery/gallery-7.mp4`, poster: `${BASE}gallery/gallery-7-poster.jpg`, title: 'Atmosferă din antrenament', category: 'Clase de Grup' },
  { id: 8, src: `${BASE}gallery/gallery-8.mp4`, poster: `${BASE}gallery/gallery-8-poster.jpg`, title: 'Functional Training', category: 'Funcțional' },
  { id: 9, src: `${BASE}gallery/gallery-9.mp4`, poster: `${BASE}gallery/gallery-9-poster.jpg`, title: 'Clasa Bosu', category: 'Funcțional' },
  { id: 10, src: `${BASE}gallery/gallery-10.mp4`, poster: `${BASE}gallery/gallery-10-poster.jpg`, title: 'Zona de Fitness & Aparate', category: 'Fitness' },
  { id: 11, src: `${BASE}gallery/gallery-11.mp4`, poster: `${BASE}gallery/gallery-11-poster.jpg`, title: 'Antrenament cu Gantere', category: 'Fitness' },
];
