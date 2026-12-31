import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MOTION, runResponsiveMotion, animateClipReveal, attachHoverMotion } from '../utils/motion';
import aboutNetworkBg from '../assets/about_supply_network.webp';
import aboutNetwork540 from '../assets/about_supply_network-540.webp';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const aboutRef = useRef(null);

  useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-grid",
          start: MOTION.triggerStart,
          once: true
        }
      });

      // Opposite directions on desktop: text enters from left, image from right
      tl.from([".gs-label", ".gs-title"], {
        x: isDesktop ? -24 : 0,
        y: isDesktop ? 0 : 18,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: MOTION.stagger.relaxed,
        ease: MOTION.ease.entrance,
        clearProps: "transform,opacity"
      })
        .from(".about-text-group p", {
          x: isDesktop ? -18 : 0,
          y: isDesktop ? 0 : 14,
          opacity: 0,
          duration: 0.55,
          stagger: isDesktop ? 0.12 : 0.08,
          ease: MOTION.ease.entrance,
          clearProps: "transform,opacity"
        }, "-=0.35")
        .from(".gs-highlight", {
          x: isDesktop ? -14 : 0,
          y: isDesktop ? 0 : 14,
          opacity: 0,
          duration: 0.5,
          ease: MOTION.ease.entrance,
          clearProps: "transform,opacity"
        }, "-=0.25")
        .from(".highlight-line", {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 0.45,
          ease: MOTION.ease.smooth,
          clearProps: "transform"
        }, "-=0.35");

      // Image enters smoothly from opposite direction with mask reveal
      animateClipReveal(".about-image-wrapper", ".about-image-wrapper", {
        fromClip: isDesktop ? "inset(0 0 0 100% round 12px)" : "inset(0 0 100% 0 round 12px)",
        toClip: "inset(0 0% 0 0 round 12px)",
        duration: MOTION.duration.slow,
      });

      gsap.from(".about-image-wrapper", {
        scrollTrigger: {
          trigger: ".about-image-wrapper",
          start: MOTION.triggerStart,
          once: true
        },
        x: isDesktop ? 24 : 0,
        y: isDesktop ? 0 : 16,
        duration: MOTION.duration.slow,
        ease: MOTION.ease.entrance,
        clearProps: "transform"
      });

      gsap.from(".about-image", {
        scrollTrigger: {
          trigger: ".about-image-wrapper",
          start: MOTION.triggerStart,
          once: true
        },
        scale: 1.05,
        duration: MOTION.duration.slow,
        ease: MOTION.ease.entrance,
        clearProps: "transform"
      });

      return attachHoverMotion(aboutRef.current, ".about-highlight", () => ({
        enter: { y: -3, duration: 0.25, ease: "power2.out" },
        leave: { y: 0, duration: 0.25, ease: "power2.out", clearProps: "transform" },
      }));
    });
  }, { scope: aboutRef });

  return (
    <section id="about" className="about" ref={aboutRef} aria-labelledby="about-heading">
      <div className="about-container">
        <div className="about-grid">
          {/* Left Content */}
          <div className="about-content">
            <div className="gs-label">
              <span className="section-label">ABOUT US</span>
            </div>

            <h2 id="about-heading" className="section-title gs-title">
              One dependable partner for your everyday business supplies.
            </h2>

            <div className="about-text-group">
              <p>
                YUVA B2B SUPPLIES simplifies business procurement across Chennai and Tamil Nadu with quality products in stationery, cleaning, packaging, safety, pantry, and corporate gifting—streamlining everyday supply needs through reliable service and competitive pricing.
              </p>
            </div>

            <div className="about-highlight gs-highlight">
              <div className="highlight-line"></div>
              <p className="highlight-text">
                More than a supplier.<br />
                <span className="highlight-blue">A dependable procurement partner.</span>
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="about-image-wrapper">
            <img
              src={aboutNetworkBg}
              srcSet={`${aboutNetwork540} 540w, ${aboutNetworkBg} 960w`}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 600px, 50vw"
              alt="YUVA B2B SUPPLIES distribution warehouse in Chennai stocked with PPE safety gear, cleaning chemicals, packaging cartons, and office stationery"
              className="about-image"
              width="960"
              height="960"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
