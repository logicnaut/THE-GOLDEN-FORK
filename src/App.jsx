import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reservations from './components/Reservations';
import Footer from './components/Footer';

function App() {
  return (
    <main className="font-sans selection:bg-gold selection:text-charcoal-dark">
      <Navbar />
      <Hero />
      <Menu />
      <Gallery />
      <Reservations />
      <Footer />
    </main>
  );
}

export default App;
