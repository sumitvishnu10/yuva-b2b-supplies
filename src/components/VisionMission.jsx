import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Quote } from 'lucide-react';
import { MOTION, runResponsiveMotion, animateSectionReveal, attachHoverMotion } from '../utils/motion';
import './VisionMission.css';

gsap.registerPlugin(ScrollTrigger);

export function VisionMission() {
  const vmRef = useRef(null);

  useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      animateSectionReveal(".vm-card", ".vision-mission", {
        y: 22,
        duration: MOTION.duration.base,
        stagger: isDesktop ? MOTION.stagger.relaxed : 0.08,
      });

      if (isDesktop) {
        gsap.to(".vm-background-drift", {
          scrollTrigger: {
            trigger: ".vision-mission",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          },
          y: 24,
          ease: "none"
        });
      }

      return attachHoverMotion(vmRef.current, ".vm-card", () => ({
        enter: { y: -3, duration: 0.26, ease: "power2.out" },
        leave: { y: 0, duration: 0.26, ease: "power2.out", clearProps: "transform" },
      }));
    });
  }, { scope: vmRef });

  return (
    <section id="vision-mission" className="vision-mission" ref={vmRef}>
      <div className="vm-background-curves">
        <div className="vm-background-drift"></div>
      </div>

      <div className="container relative z-10">
        <div className="vm-grid">
          <article className="vm-card vm-card-vision">
            <Quote size={48} className="vm-quote-icon" aria-hidden="true" />
            <h2 className="vm-label">VISION</h2>
            <p className="vm-text">
              "To be the trusted B2B supply partner across South India, delivering reliable products and seamless procurement for growing businesses."
            </p>
          </article>

          <article className="vm-card vm-card-mission">
            <Quote size={48} className="vm-quote-icon" aria-hidden="true" />
            <h2 className="vm-label">MISSION</h2>
            <p className="vm-text">
              "To simplify business procurement through quality supplies, competitive pricing, and responsive service."
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
