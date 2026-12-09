import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Play, ShoppingBag, Star, Zap } from 'lucide-react';
import aboutStudioChair from '../../assets/images/about-studio-chair.jpg';
import { useCart } from '../../context/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatPrice } from '../../utils/dresses';
import { COLLECTION_CATEGORIES, PRODUCT_LINES } from '../../utils/products';
import './Products.css';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'Custom'];

const PROCESS_STEPS = [
  {
    num: '1',
    title: 'DESIGN & CONCEPT',
    note: 'Every collection begins with sculptural draping and seasonal restraint.',
  },
  {
    num: '2',
    title: 'MATERIAL SELECTION',
    note: 'We carefully source organic silk, yarn-dyed linen, and handloom zari.',
  },
  {
    num: '3',
    title: 'ETHICAL PRODUCTION',
    note: 'Crafted in our SoHo atelier by master tailors for lifetime durability.',
  },
];

const LINE_META = [
  { key: 'lehenga', title: 'Zari Lehenga Collection', tag: 'Couture Festive' },
  { key: 'anarkali', title: 'Velvet-Lattice Anarkali Collection', tag: 'Evening Silk' },
  { key: 'peplum', title: 'Paisley Peplum Collection', tag: 'Modern Cocktail' },
  { key: 'gown', title: 'Tiered Tulle Gown Collection', tag: 'Red-Carpet Volume' },
  { key: 'suit', title: 'Banarasi Silk Suit Collection', tag: 'Timeless Heritage' },
  { key: 'maxi', title: 'Slub Linen Wrap Maxi Collection', tag: 'Resort Tailoring' },
];

const HOME_FILTER_TABS = [
  { id: 'all', label: 'ALL' },
  { id: 'lehenga', label: 'ZARI LEHENGA' },
  { id: 'anarkali', label: 'VELVET ANARKALI' },
  { id: 'peplum', label: 'PAISLEY PEPLUM' },
  { id: 'gown', label: 'TULLE GOWN' },
  { id: 'suit', label: 'BANARASI SUIT' },
  { id: 'maxi', label: 'LINEN MAXI' },
];

