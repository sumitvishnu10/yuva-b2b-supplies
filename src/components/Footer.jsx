import { Phone, Mail, MapPin } from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';
import logoWhite from '../assets/yuva-logo-white.webp';
import './Footer.css';

export function Footer() {
  const handleSectionClick = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" onClick={(e) => handleSectionClick(e, 'home')} className="footer-logo-link">
              <div className="footer-branding-top-row">
                <img src={logoWhite} alt="YUVA B2B SUPPLIES logo" className="footer-logo-img" width="91" height="60" loading="lazy" decoding="async" />
                <div className="footer-logo-text-wrapper">
                  <span className="footer-brand-name">YUVA</span>
                  <span className="footer-brand-sub">B2B SUPPLIES</span>
                </div>
              </div>
              <span className="footer-brand-tagline">Your Business, Our Supplies, Grow Together</span>
            </a>
          </div>

          <div className="footer-links">
            <h2 className="footer-heading">QUICK LINKS</h2>
            <ul>
              <li><a href="#about" onClick={(e) => handleSectionClick(e, 'about')}>About</a></li>
              <li><a href="#industries" onClick={(e) => handleSectionClick(e, 'industries')}>Industries</a></li>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Products</a></li>
              <li><a href="#why-us" onClick={(e) => handleSectionClick(e, 'why-us')}>Why Us</a></li>
              <li><a href="#contact" onClick={(e) => handleSectionClick(e, 'contact')}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h2 className="footer-heading">PRODUCTS</h2>
            <ul>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Office Stationery</a></li>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Cleaning & Janitorial Products</a></li>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Packaging Materials</a></li>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Safety Gears</a></li>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Pantry Materials</a></li>
              <li><a href="#products" onClick={(e) => handleSectionClick(e, 'products')}>Procurement Supplies & Corporate Gifts</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h2 className="footer-heading">CONTACT</h2>
            <ul>
              <li className="footer-contact-item">
                <Phone className="footer-contact-icon" size={20} aria-hidden="true" />
                <div className="contact-text-wrapper">
                  <a href="tel:+919445835504">+91 94458 35504</a>
                  <a href="tel:+919840415504">+91 98404 15504</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <Mail className="footer-contact-icon" size={20} aria-hidden="true" />
                <a href="mailto:admin@yuvab2bsupplies.com">admin@yuvab2bsupplies.com</a>
              </li>
              <li className="footer-contact-item">
                <MapPin className="footer-contact-icon" size={20} aria-hidden="true" />
                <address style={{ fontStyle: 'normal' }}>
                  Plot No. B2, 4th Street, Birla Avenue,<br />Kadhirvedu, Chennai - 600066
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 YUVA B2B SUPPLIES. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
