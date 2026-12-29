import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { User, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const contactRef = useRef(null);
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    productRequirement: '',
    quantity: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const isPreparingRef = useRef(false);

  useEffect(() => {
    if (location.state?.category) {
      setFormData(prev => ({
        ...prev,
        productRequirement: location.state.category,
        message: 'Please provide more information or a quote.'
      }));
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: null }));
    }
    if (whatsappOpened) setWhatsappOpened(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPreparingRef.current) return;

    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company Name is required';

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required';
    else {
      const digits = formData.phone.replace(/\D/g, '');
      if (!/^\+?[\d\s().-]+$/.test(formData.phone) || digits.length < 10 || digits.length > 15) {
        newErrors.phone = 'Enter a valid phone number (10–15 digits)';
      }
    }

    if (!formData.productRequirement.trim()) newErrors.productRequirement = 'Product / Requirement is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    isPreparingRef.current = true;
    setIsPreparing(true);

    const whatsappMessage = [
      'Hello YUVA B2B SUPPLIES,',
      '',
      'I would like to request a quotation for the following requirement.',
      '',
      'CUSTOMER DETAILS',
      '',
      `Full Name: ${formData.fullName.trim()}`,
      '',
      `Company Name: ${formData.companyName.trim()}`,
      '',
      `Email Address: ${formData.email.trim()}`,
      '',
      `Phone Number: ${formData.phone.trim()}`,
      '',
      'PRODUCT REQUIREMENT',
      '',
      `Product / Requirement: ${formData.productRequirement.trim()}`,
      '',
      `Quantity: ${formData.quantity.trim() || 'Not specified'}`,
      '',
      'Additional Message:',
      formData.message.trim() || 'Not provided',
      '',
      'Please share the product availability, pricing and quotation details.',
      '',
      'Thank you.'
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

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Header
      gsap.from(".contact-header > *", {
        scrollTrigger: {
          trigger: ".contact-header",
          start: "top 85%"
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      });

      // Grid content
      gsap.from(".contact-form-container", {
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%"
        },
        x: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
      });

      gsap.from(".contact-info-card", {
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%"
        },
        x: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
      });

      gsap.from(".contact-map-placeholder", {
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%"
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.1
      });
    });
  }, { scope: contactRef });

  return (
    <section id="contact" className="contact bg-light" ref={contactRef}>
      <div className="container">
        <div className="contact-header">
          <div>
            <span className="section-label">GET IN TOUCH</span>
          </div>
          <div>
            <h2 className="section-title">Let's make your procurement simpler.</h2>
          </div>
        </div>

        <div className="contact-grid">
          {/* Left: Form */}
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
                {whatsappOpened && (
                  <div className="contact-success-message" role="status" style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: '#e6f7eb', color: '#2d6a4f', borderRadius: '4px', textAlign: 'center', fontWeight: 'bold' }}>
                    Review your enquiry in WhatsApp and press Send.
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input type="text" id="fullName" placeholder="John Doe" value={formData.fullName} onChange={handleInputChange} className={errors.fullName ? 'input-error' : ''} />
                  {errors.fullName && <span className="error-text" style={{ color: '#d32f2f', fontSize: '0.875rem' }}>{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="companyName">Company Name *</label>
                  <input type="text" id="companyName" placeholder="Acme Corp" value={formData.companyName} onChange={handleInputChange} className={errors.companyName ? 'input-error' : ''} />
                  {errors.companyName && <span className="error-text" style={{ color: '#d32f2f', fontSize: '0.875rem' }}>{errors.companyName}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" placeholder="john@example.com" value={formData.email} onChange={handleInputChange} className={errors.email ? 'input-error' : ''} />
                    {errors.email && <span className="error-text" style={{ color: '#d32f2f', fontSize: '0.875rem' }}>{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input type="tel" id="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleInputChange} className={errors.phone ? 'input-error' : ''} />
                    {errors.phone && <span className="error-text" style={{ color: '#d32f2f', fontSize: '0.875rem' }}>{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="productRequirement">Product / Requirement *</label>
                    <input type="text" id="productRequirement" placeholder="e.g. Office Chairs, PPE Kits" value={formData.productRequirement} onChange={handleInputChange} className={errors.productRequirement ? 'input-error' : ''} />
                    {errors.productRequirement && <span className="error-text" style={{ color: '#d32f2f', fontSize: '0.875rem' }}>{errors.productRequirement}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity">Quantity / Approx. Requirement</label>
                    <input type="text" id="quantity" placeholder="e.g. 50 pieces" value={formData.quantity} onChange={handleInputChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea
                    id="message"
                    rows="4"
                    placeholder="Tell us about your supply needs in detail... (Optional)"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={errors.message ? 'input-error' : ''}
                  ></textarea>
                  {errors.message && <span className="error-text" style={{ color: '#d32f2f', fontSize: '0.875rem' }}>{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary w-full" disabled={isPreparing}>
                  <MessageCircle size={18} aria-hidden="true" style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                  {isPreparing ? 'Preparing WhatsApp Enquiry...' : 'Send Enquiry via WhatsApp'}
                </button>
            </form>
          </div>

          {/* Right: Info */}
          <div className="contact-info-container">
            <div className="contact-info-card">
              <div className="info-item">
                <div className="info-icon"><User size={20} /></div>
                <div>
                  <span className="info-label">PROPRIETOR</span>
                  <span className="info-value">Yuvaraj M D</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Phone size={20} /></div>
                <div>
                  <span className="info-label">PHONE</span>
                  <span className="info-value">94458 35504, 98404 15504</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Mail size={20} /></div>
                <div>
                  <span className="info-label">EMAIL</span>
                  <span className="info-value">admin@yuvab2bsupplies.com</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><MapPin size={20} /></div>
                <div>
                  <span className="info-label">ADDRESS</span>
                  <span className="info-value">Plot No. B2, 4th Street, Birla Avenue,<br />Kadhirvedu, Chennai - 600066</span>
                </div>
              </div>
            </div>

            {/* Optional Map visual placeholder */}
            <div className="contact-map-placeholder">
              <iframe
                src="https://maps.google.com/maps?q=13.145567,80.201851&t=&z=15&ie=UTF8&iwloc=&output=embed"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
