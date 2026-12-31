import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Paperclip,
  Sparkles,
  PackageOpen,
  HardHat,
  Coffee,
  Gift,
  Check,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { MOTION, runResponsiveMotion, animateSectionReveal, attachHoverMotion } from '../utils/motion';
import officeStationeryImg from '../assets/products/office-stationery.webp';
import cleaningJanitorialImg from '../assets/products/cleaning-janitorial.webp';
import packagingMaterialsImg from '../assets/products/packaging-materials.webp';
import safetyGearsImg from '../assets/products/safety-gears.webp';
import pantryMaterialsImg from '../assets/products/pantry-materials.webp';
import procurementGiftsImg from '../assets/products/procurement-gifts.webp';
import './Products.css';

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = '919840415504';

function buildCategoryWhatsAppUrl(categoryTitle) {
  const text = `Hello YUVA B2B SUPPLIES, I would like to request a quote for ${categoryTitle}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function Products() {
  const location = useLocation();
  const productsRef = useRef(null);

  const categories = [
    {
      id: '01',
      slug: 'office-stationery',
      title: 'Office Stationery',
      image: officeStationeryImg,
      imageAlt: 'Office stationery supplies including notebooks, pens, folders, sticky notes, and printer paper',
      accent: '#0F4C81',
      accentBg: 'rgba(15, 76, 129, 0.08)',
      icon: <Paperclip size={20} aria-hidden="true" />,
      items: [
        'Notebooks & Pads',
        'Pens & Writing Instruments',
        'Files & Folders',
        'Sticky Notes & Flags',
        'Paper Products',
        'And More',
      ],
    },
    {
      id: '02',
      slug: 'cleaning-janitorial',
      title: 'Cleaning & Janitorial Products',
      image: cleaningJanitorialImg,
      imageAlt: 'Commercial cleaning and janitorial supplies including floor cleaners, glass cleaners, disinfectants, and microfiber tools',
      accent: '#0D6E8A',
      accentBg: 'rgba(13, 110, 138, 0.09)',
      icon: <Sparkles size={20} aria-hidden="true" />,
      items: [
        'Floor Cleaners',
        'Glass Cleaners',
        'Toilet Cleaners',
        'Disinfectants',
        'Cleaning Accessories',
        'And More',
      ],
    },
    {
      id: '03',
      slug: 'packaging-materials',
      title: 'Packaging Materials',
      image: packagingMaterialsImg,
      imageAlt: 'Wholesale B2B packaging materials including corrugated boxes, cartons, packing tapes, bubble wrap, stretch film, and poly pouches',
      accent: '#2B5B84',
      accentBg: 'rgba(43, 91, 132, 0.09)',
      icon: <PackageOpen size={20} aria-hidden="true" />,
      items: [
        'Corrugated Boxes',
        'Carton Boxes',
        'Packing Tapes',
        'Bubble Wrap',
        'Stretch Film',
        'Poly Bags & Pouches',
        'And More',
      ],
    },
    {
      id: '04',
      slug: 'safety-gears',
      title: 'Safety Gears',
      image: safetyGearsImg,
      imageAlt: 'Industrial safety gears and PPE including helmets, safety shoes, gloves, goggles, masks, high visibility jackets, and ear protection',
      accent: '#B45309',
      accentBg: 'rgba(180, 83, 9, 0.09)',
      icon: <HardHat size={20} aria-hidden="true" />,
      items: [
        'Helmets',
        'Safety Shoes',
        'Gloves',
        'Goggles',
        'Masks & Respirators',
        'High Visibility Jackets',
        'Ear Protection',
        'And More',
      ],
    },
    {
      id: '05',
      slug: 'pantry-materials',
      title: 'Pantry Materials',
      image: pantryMaterialsImg,
      imageAlt: 'Corporate pantry materials including tea, coffee, sugar, salt, snacks, beverages, paper cups, plates, tissues, and food storage',
      accent: '#7C5840',
      accentBg: 'rgba(124, 88, 64, 0.09)',
      icon: <Coffee size={20} aria-hidden="true" />,
      items: [
        'Tea & Coffee',
        'Sugar & Salt',
        'Biscuits & Snacks',
        'Beverages',
        'Paper Cups & Plates',
        'Tissue & Napkins',
        'Food Storage',
        'And More',
      ],
    },
    {
      id: '06',
      slug: 'procurement-gifts',
      title: 'Procurement Supplies & Corporate Gifts',
      image: procurementGiftsImg,
      imageAlt: 'Business procurement supplies and corporate gifting sets with executive gift boxes, insulated tumbler, metal pen, and leather diary',
      accent: '#3B4D8F',
      accentBg: 'rgba(59, 77, 143, 0.09)',
      icon: <Gift size={20} aria-hidden="true" />,
      items: [
        'Procurement Supplies',
        'Corporate Gifts',
        'Promotional Items',
        'Custom Gifting Solutions',
        'Business Gifting',
        'And More',
      ],
    },
  ];

  useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      animateSectionReveal('.gs-header-item', '.products-header', {
        y: 18,
        duration: MOTION.duration.base,
        stagger: isDesktop ? MOTION.stagger.base : 0.06,
      });

      gsap.from('.product-card', {
        scrollTrigger: {
          trigger: '.products-grid',
          start: MOTION.triggerStart,
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: isDesktop ? 0.08 : 0.05,
        ease: MOTION.ease.entrance,
        clearProps: 'transform,opacity',
      });

      gsap.from('.product-card .card-icon', {
        scrollTrigger: {
          trigger: '.products-grid',
          start: MOTION.triggerStart,
          once: true,
        },
        scale: 0.86,
        opacity: 0,
        duration: 0.45,
        stagger: isDesktop ? 0.08 : 0.05,
        delay: 0.1,
        ease: MOTION.ease.smooth,
        clearProps: 'transform,opacity',
      });

      return attachHoverMotion(productsRef.current, '.product-card', () => ({
        enter: { y: -5, duration: 0.28, ease: 'power2.out' },
        leave: { y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform' },
        children: [
          {
            selector: '.product-image',
            enter: { scale: 1.04, duration: 0.35, ease: 'power2.out' },
            leave: { scale: 1, duration: 0.35, ease: 'power2.out', clearProps: 'transform' },
          },
          {
            selector: '.card-icon',
            enter: { scale: 1.08, y: -2, duration: 0.26, ease: 'power2.out' },
            leave: { scale: 1, y: 0, duration: 0.26, ease: 'power2.out', clearProps: 'transform' },
          },
        ],
      }));
    });
  }, { scope: productsRef, dependencies: [location.pathname] });

  return (
    <section id="products" className="products" ref={productsRef} aria-labelledby="products-heading">
      <div className="container">
        <div className="products-header">
          <div className="gs-header-item">
            <span className="section-label">WHAT WE SUPPLY</span>
          </div>
          <div className="gs-header-item">
            <h2 id="products-heading" className="section-title">
              Everything your business needs, from one partner.
            </h2>
          </div>
        </div>

        <div className="products-grid">
          {categories.map((cat) => (
            <article
              key={cat.id}
              className="product-card"
              style={{
                '--card-accent': cat.accent,
                '--card-accent-bg': cat.accentBg,
              }}
            >
              <div className="product-image-wrapper">
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="product-image"
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="card-content-wrapper">
                <div className="card-header">
                  <div className="card-icon">{cat.icon}</div>
                  <h3 className="card-title">{cat.title}</h3>
                </div>

                <ul className="product-items-list">
                  {cat.items.map((item) => (
                    <li key={item} className={item === 'And More' ? 'product-item-more' : ''}>
                      <Check size={14} className="product-item-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={buildCategoryWhatsAppUrl(cat.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-enquiry-btn"
                  aria-label={`Enquire via WhatsApp for ${cat.title}`}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                  <ArrowUpRight size={15} className="product-enquiry-arrow" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
