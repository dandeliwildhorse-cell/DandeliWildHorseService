import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Home from '@/pages/Home';
import Homestays from '@/pages/Homestays';
import Activities from '@/pages/Activities';
import Taxi from '@/pages/Taxi';
import Gallery from '@/pages/Gallery';
import About from '@/pages/About';
import Contact from '@/pages/Contact';

function App() {
  const [page, setPage] = useState('home');

  const handleNavigate = (newPage: string) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.title =
      page === 'home'
        ? 'Wild Horse - Dandeli | Your Gateway to Dandeli\'s Wild Adventures'
        : `Wild Horse - Dandeli | ${page.charAt(0).toUpperCase() + page.slice(1)}`;
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'homestays':
        return <Homestays />;
      case 'activities':
        return <Activities onNavigate={handleNavigate} />;
      case 'taxi':
        return <Taxi />;
      case 'gallery':
        return <Gallery />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      case 'sightseeing':
        return <Activities onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar currentPage={page} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />
    </div>
  );
}

export default App;
