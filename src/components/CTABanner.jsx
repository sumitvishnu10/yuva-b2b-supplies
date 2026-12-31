import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { scrollToSection } from '../utils/scrollToSection';
import { MOTION, runResponsiveMotion, attachHoverMotion } from '../utils/motion';
import './CTABanner.css';

gsap.registerPlugin(ScrollTrigger);

export function CTABanner() {
  const ctaRef = useRef(null);

  useGSAP(() => {
    runResponsiveMotion(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cta-banner-wrapper",
          start: MOTION.triggerStart,
          once: true
        }
      });

      tl.from(".cta-title", {
        y: 18,
        opacity: 0,
        duration: MOTION.duration.base,
        ease: MOTION.ease.entrance,
        clearProps: "transform,opacity"
      })
        .from(".cta-text", {
          y: 14,
          opacity: 0,
          duration: 0.5,
          ease: MOTION.ease.entrance,
          clearProps: "transform,opacity"
        }, "-=0.35")
        .from(".cta-actions .btn", {
          y: 12,
          opacity: 0,
          duration: 0.45,
          ease: MOTION.ease.smooth,
          clearProps: "transform,opacity"
        }, "-=0.3");

      return attachHoverMotion(ctaRef.current, ".cta-btn-primary", () => ({
        enter: { y: -2, scale: 1.02, duration: 0.24, ease: "power2.out" },
        leave: { y: 0, scale: 1, duration: 0.24, ease: "power2.out", clearProps: "transform" },
      }));
    });
  }, { scope: ctaRef });

  return (
    <div className="cta-banner-wrapper" ref={ctaRef} style={{ backgroundColor: 'var(--bg-white)', padding: '2px' }}>
      <section className="cta-banner" aria-labelledby="cta-heading">
        <div className="cta-abstract-line" aria-hidden="true"></div>

        <div className="container relative z-10">
          <div className="cta-content">
            <h2 id="cta-heading" className="cta-title">Ready to simplify your procurement?</h2>

            <p className="cta-text">
              Tell us what your business needs and get a tailored quote.
            </p>

            <div className="cta-actions">
              <button type="button" className="btn btn-primary cta-btn-primary" onClick={() => scrollToSection('contact')}>
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
