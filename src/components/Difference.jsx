import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ShieldCheck, BadgePercent, Truck, Headphones } from 'lucide-react';
import { MOTION, runResponsiveMotion, animateSectionReveal, attachHoverMotion } from '../utils/motion';
import './Difference.css';

gsap.registerPlugin(ScrollTrigger);

export function Difference() {
  const diffRef = useRef(null);

  const benefits = [
    {
      title: 'Quality Products',
      desc: 'Reliable supplies for everyday business needs.',
      icon: <ShieldCheck size={22} aria-hidden="true" />,
    },
    {
      title: 'Competitive Pricing',
      desc: 'Value-driven procurement solutions.',
      icon: <BadgePercent size={22} aria-hidden="true" />,
    },
    {
      title: 'On-Time Delivery',
      desc: 'Dependable supply and delivery.',
      icon: <Truck size={22} aria-hidden="true" />,
    },
    {
      title: 'Dedicated Support',
      desc: 'Personalized assistance for your business.',
      icon: <Headphones size={22} aria-hidden="true" />,
    },
  ];

  useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      animateSectionReveal('.diff-intro-elem', '.difference', {
        y: 16,
        duration: MOTION.duration.base,
        stagger: isDesktop ? 0.1 : 0.06,
      });

      animateSectionReveal('.benefit-card', '.benefits-grid', {
        y: 18,
        duration: 0.5,
        stagger: isDesktop ? 0.08 : 0.05,
      });

      return attachHoverMotion(diffRef.current, '.benefit-card', () => ({
        enter: { y: -3, duration: 0.22, ease: 'power2.out' },
        leave: { y: 0, duration: 0.22, ease: 'power2.out', clearProps: 'transform' },
        childSelector: '.benefit-icon',
        childEnter: { scale: 1.08, duration: 0.22, ease: 'power2.out' },
        childLeave: { scale: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform' },
      }));
    });
  }, { scope: diffRef });

  return (
    <section id="why-us" className="difference bg-white" ref={diffRef} aria-labelledby="why-us-heading">
      <div className="container">
        <div className="difference-content">
          <div className="diff-intro-elem">
            <span className="section-label">WHY CHOOSE US</span>
          </div>

          <div className="diff-intro-elem">
            <h2 id="why-us-heading" className="difference-title">
              Built for dependable B2B procurement.
            </h2>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-desc">{benefit.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
