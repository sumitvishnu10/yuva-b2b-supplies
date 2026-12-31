import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { scrollToSection } from '../utils/scrollToSection';
import { MOTION, runResponsiveMotion, attachHoverMotion } from '../utils/motion';
import logoImage from '../assets/yuva-logo.webp';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (window.scrollY < 80) {
        setActiveSection('home');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useGSAP(() => {
    runResponsiveMotion(({ isMobile }) => {
      const tl = gsap.timeline();

      tl.from(".logo-link", {
        opacity: 0,
        y: -6,
        duration: MOTION.duration.fast,
        ease: MOTION.ease.smooth,
        clearProps: "transform,opacity"
      });

      if (!isMobile) {
        tl.from(".nav-links li", {
          y: -8,
          opacity: 0,
          duration: MOTION.duration.fast,
          stagger: 0.04,
          ease: MOTION.ease.smooth,
          clearProps: "transform,opacity"
        }, "-=0.2")
          .from(".nav-actions .btn", {
            y: -6,
            opacity: 0,
            duration: MOTION.duration.fast,
            ease: MOTION.ease.smooth,
            clearProps: "transform,opacity"
          }, "-=0.2");

        const cleanNavHover = attachHoverMotion(headerRef.current, ".nav-links a", () => ({
          enter: { y: -1, duration: 0.2, ease: "power2.out" },
          leave: { y: 0, duration: 0.2, ease: "power2.out", clearProps: "transform" },
        }));

        const cleanBtnHover = attachHoverMotion(headerRef.current, ".nav-actions .btn", () => ({
          enter: { y: -2, scale: 1.02, duration: 0.22, ease: "power2.out" },
          leave: { y: 0, scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform" },
        }));

        return () => {
          cleanNavHover();
          cleanBtnHover();
        };
      }
    });

    // ScrollSpy Logic (Run regardless of reduced motion; automatically reverted by useGSAP)
    const sections = ['home', 'about', 'industries', 'products', 'why-us', 'contact'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id)
        });
      }
    });

  }, { scope: headerRef });

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleSectionLink = (e, id, closeMenu = false) => {
    e.preventDefault();
    if (closeMenu) setMobileMenuOpen(false);
    scrollToSection(id);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'industries', label: 'Industries' },
    { id: 'products', label: 'Products' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header ref={headerRef} className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" onClick={(e) => handleSectionLink(e, 'home')} className="logo-link">
          <div className="branding-top-row">
            <img src={logoImage} alt="YUVA B2B SUPPLIES logo" className="nav-logo" width="91" height="60" decoding="async" />
            <div className="branding-text">
              <span className="brand-name">YUVA</span>
              <span className="brand-sub">
                <span className="text-blue">B2B</span> SUPPLIES
              </span>
            </div>
          </div>
          <span className="brand-tagline">Your Business, Our Supplies, Grow Together</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleSectionLink(e, item.id)}
                  className={activeSection === item.id ? 'active' : ''}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-primary" onClick={() => scrollToSection('contact')}>
            Request a Quote
          </button>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu" aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleSectionLink(e, item.id, true)}
                className={activeSection === item.id ? 'active' : ''}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-nav-actions">
          <button
            type="button"
            className="btn btn-primary w-full"
            onClick={() => {
              setMobileMenuOpen(false);
              scrollToSection('contact');
            }}
          >
            Request a Quote
          </button>
        </div>
      </nav>
    </header>
  );
}
