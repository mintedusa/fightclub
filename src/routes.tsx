import type { RouteObject } from 'react-router-dom';
import Layout from './components/ui/Layout';
import HomePage from './pages/HomePage';
import ClassesPage from './pages/ClassesPage';
import ClassDetailPage from './pages/ClassDetailPage';
import SchedulePage from './pages/SchedulePage';
import TrainersPage from './pages/TrainersPage';
import PersonalTrainingPage from './pages/PersonalTrainingPage';
import PricingPage from './pages/PricingPage';
import ExperiencePage from './pages/ExperiencePage';
import GalleryPage from './pages/GalleryPage';
import GuidePage from './pages/GuidePage';
import GuideArticlePage from './pages/GuideArticlePage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';
import { classes } from './data/classes';
import { guideArticles } from './data/articles';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'clase', element: <ClassesPage /> },
      { path: 'clase/:slug', element: <ClassDetailPage /> },
      { path: 'orar', element: <SchedulePage /> },
      { path: 'traineri', element: <TrainersPage /> },
      { path: 'antrenament-personal-kinetoterapie', element: <PersonalTrainingPage /> },
      { path: 'preturi', element: <PricingPage /> },
      { path: 'experience', element: <ExperiencePage /> },
      { path: 'galerie', element: <GalleryPage /> },
      { path: 'ghid', element: <GuidePage /> },
      { path: 'ghid/:slug', element: <GuideArticlePage /> },
      { path: 'intrebari-frecvente', element: <FaqPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'politica-confidentialitate', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export function getPrerenderPaths(): string[] {
  return [
    '/',
    '/experience',
    '/clase',
    ...classes.map((c) => `/clase/${c.id}`),
    '/orar',
    '/traineri',
    '/antrenament-personal-kinetoterapie',
    '/preturi',
    '/ghid',
    ...guideArticles.map((a) => `/ghid/${a.slug}`),
    '/intrebari-frecvente',
    '/galerie',
    '/contact',
    '/politica-confidentialitate',
  ];
}
