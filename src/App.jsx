import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';


gsap.registerPlugin(ScrollTrigger);

function App() {
  const location = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';

    // Ensure ScrollTrigger recalculates page height on route change
    const timerId = window.setTimeout(() => ScrollTrigger.refresh(), 100);

    // Handle hash scrolling
    let hashTimerId;
    if (location.hash) {
      hashTimerId = window.setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      window.clearTimeout(timerId);
      if (hashTimerId) window.clearTimeout(hashTimerId);
    };
  }, [location.pathname, location.hash]);

  return (
    <div className="app-wrapper">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