export function Products({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'Shop');
  const { addItem, buyNow } = useCart();

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSizes, setSelectedSizes] = useState({});
  const [variantOverrides, setVariantOverrides] = useState({});
  const [addedId, setAddedId] = useState(null);

  const getSize = (id) => selectedSizes[id] || 'M';

  const handleSizeChange = (id, size) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  const handleAddToBag = (product) => {
    addItem(product, getSize(product.id));
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  /* --------------------------------------------------------------------------
     HOME PAGE EMBEDDED VIEW (Deep Botanical Forest Look per Reference)
     -------------------------------------------------------------------------- */
  if (embedded) {
    const categoryGridItems =
      activeCategory === 'all'
        ? LINE_META.map((meta) => {
            const line = PRODUCT_LINES[meta.key];
            const overrideIdx = variantOverrides[meta.key] ?? 0;
            return { ...line[overrideIdx], lineKey: meta.key, variants: line.slice(0, 3) };
          })
        : PRODUCT_LINES[activeCategory].map((item, idx) => ({
            ...item,
            lineKey: activeCategory,
            variants: PRODUCT_LINES[activeCategory].slice(0, 3),
            badgeText: idx === 0 ? 'BEST SELLER' : 'LIMITED DROP',
          }));

    const featuredItems = [
      PRODUCT_LINES.anarkali[0],
      PRODUCT_LINES.suit[0],
      PRODUCT_LINES.gown[1],
    ];

    return (
      <section
        id="products-section"
        className="forest-showcase"
        aria-label="Elyra Collections Curated Couture & Designer Wardrobe"
      >
        <div className="container forest-shell">
          {/* Upper Process Feature Block */}
          <div className="forest-process-head">
            <span className="forest-pill">ELYRA COLLECTIONS</span>
            <h2 className="forest-main-title">CURATED COUTURE &amp; DESIGNER WARDROBE</h2>
          </div>

          <div className="forest-process-grid">
            <Link to="/about" className="forest-video-card" aria-label="Discover Elyra craft story">
              <img
                src={aboutStudioChair}
                alt="Elyra tailored sand linen craftsmanship inside sunlit studio"
                className="forest-video-img"
              />
              <span className="forest-play-badge" aria-hidden="true">
                <Play size={18} fill="currentColor" />
              </span>
            </Link>

            <div className="forest-process-body">
              <p className="forest-process-lead">
                Take a peek behind the curtain and discover how we craft every Elyra silhouette with
                architectural precision, sustainable textiles, and quiet permanence.
              </p>

              <ol className="forest-steps">
                {PROCESS_STEPS.map((step) => (
                  <li key={step.num} className="forest-step">
                    <span className="forest-step__num">{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.note}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <Link to="/about" className="forest-values-btn">
                <span>Discover Our Values</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Explore Our Category Grid */}
          <div className="forest-category-block">
            <div className="forest-category-header">
              <h3 className="forest-section-title">EXPLORE OUR CATEGORY</h3>
              <Link to="/products" className="forest-shop-link">
                <span>Open Full Shop</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="forest-tabs" role="tablist" aria-label="Filter collections">
              {HOME_FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  className={`forest-tab ${activeCategory === tab.id ? 'forest-tab--active' : ''}`}
                  onClick={() => setActiveCategory(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="forest-grid">
              {categoryGridItems.map((product) => {
                const justAdded = addedId === product.id;
                return (
                  <article key={product.id} className="forest-card">
                    <div className="forest-card__media">
                      <span className="forest-card__badge">
                        {product.badgeText || product.categoryLabel}
                      </span>
                      <img
                        src={product.image}
                        alt={`${product.name} in ${product.colorName}`}
                        className="forest-card__img"
                        loading="lazy"
                      />
                      <div className="forest-card__quick">
                        <button
                          type="button"
                          className="forest-quick-btn"
                          onClick={() => handleAddToBag(product)}
                        >
                          {justAdded ? <Check size={13} /> : <ShoppingBag size={13} />}
                          <span>{justAdded ? 'Added' : 'Bag'}</span>
                        </button>
                        <button
                          type="button"
                          className="forest-quick-btn forest-quick-btn--buy"
                          onClick={() => buyNow(product, 'M')}
                        >
                          <Zap size={13} aria-hidden="true" />
                          <span>Buy</span>
                        </button>
                      </div>
                    </div>

                    <div className="forest-card__meta">
                      <div className="forest-card__info">
                        <h4>{product.name}</h4>
                        <span className="forest-card__price">{formatPrice(product.price)}</span>
                      </div>

                      <div className="forest-card__swatches" aria-label="Color options">
                        {product.variants.map((variant, vIdx) => (
                          <button
                            key={variant.id}
                            type="button"
                            className={`forest-swatch ${
                              variant.id === product.id ? 'forest-swatch--active' : ''
                            }`}
                            style={{ backgroundColor: variant.swatch }}
                            title={variant.colorName}
                            aria-label={`Preview ${variant.colorName}`}
                            onClick={() => {
                              if (activeCategory === 'all') {
                                setVariantOverrides((prev) => ({
                                  ...prev,
                                  [product.lineKey]: vIdx,
                                }));
                              }
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Featured Row */}
          <div className="forest-featured-block">
            <div className="forest-category-header">
              <h3 className="forest-section-title">OUR FEATURED PRODUCTS</h3>
              <Link to="/products" className="forest-shop-link">
                <span>View All 30 Line-by-Line</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="forest-featured-grid">
              {featuredItems.map((item) => (
                <article key={item.id} className="forest-card">
                  <div className="forest-card__media">
                    <span className="forest-card__badge">{item.categoryLabel}</span>
                    <img
                      src={item.image}
                      alt={`${item.name} in ${item.colorName}`}
                      className="forest-card__img"
                      loading="lazy"
                    />
                    <div className="forest-card__quick">
                      <button
                        type="button"
                        className="forest-quick-btn"
                        onClick={() => handleAddToBag(item)}
                      >
                        <ShoppingBag size={13} aria-hidden="true" />
                        <span>{addedId === item.id ? 'Added' : 'Bag'}</span>
                      </button>
                      <button
                        type="button"
                        className="forest-quick-btn forest-quick-btn--buy"
                        onClick={() => buyNow(item, 'M')}
                      >
                        <Zap size={13} aria-hidden="true" />
                        <span>Buy</span>
                      </button>
                    </div>
                  </div>

                  <div className="forest-card__meta">
                    <div className="forest-card__info">
                      <h4>{item.name}</h4>
                      <span className="forest-card__price">{formatPrice(item.price)}</span>
                    </div>
                    <div className="forest-card__swatches">
                      {PRODUCT_LINES[item.category].slice(0, 3).map((v) => (
                        <span
                          key={v.id}
                          className="forest-swatch"
                          style={{ backgroundColor: v.swatch }}
                        />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------------------
     DEDICATED SHOP PAGE (/products) — Organized Line-by-Line Across 6 Lines
     -------------------------------------------------------------------------- */
  const visibleLines =
    activeCategory === 'all'
      ? LINE_META
      : LINE_META.filter((line) => line.key === activeCategory);

  return (
    <section
      id="products-section"
      className="shop-page"
      aria-label="Elyra Shop Catalog Line by Line"
    >
      <div className="container shop-shell">
        <header className="shop-header">
          <div>
            <span className="eyebrow">Elyra Shop &bull; All 30 Couture Editions</span>
            <h1 className="shop-title">Curated Collections Line by Line</h1>
            <p className="shop-subtitle">
              Every silhouette neatly lined across five hand-dyed colorways with direct Bag and
              instant checkout.
            </p>
          </div>

          <div className="shop-filter-bar" role="tablist" aria-label="Filter collection lines">
            {COLLECTION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`shop-filter-pill ${
                  activeCategory === cat.id ? 'shop-filter-pill--active' : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </header>

        <div className="shop-lines">
          {visibleLines.map((line, lineIdx) => {
            const items = PRODUCT_LINES[line.key];
            return (
              <div key={line.key} className="shop-line-group">
                <div className="shop-line-head">
                  <div className="shop-line-label">
                    <span className="shop-line-index">0{lineIdx + 1}</span>
                    <h2>{line.title}</h2>
                  </div>
                  <span className="shop-line-tag">{line.tag} &middot; 5 Editions</span>
                </div>

                <div className="shop-line-row">
                  {items.map((product) => {
                    const currentSize = getSize(product.id);
                    const justAdded = addedId === product.id;

                    return (
                      <article key={product.id} className="product-card">
                        <div className="product-card__media">
                          <span className="product-card__badge">{product.colorName}</span>
                          <img
                            src={product.image}
                            alt={`${product.name} in ${product.colorName}`}
                            className="product-card__img"
                            loading="lazy"
                          />
                        </div>

                        <div className="product-card__body">
                          <div className="product-card__color-row">
                            <span className="product-card__color">
                              <span
                                className="color-dot"
                                style={{ backgroundColor: product.swatch }}
                                aria-hidden="true"
                              />
                              {product.categoryLabel}
                            </span>

                            <span className="product-card__rating" aria-label={`Rated ${product.rating}`}>
                              <Star size={12} fill="currentColor" aria-hidden="true" />
                              <span>{product.rating.toFixed(1)}</span>
                              <small>({product.reviews})</small>
                            </span>
                          </div>

                          <h3 className="product-card__title">{product.name}</h3>
                          <p className="product-card__note">{product.designNote}</p>

                          <div className="product-card__size-row">
                            <label htmlFor={`shop-size-${product.id}`}>Size</label>
                            <select
                              id={`shop-size-${product.id}`}
                              value={currentSize}
                              onChange={(e) => handleSizeChange(product.id, e.target.value)}
                            >
                              {SIZES.map((sz) => (
                                <option key={sz} value={sz}>
                                  {sz}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="product-card__footer">
                            <span className="product-card__price">{formatPrice(product.price)}</span>

                            <div className="product-card__actions">
                              <button
                                type="button"
                                className={`prod-btn prod-btn--bag ${
                                  justAdded ? 'prod-btn--added' : ''
                                }`}
                                onClick={() => handleAddToBag(product)}
                                aria-label={`Add ${product.name} to bag`}
                              >
                                {justAdded ? <Check size={13} /> : <ShoppingBag size={13} />}
                                <span>{justAdded ? 'Added' : 'Bag'}</span>
                              </button>

                              <button
                                type="button"
                                className="prod-btn prod-btn--buy"
                                onClick={() => buyNow(product, currentSize)}
                              >
                                <Zap size={13} aria-hidden="true" />
                                <span>Buy</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
