import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import lehengaImg from '../../assets/images/lehenga-3d.png';
import { BRAND, NAV_LINKS } from '../../utils/constants';
import './Footer.css';

const BOTTOM_LEGAL = [
  { label: 'Terms & Conditions', path: '/policy/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/policy/privacy-policy' },
  { label: 'Shipping & Delivery', path: '/policy/shipping-delivery' },
  { label: 'Returns & Exchanges', path: '/policy/returns-exchanges' },
];

const SECTION_IDS = {
  '/': 'home-section',
  '/about': 'about-section',
  '/products': 'products-section',
  '/trending': 'trending-section',
  '/testimonials': 'testimonials-section',
  '/contact': 'contact-section',
};

function SocialCircles() {
  return (
    <div className="footer__socials" aria-label="Social media links">
      <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      </a>
      <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>
      <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="3" />
          <path d="M8 11v5" />
          <path d="M8 8v.01" />
          <path d="M12 16v-5" />
          <path d="M16 16v-3a2 2 0 1 0-4 0" />
        </svg>
      </a>
      <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 20l4-9" />
          <path d="M10.7 14c.4 1.1 1.4 1.7 2.5 1.7 2.3 0 3.8-2.1 3.8-4.7 0-2.6-2-4.5-4.9-4.5-3.2 0-5.1 2.2-5.1 4.6 0 1 .4 2 1.1 2.5" />
        </svg>
      </a>
    </div>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const navigate = useNavigate();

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

  const handleGoHome = () => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <footer className="footer">
      <div className="footer__watermark" aria-hidden="true">
        {BRAND.name}
      </div>

      <div className="container footer__inner">
        <div className="footer__grid">
          {/* Brand + Quick Links */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand-wrap" onClick={(e) => handleSectionLink(e, '/')}>
              <h3 className="footer__brand">{BRAND.name}</h3>
            </Link>
            <p className="footer__tagline">
              {BRAND.tagline} Tailored with hand-finished natural silks for timeless celebrations.
            </p>

            <p className="footer__quick-title">Quick links</p>
            <SocialCircles />
          </div>

          {/* Navigation Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Homepage</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="footer__link"
                    onClick={(e) => handleSectionLink(e, item.path)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <Phone size={15} aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
            </ul>
          </div>

          {/* Visual Feature Card */}
          <div className="footer__visual-col">
            <button
              type="button"
              className="footer__visual-card"
              onClick={handleGoHome}
              aria-label="Go to Home section"
            >
              <img
                src={lehengaImg}
                alt="Elyra signature Zari Lehenga silhouette"
                className="footer__visual-img"
              />
              <span className="footer__visual-scrim" aria-hidden="true" />
              <span className="footer__go-home-pill">
                <span className="footer__go-home-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </span>
                <span className="footer__go-home-label">Go to Home</span>
              </span>
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            Copyright &copy; {currentYear} {BRAND.name} - All Rights Reserved
          </p>

          <div className="footer__bottom-socials">
            <SocialCircles />
          </div>

          <nav className="footer__legal" aria-label="Legal policies">
            {BOTTOM_LEGAL.map((item) => (
              <Link key={item.path} to={item.path} className="footer__legal-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
