import { useState } from 'react';
import { Check, Flame, ShoppingBag, Star, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatPrice } from '../../utils/dresses';
import { ALL_PRODUCTS } from '../../utils/products';
import './TrendingProducts.css';

const TRENDING_CONFIG = [
  { id: 'leh-1', rank: '#1 Trending', ordersText: '140+ Orders This Month' },
  { id: 'gwn-1', rank: '#2 Runway Pick', ordersText: '110+ Orders This Month' },
  { id: 'ana-2', rank: '#3 Bestseller', ordersText: '95+ Orders This Month' },
];

const TRENDING_ITEMS = TRENDING_CONFIG.map((cfg) => {
  const found = ALL_PRODUCTS.find((p) => p.id === cfg.id);
  return found ? { ...found, ...cfg } : null;
}).filter(Boolean);

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'Custom'];

export function TrendingProducts({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'Trending Products');
  const { addItem, buyNow } = useCart();

  const [selectedSizes, setSelectedSizes] = useState({});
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

  return (
    <section
      id="trending-section"
      className="trending-page"
      aria-label="Trending Products"
    >
      <div className="container trending-shell">
        <div className="trending-header">
          <div>
            <span className="eyebrow">Trending Now</span>
            <h2 className="trending-title">Trending Products</h2>
            <p className="trending-subtitle">
              This season&apos;s three most requested silhouettes from Elyra.
            </p>
          </div>
          <div className="trending-pill">
            <Flame size={15} aria-hidden="true" />
            <span>Top 3 Client Favorites</span>
          </div>
        </div>

        <div className="trending-grid">
          {TRENDING_ITEMS.map((product) => {
            const currentSize = getSize(product.id);
            const justAdded = addedId === product.id;

            return (
              <article key={product.id} className="trending-card">
                <div className="trending-card__media">
                  <span className="trending-card__rank">{product.rank}</span>
                  <span className="trending-card__orders">{product.ordersText}</span>
                  <img
                    src={product.image}
                    alt={`${product.name} in ${product.colorName}`}
                    className="trending-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="trending-card__body">
                  <div className="trending-card__meta">
                    <span className="trending-card__color">
                      <span
                        className="color-dot"
                        style={{ backgroundColor: product.swatch }}
                        aria-hidden="true"
                      />
                      {product.colorName}
                    </span>

                    <span className="trending-card__rating" aria-label={`Rated ${product.rating}`}>
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      <span>{product.rating.toFixed(1)}</span>
                      <small>({product.reviews})</small>
                    </span>
                  </div>

                  <h3 className="trending-card__title">{product.name}</h3>
                  <p className="trending-card__note">{product.designNote}</p>

                  <div className="trending-card__size">
                    <label htmlFor={`trending-size-${product.id}`}>Size</label>
                    <select
                      id={`trending-size-${product.id}`}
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

                  <div className="trending-card__footer">
                    <span className="trending-card__price">{formatPrice(product.price)}</span>

                    <div className="trending-card__actions">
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
