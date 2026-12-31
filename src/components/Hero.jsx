import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { scrollToSection } from '../utils/scrollToSection';
import { MOTION, runResponsiveMotion, attachHoverMotion } from '../utils/motion';
import b2bProductsImage from '../assets/b2b_products_isolated.webp';
import b2bProducts520 from '../assets/b2b_products_isolated-520.webp';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef(null);

  useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      const tl = gsap.timeline();

      // 1. Headline word reveal inside clipped lines (0.85s)
      tl.from(".gs-split-word", {
        yPercent: 105,
        duration: MOTION.duration.slow,
        stagger: isDesktop ? 0.07 : 0.04,
        ease: MOTION.ease.entrance,
        clearProps: "transform"
      }, 0)
        // 2. Supporting paragraph (kept immediately paintable for LCP while gliding smoothly)
        .from(".hero-text", {
          y: 12,
          duration: 0.65,
          ease: MOTION.ease.entrance,
          clearProps: "transform"
        }, 0.08)
        // 3. CTA Buttons (0.55s)
        .from(".hero-cta-group .btn", {
          opacity: 0,
          y: 14,
          duration: 0.55,
          stagger: isDesktop ? 0.09 : 0.05,
          ease: MOTION.ease.entrance,
          clearProps: "transform,opacity"
        }, 0.16)
        // 4. Subtle clip-path reveal on Hero visual + gentle image settle
        .fromTo(".hero-hub-visual",
          {
            clipPath: "inset(8% 8% 8% 8% round 16px)",
            opacity: 0.01
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            opacity: 1,
            duration: 0.8,
            ease: MOTION.ease.entrance,
            clearProps: "clipPath,opacity"
          },
          0.08)
        .from(".hub-main-image", {
          scale: 1.04,
          duration: 0.85,
          ease: MOTION.ease.entrance,
          clearProps: "transform"
        }, 0.08)
        // 6. Hub Labels
        .from(".hub-label", {
          opacity: 0,
          y: 10,
          scale: 0.94,
          duration: 0.4,
          stagger: isDesktop ? 0.05 : 0.03,
          ease: MOTION.ease.smooth,
          clearProps: "transform,opacity"
        }, 0.28);

      // Subtle desktop-only parallax on decorative background & labels
      if (isDesktop) {
        gsap.to(".hub-bg-graphic", {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          },
          y: 26,
          ease: "none"
        });

        gsap.to(".hub-label", {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          },
          y: -10,
          ease: "none"
        });
      }

      const cleanBtnHover = attachHoverMotion(heroRef.current, ".hero-cta-group .btn", () => ({
        enter: { y: -2, scale: 1.02, duration: 0.22, ease: "power2.out" },
        leave: { y: 0, scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform" },
      }));

      const cleanLabelHover = attachHoverMotion(heroRef.current, ".hub-label", () => ({
        enter: { y: -2, scale: 1.03, duration: 0.22, ease: "power2.out" },
        leave: { y: 0, scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform" },
      }));

      return () => {
        cleanBtnHover();
        cleanLabelHover();
      };
    });
  }, { scope: heroRef });

  return (
    <section id="home" className="hero" ref={heroRef} aria-labelledby="hero-heading">
      <div className="hero-split">
        <div className="hero-content">
          <div className="hero-container">
            <h1 id="hero-heading" className="hero-title">
              <div className="gs-split-line" style={{ overflow: 'hidden' }}>
                <span className="gs-split-word" style={{ display: 'inline-block' }}>One</span>{' '}
                <span className="gs-split-word" style={{ display: 'inline-block' }}>Partner.</span>
              </div>
              <div className="gs-split-line" style={{ overflow: 'hidden' }}>
                <span className="gs-split-word" style={{ display: 'inline-block' }}>Every</span>{' '}
                <span className="gs-split-word highlight-blue" style={{ display: 'inline-block' }}>Business</span>{' '}
                <span className="gs-split-word highlight-blue" style={{ display: 'inline-block' }}>Supply.</span>
              </div>
            </h1>

            <p className="hero-text">
              Reliable B2B supplies for your everyday business needs.
            </p>

            <div className="hero-cta-group">
              <button type="button" className="btn btn-primary" onClick={() => scrollToSection('contact')}>Request a Quote</button>
              <button type="button" className="btn btn-secondary" onClick={() => scrollToSection('products')}>Explore Products</button>
            </div>
          </div>
        </div>

        {/* Right Image / Supply Hub Visual */}
        <div className="hero-hub-wrapper">
          <div className="hero-hub-visual">
            <div className="hub-bg-graphic"></div>

            <img
              src={b2bProductsImage}
              srcSet={`${b2bProducts520} 520w, ${b2bProductsImage} 960w`}
              sizes="(max-width: 640px) 92vw, 500px"
              alt="Wholesale B2B supplies in Chennai including corrugated packaging boxes, safety helmets, PPE goggles, cleaning chemicals, and office stationery"
              className="hub-main-image"
              width="500"
              height="500"
              fetchPriority="high"
              decoding="async"
            />

            <div className="hub-label label-packaging">
              <span className="label-dot"></span> PACKAGING
            </div>
            <div className="hub-label label-safety">
              <span className="label-dot"></span> SAFETY & PPE
            </div>
            <div className="hub-label label-cleaning">
              <span className="label-dot"></span> CLEANING
            </div>
            <div className="hub-label label-office">
              <span className="label-dot"></span> OFFICE
            </div>
            <div className="hub-label label-workspace">
              <span className="label-dot"></span> WORKSPACE
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
