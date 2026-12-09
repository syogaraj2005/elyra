import { BadgeCheck, Quote, Star } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Testimonials.css';

const REVIEWS_ROW_ONE = [
  {
    id: 'rev-1',
    name: 'Ananya Krishnan',
    initials: 'AK',
    location: 'Chennai',
    dress: 'Peacock Teal Zari Lehenga',
    occasion: 'Sangeet Evening',
    rating: 5,
    quote:
      'The pleat fall and silver zari border looked extraordinary under reception lights. Fitting took just one session and felt weightless all night.',
  },
  {
    id: 'rev-2',
    name: 'Meera Nair',
    initials: 'MN',
    location: 'Bengaluru',
    dress: 'Amethyst Purple Tiered Tulle Gown',
    occasion: 'Engagement Gala',
    rating: 5,
    quote:
      'Seven soft tulle tiers with zero stiffness. The crystal waist belt caught every camera flash, and Elyra tailored the bodice cleanly.',
  },
  {
    id: 'rev-3',
    name: 'Divya Subramanian',
    initials: 'DS',
    location: 'Coimbatore',
    dress: 'Petrol Teal Velvet-Lattice Anarkali',
    occasion: 'Wedding Reception',
    rating: 5,
    quote:
      'The radiating collar beadwork and mint net dupatta felt couture-grade. Stitching and French-seamed finishing inside were spotless.',
  },
  {
    id: 'rev-4',
    name: 'Kavya Raghavan',
    initials: 'KR',
    location: 'Hyderabad',
    dress: 'Sapphire Navy Paisley Peplum Set',
    occasion: 'Cocktail Night',
    rating: 4.8,
    quote:
      'Loved the modern keyhole peplum paired with the starry organza skirt. Comfortable enough to dance in for hours.',
  },
  {
    id: 'rev-5',
    name: 'Nandini Iyer',
    initials: 'NI',
    location: 'Mumbai',
    dress: 'Moonlight Silver Silk & Banarasi Set',
    occasion: 'Festive Pooja',
    rating: 5,
    quote:
      'Subtle Chanderi sheen paired with the deep navy Banarasi dupatta gave an effortless royal look. Arrived ahead of schedule.',
  },
  {
    id: 'rev-6',
    name: 'Shruti Menon',
    initials: 'SM',
    location: 'Kochi',
    dress: 'Charcoal Slub Linen Wrap Maxi',
    occasion: 'Art Gallery Opening',
    rating: 4.9,
    quote:
      'Breathable yarn-dyed linen with crisp black crochet piping. Drapes cleanly and transitions effortlessly from day to evening.',
  },
];

const REVIEWS_ROW_TWO = [
  {
    id: 'rev-7',
    name: 'Priya Deshmukh',
    initials: 'PD',
    location: 'Pune',
    dress: 'Crimson Bridal Zari Lehenga',
    occasion: 'Bridal Muhurtham',
    rating: 5,
    quote:
      'Rich ruby silk with delicate silver arch embroidery. Every seam allowance inside was finished so neatly for future sizing.',
  },
  {
    id: 'rev-8',
    name: 'Aishwarya Rao',
    initials: 'AR',
    location: 'Mysuru',
    dress: 'Blush Rose Tiered Ruffle Gown',
    occasion: 'Reception Dinner',
    rating: 4.9,
    quote:
      'The dusty rose shade looked dreamy in person. Lightweight illusion tulle layers moved beautifully without needing heavy crinoline.',
  },
  {
    id: 'rev-9',
    name: 'Harini Balasubramanian',
    initials: 'HB',
    location: 'Madurai',
    dress: 'Champagne & Maroon Brocade Suit',
    occasion: 'Family Engagement',
    rating: 5,
    quote:
      'Paired champagne silk palazzos with the maroon zari dupatta—classic, refined, and super breathable even in warm weather.',
  },
  {
    id: 'rev-10',
    name: 'Sneha Kulkarni',
    initials: 'SK',
    location: 'Ahmedabad',
    dress: 'Royal Emerald Festive Lehenga',
    occasion: 'Mehendi Ceremony',
    rating: 4.9,
    quote:
      'The emerald shade photographed vibrantly in outdoor sunlight. Custom waist fit was exact right out of the garment bag.',
  },
  {
    id: 'rev-11',
    name: 'Tanvi Kapoor',
    initials: 'TK',
    location: 'New Delhi',
    dress: 'Burgundy Wine Resham Peplum Set',
    occasion: 'Sangeet Cocktail',
    rating: 4.8,
    quote:
      'Intricate silver resham work on the peplum without feeling bulky. Got endless compliments from family and friends.',
  },
  {
    id: 'rev-12',
    name: 'Lakshmi Venkataraman',
    initials: 'LV',
    location: 'Trichy',
    dress: 'Terracotta Clay Wrap Linen Maxi',
    occasion: 'Destination Brunch',
    rating: 4.9,
    quote:
      'Earthy terracotta slub linen with tailored surplice pleats. Easily my most comfortable resort dress from Elyra.',
  },
];

function ReviewCard({ review, duplicate = false }) {
  return (
    <article className="review-card" aria-hidden={duplicate || undefined}>
      <div className="review-card__top">
        <div className="review-stars" aria-label={`Rated ${review.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((starNum) => (
            <Star
              key={starNum}
              size={13}
              fill={starNum <= Math.round(review.rating) ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          ))}
          <span>{review.rating.toFixed(1)}</span>
        </div>

        <Quote size={18} className="review-quote-icon" aria-hidden="true" />
      </div>

      <p className="review-card__quote">&ldquo;{review.quote}&rdquo;</p>

      <div className="review-card__garment">
        <BadgeCheck size={13} aria-hidden="true" />
        <span>{review.dress}</span>
      </div>

      <footer className="review-card__author">
        <div className="review-avatar" aria-hidden="true">
          {review.initials}
        </div>
        <div>
          <strong className="review-author__name">{review.name}</strong>
          <span className="review-author__meta">
            {review.occasion} &bull; {review.location}
          </span>
        </div>
      </footer>
    </article>
  );
}

export function Testimonials({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'Testimonials');

  return (
    <section
      id="testimonials-section"
      className="testimonials-page"
      aria-label="Testimonials & Client Reviews"
    >
      <div className="container testimonials-shell">
        <div className="testimonials-header">
          <div>
            <span className="eyebrow">Testimonials</span>
            <h2 className="testimonials-title">Worn &amp; Loved Across Celebrations</h2>
            <p className="testimonials-subtitle">
              Verified feedback from Elyra clients on tailoring, fabric comfort, and custom fit.
            </p>
          </div>

          <div className="testimonials-summary" aria-label="Average rating 4.9 out of 5">
            <Star size={16} fill="currentColor" aria-hidden="true" />
            <strong>4.9</strong>
            <span>(500+ Verified Clients)</span>
          </div>
        </div>
      </div>

      <div className="testimonials-rows">
        <div className="testimonials-marquee" role="region" aria-label="Scrolling client reviews row 1">
          <div className="testimonials-marquee__track">
            {REVIEWS_ROW_ONE.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
            {REVIEWS_ROW_ONE.map((review) => (
              <ReviewCard key={`${review.id}-dup`} review={review} duplicate />
            ))}
          </div>
        </div>

        <div className="testimonials-marquee" role="region" aria-label="Scrolling client reviews row 2">
          <div className="testimonials-marquee__track testimonials-marquee__track--reverse">
            {REVIEWS_ROW_TWO.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
            {REVIEWS_ROW_TWO.map((review) => (
              <ReviewCard key={`${review.id}-dup`} review={review} duplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
