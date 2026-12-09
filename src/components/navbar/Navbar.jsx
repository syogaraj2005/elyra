import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, ShoppingCart, X, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { BRAND, NAV_LINKS } from '../../utils/constants';
import { formatPrice } from '../../utils/dresses';
import { ALL_PRODUCTS } from '../../utils/products';
import './Navbar.css';

const SECTION_ENTRIES = [
  { path: '/', id: 'home-section' },
  { path: '/products', id: 'products-section' },
  { path: '/trending', id: 'trending-section' },
];

const SCROLL_ON_CLICK_PATHS = new Set(['/', '/trending']);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('/');
  const searchInputRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { totalItems, openBag, addItem, buyNow } = useCart();

  const closeMenu = () => setMenuOpen(false);
  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  useEffect(() => {
    if (!menuOpen && !searchOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [searchOpen]);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname);
      return undefined;
    }

    let observer;
    const observeSections = () => {
      observer?.disconnect();
      const markerY = Math.round(window.innerHeight * 0.36);
      const markerHeight = Math.max(1, window.innerHeight - markerY - 1);
      observer = new IntersectionObserver((entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const activeEntry = visibleSections[visibleSections.length - 1];
        const activePath = SECTION_ENTRIES.find((entry) => entry.id === activeEntry?.target.id)?.path;
        if (activePath) {
          setActiveSection((current) => (current === activePath ? current : activePath));
        }
      }, {
        rootMargin: `-${markerY}px 0px -${markerHeight}px 0px`,
      });

      for (const entry of SECTION_ENTRIES) {
        const section = document.getElementById(entry.id);
        if (section) observer.observe(section);
      }
    };

    observeSections();
    window.addEventListener('resize', observeSections, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, [pathname]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return ALL_PRODUCTS.slice(0, 6);
    }
    return ALL_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.colorName.toLowerCase().includes(query) ||
        item.designNote.toLowerCase().includes(query)
    ).slice(0, 8);
  }, [searchQuery]);

  const handleNavClick = (event, path) => {
    closeMenu();
    closeSearch();
    const matched = SCROLL_ON_CLICK_PATHS.has(path)
      ? SECTION_ENTRIES.find((entry) => entry.path === path)
      : null;
    if (pathname === '/' && matched) {
      const targetEl = document.getElementById(matched.id);
      if (targetEl) {
        event.preventDefault();
        setActiveSection(path);
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleJumpToProducts = () => {
    closeSearch();
    if (pathname === '/') {
      document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/products');
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <Link
            to="/"
            className="navbar__brand"
            onClick={(e) => handleNavClick(e, '/')}
          >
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
              className="navbar__pill-btn navbar__search-btn"
              onClick={() => {
                closeMenu();
                setSearchOpen(true);
              }}
              aria-label="Search collections"
            >
              <Search size={17} strokeWidth={1.85} />
            </button>

            <button
              type="button"
              className="navbar__pill-btn navbar__cart-pill"
              onClick={() => {
                closeMenu();
                closeSearch();
                openBag('bag');
              }}
              aria-label={`Open shopping bag (${totalItems} items)`}
            >
              <ShoppingCart size={17} strokeWidth={1.85} />
              <span className="navbar__cart-count">({totalItems})</span>
            </button>

            <button
              type="button"
              className="navbar__pill-btn navbar__toggle"
              onClick={() => {
                closeSearch();
                setMenuOpen((prev) => !prev);
              }}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          className="nav-search-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search Elyra collections"
          onClick={closeSearch}
        >
          <div className="nav-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="nav-search-modal__bar">
              <Search size={18} className="nav-search-modal__icon" />
              <input
                ref={searchInputRef}
                type="search"
                className="nav-search-modal__input"
                placeholder="Search dresses, colors, or styles (e.g., emerald, lehenga, pearl)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className="nav-search-modal__close"
                onClick={closeSearch}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>

            <div className="nav-search-modal__meta">
              <span>
                {searchQuery.trim()
                  ? `${filteredProducts.length} matching silhouettes`
                  : 'Featured pieces from all 30 editions'}
              </span>
              <button
                type="button"
                className="nav-search-modal__browse"
                onClick={handleJumpToProducts}
              >
                Browse full collection
              </button>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="nav-search-modal__results">
                {filteredProducts.map((item) => (
                  <div key={item.id} className="nav-search-card">
                    <div className="nav-search-card__thumb">
                      <img src={item.image} alt={item.name} decoding="async" />
                    </div>
                    <div className="nav-search-card__info">
                      <span className="nav-search-card__cat">
                        {item.categoryLabel} · {item.colorName}
                      </span>
                      <h4 className="nav-search-card__title">{item.name}</h4>
                      <span className="nav-search-card__price">{formatPrice(item.price)}</span>
                    </div>
                    <div className="nav-search-card__actions">
                      <button
                        type="button"
                        className="nav-search-card__btn"
                        onClick={() => {
                          addItem(item, 'M');
                          openBag('bag');
                          closeSearch();
                        }}
                      >
                        <ShoppingBag size={13} />
                        Bag
                      </button>
                      <button
                        type="button"
                        className="nav-search-card__btn nav-search-card__btn--buy"
                        onClick={() => {
                          buyNow(item, 'M');
                          closeSearch();
                        }}
                      >
                        <Zap size={13} />
                        Buy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="nav-search-modal__empty">
                No pieces match &ldquo;{searchQuery}&rdquo;. Try Lehenga, Anarkali, Tulle, Banarasi, or Linen.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
