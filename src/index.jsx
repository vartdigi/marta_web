import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import React from 'react';
import './global.css';
import { App } from './components/App/App';
import { HomePage } from './pages/HomePage';
import { AboutFull } from './components/AboutFull/AboutFull.jsx';
import { MusicPage } from './pages/MusicPage/MusicPage.jsx';
import { GalleryPage } from './pages/GalleryPage/GalleryPage.jsx';
import { LANGS, LEGACY_ROUTES, ROUTES } from './i18n/routes.js';

const PAGES = {
  home: <HomePage />,
  about: <AboutFull />,
  music: <MusicPage />,
  gallery: <GalleryPage />,
};

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      // every page once per language, e.g. /music and /en/music
      ...Object.entries(PAGES).flatMap(([page, element]) =>
        LANGS.map((lang) => ({ path: ROUTES[page][lang], element })),
      ),
      ...Object.entries(LEGACY_ROUTES).map(([path, page]) => ({
        path,
        element: <Navigate to={ROUTES[page].cs} replace />,
      })),
      // unknown addresses lead to the home page of their language
      { path: '/en/*', element: <Navigate to={ROUTES.home.en} replace /> },
      { path: '*', element: <Navigate to={ROUTES.home.cs} replace /> },
    ],
  },
]);

createRoot(document.querySelector('#app')).render(
  <RouterProvider router={router} />,
);
