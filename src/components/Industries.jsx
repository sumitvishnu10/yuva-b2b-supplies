import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Building2, GraduationCap, Factory, Car, Wrench, Truck, ShoppingCart, Stethoscope, HardHat, Hotel } from 'lucide-react';
import { MOTION, runResponsiveMotion, animateSectionReveal, attachHoverMotion } from '../utils/motion';
import './Industries.css';

gsap.registerPlugin(ScrollTrigger);

export function Industries() {
  const indRef = useRef(null);

  const industries = [
    { id: "01", name: "Offices & Corporate", icon: <Building2 size={24} aria-hidden="true" /> },
    { id: "02", name: "Education", icon: <GraduationCap size={24} aria-hidden="true" /> },
    { id: "03", name: "Manufacturing", icon: <Factory size={24} aria-hidden="true" /> },
    { id: "04", name: "Automobile & Auto", icon: <Car size={24} aria-hidden="true" /> },
    { id: "05", name: "Engineering", icon: <Wrench size={24} aria-hidden="true" /> },
    { id: "06", name: "Warehouses & Logistics", icon: <Truck size={24} aria-hidden="true" /> },
    { id: "07", name: "Food & FMCG", icon: <ShoppingCart size={24} aria-hidden="true" /> },
    { id: "08", name: "Healthcare", icon: <Stethoscope size={24} aria-hidden="true" /> },
    { id: "09", name: "Construction", icon: <HardHat size={24} aria-hidden="true" /> },
    { id: "10", name: "Hospitality", icon: <Hotel size={24} aria-hidden="true" /> }
  ];

  useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      animateSectionReveal(".gs-intro-elem", ".industries-intro", {
        y: 18,
        duration: MOTION.duration.base,
        stagger: isDesktop ? 0.12 : 0.08,
      });

      // Staggered vertical + subtle alternating left/right on desktop only
      gsap.from(".industry-item", {
        scrollTrigger: {
          trigger: ".industries-list",
          start: MOTION.triggerStart,
          once: true
        },
        opacity: 0,
        y: 18,
        x: isDesktop ? (index) => (index % 2 === 0 ? -14 : 14) : 0,
        duration: 0.5,
        stagger: isDesktop ? MOTION.stagger.tight : 0.035,
        ease: MOTION.ease.entrance,
        clearProps: "transform,opacity"
      });

      return attachHoverMotion(indRef.current, ".industry-item", () => ({
        enter: { y: -3, duration: 0.24, ease: "power2.out" },
        leave: { y: 0, duration: 0.24, ease: "power2.out", clearProps: "transform" },
        childSelector: ".industry-icon",
        childEnter: { scale: 1.07, x: 2, duration: 0.24, ease: "power2.out" },
        childLeave: { scale: 1, x: 0, duration: 0.24, ease: "power2.out", clearProps: "transform" },
      }));
    });
  }, { scope: indRef });

  return (
    <section id="industries" className="industries bg-light" ref={indRef} aria-labelledby="industries-heading">
      <div className="container">
        <div className="industries-split">
          <div className="industries-intro">
            <div className="gs-intro-elem">
              <span className="section-label">INDUSTRIES WE SERVE</span>
            </div>

            <div className="gs-intro-elem">
              <h2 id="industries-heading" className="section-title">Industries we serve.</h2>
              <p style={{ marginTop: '12px', color: 'var(--text-light)', fontSize: '18px', lineHeight: '1.55' }}>
                Supplying essential business consumables across Chennai and Tamil Nadu.
              </p>
            </div>

            <div className="industries-big-number-container gs-intro-elem">
              <span className="industries-big-number">10</span>
              <span className="industries-big-text">Key Sectors<br />Supported</span>
            </div>
          </div>

          <div className="industries-list">
            {industries.map((industry) => (
              <div key={industry.id} className="industry-item">
                <div className="industry-icon">{industry.icon}</div>
                <span className="industry-id">{industry.id}</span>
                <span className="industry-name">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
