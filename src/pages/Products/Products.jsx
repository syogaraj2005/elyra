import { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ShoppingBag, Star, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatPrice } from '../../utils/dresses';
import { ALL_PRODUCTS } from '../../utils/products';
import './Products.css';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'Custom'];

export function Products({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'Products');
  const { addItem, buyNow } = useCart();
  const trackRef = useRef(null);

  const [selectedSizes, setSelectedSizes] = useState({});
  const [addedId, setAddedId] = useState(null);

  const getSize = (id) => selectedSizes[id] || 'M';

  const handleSizeChange = (id, size) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    const distance = Math.max(trackRef.current.clientWidth * 0.72, 320);
    trackRef.current.scrollBy({
      left: direction * distance,
      behavior: 'smooth',
    });
  };

  const handleAddToBag = (product) => {
    addItem(product, getSize(product.id));
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="products-section"
      className="products-page"
      aria-label="Elyra Products Horizontal Showcase"
    >
      <div className="container products-shell">
        <div className="products-header">
          <div className="products-header__top">
            <div>
              <span className="eyebrow">Elyra Collections</span>
              <h2 className="products-title">Curated Couture &amp; Designer Wardrobe</h2>
            </div>

            <div className="products-nav-arrows" aria-label="Scroll products horizontally">
              <button
                type="button"
                className="products-arrow-btn"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll products left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="products-arrow-btn"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll products right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="products-rail"
          role="region"
          aria-label="Horizontally scrollable product cards"
        >
          {ALL_PRODUCTS.map((product) => {
            const currentSize = getSize(product.id);
            const justAdded = addedId === product.id;

            return (
              <article key={product.id} className="product-card">
                <div className="product-card__media">
                  <span className="product-card__badge">{product.categoryLabel}</span>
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
                      {product.colorName}
                    </span>

                    <span className="product-card__rating" aria-label={`Rated ${product.rating}`}>
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      <span>{product.rating.toFixed(1)}</span>
                      <small>({product.reviews})</small>
                    </span>
                  </div>

                  <h3 className="product-card__title">{product.name}</h3>
                  <p className="product-card__note">{product.designNote}</p>

                  <div className="product-card__size-row">
                    <label htmlFor={`size-${product.id}`}>Size</label>
                    <select
                      id={`size-${product.id}`}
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
                        className={`prod-btn prod-btn--bag ${justAdded ? 'prod-btn--added' : ''}`}
                        onClick={() => handleAddToBag(product)}
                        aria-label={`Add ${product.name} to bag`}
                      >
                        {justAdded ? <Check size={14} /> : <ShoppingBag size={14} />}
                        <span>{justAdded ? 'Added' : 'Bag'}</span>
                      </button>

                      <button
                        type="button"
                        className="prod-btn prod-btn--buy"
                        onClick={() => buyNow(product, currentSize)}
                      >
                        <Zap size={14} aria-hidden="true" />
                        <span>Buy Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
