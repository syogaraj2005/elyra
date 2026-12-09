import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingBag, Star, Zap } from 'lucide-react';
import { Button } from '../../components/buttons/Button';
import { useCart } from '../../context/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DRESSES, formatPrice, getDressBySlug } from '../../utils/dresses';
import './DressDetail.css';

export function DressDetail() {
  const { slug } = useParams();
  const dress = getDressBySlug(slug);
  const { addItem, buyNow } = useCart();

  const [viewMode, setViewMode] = useState('front');
  const [selectedSize, setSelectedSize] = useState('M');

  useDocumentTitle(dress ? dress.name : 'Dress Not Found');

  if (!dress) {
    return (
      <section className="section dress-missing">
        <div className="container dress-missing__inner">
          <span className="eyebrow">Atelier Archive</span>
          <h1>Dress not found</h1>
          <p className="lead">
            The outfit you selected is unavailable. Return to the hanging rack to explore all 6
            designs.
          </p>
          <Button to="/" size="lg" icon={ArrowLeft}>
            Back to Hanging Bar
          </Button>
        </div>
      </section>
    );
  }

  const activeImage = viewMode === 'front' ? dress.front.src : dress.side.src;
  const fullStars = Math.round(dress.rating);

  return (
    <section className="dress-detail">
      <div className="container">
        <Link to="/" className="dress-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Hanging Bar</span>
        </Link>

        <div className="dress-detail__grid">
          {/* Left: High-Resolution Dress Gallery (Front / Side Toggle) */}
          <div className="dress-gallery">
            <div className="dress-gallery__stage">
              <img
                src={activeImage}
                alt={`${dress.name} — ${viewMode} view`}
                className="dress-gallery__img"
                width={viewMode === 'front' ? dress.front.w : dress.side.w}
                height={viewMode === 'front' ? dress.front.h : dress.side.h}
                decoding="async"
              />
            </div>

            <div className="dress-gallery__switcher" role="group" aria-label="Dress angle selector">
              <button
                type="button"
                className={`dress-angle-btn ${viewMode === 'front' ? 'dress-angle-btn--active' : ''}`}
                onClick={() => setViewMode('front')}
              >
                Front View
              </button>
              <button
                type="button"
                className={`dress-angle-btn ${viewMode === 'side' ? 'dress-angle-btn--active' : ''}`}
                onClick={() => setViewMode('side')}
              >
                Side View
              </button>
            </div>
          </div>

          {/* Right: Dress Name, Rating, Price, Size & Full Details */}
          <div className="dress-info">
            <span className="eyebrow">{dress.category}</span>
            <h1 className="dress-info__title">{dress.name}</h1>

            <div className="dress-info__meta">
              <div className="dress-rating" aria-label={`Rated ${dress.rating} out of 5`}>
                <div className="dress-rating__stars" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((starNum) => (
                    <Star
                      key={starNum}
                      size={17}
                      className={starNum <= fullStars ? 'star--filled' : 'star--empty'}
                      fill={starNum <= fullStars ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <span className="dress-rating__score">{dress.rating.toFixed(1)}</span>
                <span className="dress-rating__count">({dress.reviewsCount} reviews)</span>
              </div>
            </div>

            <div className="dress-price-row">
              <span className="dress-price">{formatPrice(dress.price)}</span>
              <span className="dress-price-note">Made-to-order atelier finishing</span>
            </div>

            <p className="dress-info__summary">{dress.shortDescription}</p>

            {/* Size Selection */}
            <div className="dress-sizes">
              <div className="dress-sizes__header">
                <span>Select Size</span>
                <span className="dress-sizes__chosen">{selectedSize}</span>
              </div>
              <div className="dress-sizes__list" role="radiogroup" aria-label="Available sizes">
                {dress.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={selectedSize === size}
                    className={`size-pill ${selectedSize === size ? 'size-pill--active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {selectedSize === size && <Check size={13} aria-hidden="true" />}
                    <span>{size}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="dress-actions">
              <Button
                size="lg"
                icon={Zap}
                onClick={() =>
                  buyNow(
                    {
                      id: `dress-${dress.id}`,
                      name: dress.name,
                      colorName: dress.category,
                      price: dress.price,
                      image: dress.front.src,
                    },
                    selectedSize
                  )
                }
              >
                Buy Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={ShoppingBag}
                onClick={() =>
                  addItem(
                    {
                      id: `dress-${dress.id}`,
                      name: dress.name,
                      colorName: dress.category,
                      price: dress.price,
                      image: dress.front.src,
                    },
                    selectedSize
                  )
                }
              >
                Add to Bag
              </Button>
            </div>

            {/* Structured Dress Specifications */}
            <div className="dress-specs">
              <h2 className="dress-specs__heading">
                <span>Dress Details</span>
              </h2>
              <dl className="dress-specs__list">
                <div>
                  <dt>Fabric</dt>
                  <dd>{dress.details.fabric}</dd>
                </div>
                <div>
                  <dt>Craftsmanship</dt>
                  <dd>{dress.details.craftsmanship}</dd>
                </div>
                <div>
                  <dt>Silhouette</dt>
                  <dd>{dress.details.silhouette}</dd>
                </div>
                <div>
                  <dt>Occasion</dt>
                  <dd>{dress.details.occasion}</dd>
                </div>
                <div>
                  <dt>Care</dt>
                  <dd>{dress.details.care}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Quick Switcher for All 6 Dresses */}
        <div className="dress-strip">
          <h2 className="dress-strip__title">More on the Hanging Bar</h2>
          <div className="dress-strip__grid">
            {DRESSES.map((item) => (
              <Link
                key={item.slug}
                to={`/dress/${item.slug}`}
                onClick={() => setViewMode('front')}
                className={`dress-mini-card ${item.slug === dress.slug ? 'dress-mini-card--active' : ''}`}
              >
                <img src={item.front.src} alt={item.name} loading="lazy" decoding="async" />
                <div className="dress-mini-card__body">
                  <span className="dress-mini-card__name">{item.name}</span>
                  <span className="dress-mini-card__price">{formatPrice(item.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
