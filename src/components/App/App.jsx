import { Outlet, ScrollRestoration } from 'react-router-dom';
import React from 'react';
import { Header } from '../../components/Header/Header.jsx';
import { Footer } from '../../components/Footer/Footer.jsx';

export const App = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {/* scrolls to top on page change, to #hash targets, and restores on back */}
      <ScrollRestoration />
    </>
  );
};
