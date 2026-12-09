import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { BRAND, NAV_LINKS } from '../../utils/constants';
import brandMark from '../../assets/icons/brand-mark.svg';
import './Navbar.css';

const SECTION_ENTRIES = [
  { path: '/', id: 'home-section' },
  { path: '/about', id: 'about-section' },
  { path: '/products', id: 'products-section' },
  { path: '/trending', id: 'trending-section' },
  { path: '/testimonials', id: 'testimonials-section' },
  { path: '/contact', id: 'contact-section' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('/');
  const { pathname } = useLocation();
  const { totalItems, openBag } = useCart();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname);
      return undefined;
    }

    const updateActiveFromScroll = () => {
      const markerY = window.innerHeight * 0.36;
      let currentPath = '/';

      for (const entry of SECTION_ENTRIES) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= markerY) {
          currentPath = entry.path;
        }
      }

      setActiveSection(currentPath);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, [pathname]);

  const handleNavClick = (event, path) => {
    closeMenu();
    const matched = SECTION_ENTRIES.find((entry) => entry.path === path);
    if (pathname === '/' && matched) {
      const targetEl = document.getElementById(matched.id);
      if (targetEl) {
        event.preventDefault();
        setActiveSection(path);
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          onClick={(e) => handleNavClick(e, '/')}
        >
          <img src={brandMark} alt="" className="navbar__logo" width="32" height="32" />
          <span className="navbar__brand-text">{BRAND.name}</span>
        </Link>

        <nav
          id="primary-navigation"
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Primary Navigation"
        >
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={({ isActive }) => {
                    const isCurrent = pathname === '/' ? activeSection === item.path : isActive;
                    return `navbar__link ${isCurrent ? 'navbar__link--active' : ''}`;
                  }}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar__mobile-footer">
            <span>{BRAND.tagline}</span>
            <span>{BRAND.email}</span>
          </div>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn navbar__bag-btn"
            onClick={() => {
              closeMenu();
              openBag('bag');
            }}
            aria-label={`Open shopping bag (${totalItems} items)`}
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && <span className="navbar__bag-badge">{totalItems}</span>}
          </button>

          <button
            type="button"
            className="navbar__icon-btn navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
