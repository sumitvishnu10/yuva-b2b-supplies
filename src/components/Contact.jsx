import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { User, Mail, Phone, MapPin, MessageCircle, Check } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { runResponsiveMotion, animateSectionReveal, attachHoverMotion } from '../utils/motion';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const PRODUCT_CATEGORIES = [
  'Office Stationery',
  'Cleaning & Janitorial Products',
  'Packaging Materials',
  'Safety Gears',
  'Pantry Materials',
  'Procurement Supplies & Corporate Gifts',
];

const HELP_CHOOSE_OPTION = 'Not sure yet – Please help me choose';

export function Contact() {
  const contactRef = useRef(null);
  const location = useLocation();
  const initialCategory = location.state?.category || '';
  const matchedInitialCategory = PRODUCT_CATEGORIES.find(
    (cat) => cat.toLowerCase() === initialCategory.toLowerCase()
  );

  const [selectedCategories, setSelectedCategories] = useState(() =>
    matchedInitialCategory ? [matchedInitialCategory] : []
  );

  const [formData, setFormData] = useState(() => ({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    expectedQuantity: '',
    productDetails: '',
    message: '',
  }));

  const [errors, setErrors] = useState({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const isPreparingRef = useRef(false);
  const categoryCardRefs = useRef({});

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: null }));
    }
    if (whatsappOpened) setWhatsappOpened(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPreparingRef.current) return;

    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company Name is required';

    if (!formData.email.trim()) newErrors.email = 'Email Address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required';
    else {
      const digits = formData.phone.replace(/\D/g, '');
      if (!/^\+?[\d\s().-]+$/.test(formData.phone) || digits.length < 10 || digits.length > 15) {
        newErrors.phone = 'Enter a valid phone number (10–15 digits)';
      }
    }

    if (selectedCategories.length === 0) {
      newErrors.categories = 'Please select at least one product category or choose "Not sure yet"';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    isPreparingRef.current = true;
    setIsPreparing(true);

    const whatsappMessage = [
      'NEW BUSINESS ENQUIRY – YUVA B2B SUPPLIES',
      '',
      'Customer Details:',
      `Name: ${formData.fullName.trim()}`,
      `Company: ${formData.companyName.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      '',
      'Product Categories Requested:',
      ...selectedCategories,
      '',
      'Product Details:',
      formData.productDetails.trim() || 'Not specified',
      '',
      'Expected Quantity / Order Frequency:',
      formData.expectedQuantity.trim() || 'Not specified',
      '',
      'Additional Message:',
      formData.message.trim() || 'Not provided',
    ].join('\n');

    const whatsappUrl = `https://wa.me/919840415504?text=${encodeURIComponent(whatsappMessage)}`;
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      window.location.assign(whatsappUrl);
    }

    setWhatsappOpened(true);
    window.setTimeout(() => {
      isPreparingRef.current = false;
      setIsPreparing(false);
    }, 1000);
  };

  // Entrance & hover animations (runs once on mount; never replays on category selection)
  const { contextSafe } = useGSAP(() => {
    runResponsiveMotion(({ isDesktop }) => {
      animateSectionReveal('.contact-header > *', '.contact-header', {
        y: 16,
        duration: 0.45,
        ease: 'power2.out',
        stagger: isDesktop ? 0.08 : 0.05,
      });

      animateSectionReveal(['.contact-form-container', '.contact-info-card', '.contact-map-placeholder'], '.contact-grid', {
        y: 18,
        duration: 0.45,
        ease: 'power2.out',
        stagger: isDesktop ? 0.08 : 0.05,
      });

      animateSectionReveal('.contact-form .form-row, .contact-form > .form-group, .contact-form .whatsapp-cta-btn', '.contact-form', {
        y: 12,
        duration: 0.4,
        ease: 'power2.out',
        stagger: isDesktop ? 0.05 : 0.03,
        delay: 0.08,
      });

      animateSectionReveal('.contact-info-card .info-item', '.contact-info-card', {
        y: 10,
        duration: 0.4,
        ease: 'power2.out',
        stagger: isDesktop ? 0.06 : 0.03,
        delay: 0.1,
      });

      const cleanCategoryHover = attachHoverMotion(contactRef.current, '.category-option', () => ({
        enter: { y: -2, duration: 0.2, ease: 'power2.out' },
        leave: { y: 0, duration: 0.2, ease: 'power2.out', clearProps: 'transform' },
      }));

      const cleanBtnHover = attachHoverMotion(contactRef.current, '.whatsapp-cta-btn', () => ({
        enter: { y: -2, scale: 1.01, duration: 0.2, ease: 'power2.out' },
        leave: { y: 0, scale: 1, duration: 0.2, ease: 'power2.out', clearProps: 'transform' },
        childSelector: '.whatsapp-cta-icon',
        childEnter: { x: 2, scale: 1.08, duration: 0.2, ease: 'power2.out' },
        childLeave: { x: 0, scale: 1, duration: 0.2, ease: 'power2.out', clearProps: 'transform' },
      }));

      const cleanIconHover = attachHoverMotion(contactRef.current, '.info-item', () => ({
        enter: { x: 2, duration: 0.2, ease: 'power2.out' },
        leave: { x: 0, duration: 0.2, ease: 'power2.out', clearProps: 'transform' },
        childSelector: '.info-icon',
        childEnter: { scale: 1.08, duration: 0.2, ease: 'power2.out' },
        childLeave: { scale: 1, duration: 0.2, ease: 'power2.out', clearProps: 'transform' },
      }));

      return () => {
        cleanCategoryHover();
        cleanBtnHover();
        cleanIconHover();
      };
    });
  }, { scope: contactRef });

  // Animate validation messages smoothly when they appear
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (Object.values(errors).some(Boolean)) {
      gsap.from('.error-text', {
        y: 5,
        opacity: 0,
        duration: 0.22,
        stagger: 0.03,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }
  }, { scope: contactRef, dependencies: [errors] });

  // Subtle reveal for WhatsApp review notice
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (whatsappOpened) {
      gsap.from('.contact-success-message', {
        y: 6,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }
  }, { scope: contactRef, dependencies: [whatsappOpened] });

  const animateCategorySelect = contextSafe((cardEl, checkEl, isChecking) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (cardEl && isChecking) {
      gsap.fromTo(
        cardEl,
        { scale: 1 },
        {
          scale: 1.02,
          duration: 0.14,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform',
        }
      );
    }

    if (checkEl) {
      if (isChecking) {
        gsap.fromTo(
          checkEl,
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.22,
            ease: 'power2.out',
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          }
        );
      } else {
        gsap.to(checkEl, {
          scale: 0.5,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        });
      }
    }
  });

  const handleCategoryToggle = (category) => {
    const isCurrentlySelected = selectedCategories.includes(category);
    const willBeSelected = !isCurrentlySelected;

    setSelectedCategories((prev) => {
      if (category === HELP_CHOOSE_OPTION) {
        return prev.includes(HELP_CHOOSE_OPTION) ? [] : [HELP_CHOOSE_OPTION];
      }

      const withoutHelper = prev.filter((item) => item !== HELP_CHOOSE_OPTION);
      if (withoutHelper.includes(category)) {
        return withoutHelper.filter((item) => item !== category);
      }
      return [...withoutHelper, category];
    });

    const cardEl = categoryCardRefs.current[category];
    const checkEl = cardEl?.querySelector('.category-check-svg');
    animateCategorySelect(cardEl, checkEl, willBeSelected);

    if (category !== HELP_CHOOSE_OPTION && willBeSelected && selectedCategories.includes(HELP_CHOOSE_OPTION)) {
      const helperEl = categoryCardRefs.current[HELP_CHOOSE_OPTION]?.querySelector('.category-check-svg');
      animateCategorySelect(null, helperEl, false);
    } else if (category === HELP_CHOOSE_OPTION && willBeSelected) {
      PRODUCT_CATEGORIES.forEach((item) => {
        if (selectedCategories.includes(item)) {
          const itemCheckEl = categoryCardRefs.current[item]?.querySelector('.category-check-svg');
          animateCategorySelect(null, itemCheckEl, false);
        }
      });
    }

    if (errors.categories) {
      setErrors((prev) => ({ ...prev, categories: null }));
    }
    if (whatsappOpened) setWhatsappOpened(false);
  };

  const handleSubmitPress = contextSafe((btnEl, pressed) => {
    if (isPreparing || !btnEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.to(btnEl, {
      scale: pressed ? 0.985 : 1,
      y: pressed ? 0 : -2,
      duration: 0.14,
      ease: 'power2.out',
      overwrite: 'auto',
      clearProps: pressed ? '' : 'transform',
    });
  });

  return (
    <section id="contact" className="contact bg-light" ref={contactRef} aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-header">
          <div>
            <span className="section-label">GET IN TOUCH</span>
          </div>
          <div>
            <h2 id="contact-heading" className="section-title">Let's make your procurement simpler.</h2>
          </div>
        </div>

        <div className="contact-grid">
          {/* Left: Form */}
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {whatsappOpened && (
                <div className="contact-success-message" role="status">
                  Review your enquiry in WhatsApp and press Send.
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(errors.fullName)}
                    className={errors.fullName ? 'input-error' : ''}
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="companyName">Company Name *</label>
                  <input
                    type="text"
                    id="companyName"
                    placeholder="Company name"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(errors.companyName)}
                    className={errors.companyName ? 'input-error' : ''}
                  />
                  {errors.companyName && <span className="error-text">{errors.companyName}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(errors.email)}
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(errors.phone)}
                    className={errors.phone ? 'input-error' : ''}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
              </div>

              <fieldset className="form-group category-fieldset" aria-invalid={Boolean(errors.categories)}>
                <legend className="category-legend">Select Categories *</legend>
                <p className="category-instruction">Select one or more categories.</p>

                <div className="category-grid">
                  {PRODUCT_CATEGORIES.map((category) => {
                    const isSelected = selectedCategories.includes(category);
                    return (
                      <label
                        key={category}
                        ref={(el) => {
                          categoryCardRefs.current[category] = el;
                        }}
                        className={`category-option ${isSelected ? 'selected' : ''} ${errors.categories ? 'category-option-error' : ''}`}
                      >
                        <input
                          type="checkbox"
                          className="category-checkbox-input"
                          checked={isSelected}
                          onChange={() => handleCategoryToggle(category)}
                        />
                        <span className="category-checkbox-box" aria-hidden="true">
                          <Check size={13} strokeWidth={3} className="category-check-svg" />
                        </span>
                        <span className="category-option-label">{category}</span>
                      </label>
                    );
                  })}

                  <label
                    ref={(el) => {
                      categoryCardRefs.current[HELP_CHOOSE_OPTION] = el;
                    }}
                    className={`category-option category-option-helper ${selectedCategories.includes(HELP_CHOOSE_OPTION) ? 'selected' : ''} ${errors.categories ? 'category-option-error' : ''}`}
                  >
                    <input
                      type="checkbox"
                      className="category-checkbox-input"
                      checked={selectedCategories.includes(HELP_CHOOSE_OPTION)}
                      onChange={() => handleCategoryToggle(HELP_CHOOSE_OPTION)}
                    />
                    <span className="category-checkbox-box" aria-hidden="true">
                      <Check size={13} strokeWidth={3} className="category-check-svg" />
                    </span>
                    <span className="category-option-label">{HELP_CHOOSE_OPTION}</span>
                  </label>
                </div>

                {errors.categories && <span className="error-text">{errors.categories}</span>}
              </fieldset>

              <div className="form-group">
                <label htmlFor="productDetails">Your Requirements</label>
                <textarea
                  id="productDetails"
                  rows="3"
                  placeholder="List products, specs, or quantities needed..."
                  value={formData.productDetails}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expectedQuantity">Quantity (Optional)</label>
                  <input
                    type="text"
                    id="expectedQuantity"
                    placeholder="e.g. 50 cartons, monthly bulk"
                    value={formData.expectedQuantity}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message (Optional)</label>
                  <input
                    type="text"
                    id="message"
                    placeholder="Additional notes..."
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full whatsapp-cta-btn"
                disabled={isPreparing}
                onPointerDown={(e) => handleSubmitPress(e.currentTarget, true)}
                onPointerUp={(e) => handleSubmitPress(e.currentTarget, false)}
              >
                <MessageCircle size={18} aria-hidden="true" className="whatsapp-cta-icon" />
                <span>{isPreparing ? 'Preparing WhatsApp...' : 'Send via WhatsApp'}</span>
              </button>
              <p className="whatsapp-helper-note">
                Opens WhatsApp with your prefilled enquiry — press Send to submit.
              </p>
            </form>
          </div>

          {/* Right: Info */}
          <div className="contact-info-container">
            <div className="contact-info-card">
              <div className="info-item">
                <div className="info-icon" aria-hidden="true"><User size={20} /></div>
                <div>
                  <span className="info-label">PROPRIETOR</span>
                  <span className="info-value">Yuvaraj M D</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon" aria-hidden="true"><Phone size={20} /></div>
                <div>
                  <span className="info-label">PHONE</span>
                  <span className="info-value">
                    <a href="tel:+919445835504">+91 94458 35504</a>, <a href="tel:+919840415504">+91 98404 15504</a>
                  </span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon" aria-hidden="true"><Mail size={20} /></div>
                <div>
                  <span className="info-label">EMAIL</span>
                  <span className="info-value">
                    <a href="mailto:admin@yuvab2bsupplies.com">admin@yuvab2bsupplies.com</a>
                  </span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon" aria-hidden="true"><MapPin size={20} /></div>
                <div>
                  <span className="info-label">ADDRESS</span>
                  <address className="info-value" style={{ fontStyle: 'normal' }}>
                    Plot No. B2, 4th Street, Birla Avenue,<br />Kadhirvedu, Chennai, Tamil Nadu - 600066
                  </address>
                </div>
              </div>
            </div>

            {/* Map Location */}
            <div className="contact-map-placeholder">
              <iframe
                src="https://maps.google.com/maps?q=13.145567,80.201851&t=&z=15&ie=UTF8&iwloc=&output=embed"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="YUVA B2B SUPPLIES location in Kadhirvedu, Chennai"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
