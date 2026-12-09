import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import brandMark from '../../assets/icons/brand-mark.svg';
import { BRAND, NAV_LINKS } from '../../utils/constants';
import { isValidEmail } from '../../utils/helpers';
import './Footer.css';

const POLICY_LINKS = [
  { label: 'Privacy Policy', path: '/policy/privacy-policy' },
  { label: 'Terms & Conditions', path: '/policy/terms-and-conditions' },
  { label: 'Shipping & Delivery', path: '/policy/shipping-delivery' },
  { label: 'Returns & Exchanges', path: '/policy/returns-exchanges' },
  { label: 'Size & Care Guide', path: '/policy/size-care-guide' },
];

const BOTTOM_LEGAL = [
  { label: 'Privacy Policy', path: '/policy/privacy-policy' },
  { label: 'Terms & Conditions', path: '/policy/terms-and-conditions' },
  { label: 'Cookie Policy', path: '/policy/cookie-policy' },
  { label: 'Shipping & Returns', path: '/policy/returns-exchanges' },
];

const SECTION_IDS = {
  '/': 'home-section',
  '/about': 'about-section',
  '/products': 'products-section',
  '/trending': 'trending-section',
  '/testimonials': 'testimonials-section',
  '/contact': 'contact-section',
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSectionLink = (event, path) => {
    const id = SECTION_IDS[path];
    if (pathname === '/' && id) {
      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!isValidEmail(email)) return;
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand, Newsletter & Socials */}
        <div className="footer__brand-col">
          <Link to="/" className="footer__brand-wrap" onClick={(e) => handleSectionLink(e, '/')}>
            <img src={brandMark} alt="" width="30" height="30" />
            <h3 className="footer__brand">{BRAND.name}</h3>
          </Link>
          <p className="footer__tagline">{BRAND.tagline}</p>

          <form className="footer__newsletter" onSubmit={handleSubscribe}>
            <label htmlFor="footer-newsletter" className="sr-only">
              Subscribe to newsletter
            </label>
            <input
              id="footer-newsletter"
              type="email"
              placeholder="Join lookbook updates (email)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" aria-label="Subscribe to newsletter">
              {subscribed ? <Check size={15} /> : <Send size={15} />}
            </button>
          </form>
          {subscribed && <span className="footer__sub-msg">Subscribed to Elyra lookbooks.</span>}

          <div className="footer__socials" aria-label="Social media links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 20l4-9" />
                <path d="M10.7 14c.4 1.1 1.4 1.7 2.5 1.7 2.3 0 3.8-2.1 3.8-4.7 0-2.6-2-4.5-4.9-4.5-3.2 0-5.1 2.2-5.1 4.6 0 1 .4 2 1.1 2.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer__col">
          <h4 className="footer__heading">Explore</h4>
          <ul className="footer__links">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="footer__link"
                  onClick={(e) => handleSectionLink(e, item.path)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Policies & Customer Care */}
        <div className="footer__col">
          <h4 className="footer__heading">Policies &amp; Care</h4>
          <ul className="footer__links">
            {POLICY_LINKS.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="footer__link">
                  <span>{item.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer__col">
          <h4 className="footer__heading">Elyra Studio</h4>
          <ul className="footer__contact-list">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{BRAND.address}</span>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </li>
            <li>
              <Phone size={15} aria-hidden="true" />
              <span>{BRAND.phone}</span>
            </li>
            <li>
              <Clock size={15} aria-hidden="true" />
              <span>{BRAND.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {currentYear} {BRAND.name}. All rights reserved.</p>
        <nav className="footer__legal" aria-label="Legal policies">
          {BOTTOM_LEGAL.map((item) => (
            <Link key={item.path} to={item.path} className="footer__legal-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
