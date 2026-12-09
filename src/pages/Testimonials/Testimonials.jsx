import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import anarkaliImg from '../../assets/images/anarkali-3d.webp';
import charcoalMaxiImg from '../../assets/images/charcoal-maxi-3d.webp';
import lehengaImg from '../../assets/images/lehenga-3d.webp';
import navyPeplumImg from '../../assets/images/navy-peplum-3d.webp';
import purpleGownImg from '../../assets/images/purple-gown-3d.webp';
import silverSuitImg from '../../assets/images/silver-suit-3d.webp';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Ananya Krishnan',
    role: 'Peacock Teal Zari Lehenga • Chennai',
    quote:
      'I really love the quality! It fits just right, looks tailored from every angle, and feels effortless all evening. Plus, the hand-finished zari weave makes it my favorite piece for any celebration.',
    image: lehengaImg,
    imageAlt: 'Peacock Teal Zari Lehenga silhouette from Elyra',
  },
  {
    id: 'rev-2',
    name: 'Meera Nair',
    role: 'Amethyst Tiered Tulle Gown • Bengaluru',
    quote:
      'Seven weightless tulle tiers with zero stiffness. The crystal waist belt caught every reception light cleanly, and Elyra calibrated the bodice length in one fitting.',
    image: purpleGownImg,
    imageAlt: 'Amethyst Tiered Tulle Gown silhouette from Elyra',
  },
  {
    id: 'rev-3',
    name: 'Divya Subramanian',
    role: 'Petrol Teal Velvet Anarkali • Coimbatore',
    quote:
      'The radiating collar beadwork and mint net dupatta felt truly couture-grade. Inside French-seamed finishing and breathable silk lining kept it comfortable for hours.',
    image: anarkaliImg,
    imageAlt: 'Petrol Teal Velvet Anarkali silhouette from Elyra',
  },
  {
    id: 'rev-4',
    name: 'Kavya Raghavan',
    role: 'Sapphire Navy Peplum Set • Hyderabad',
    quote:
      'Adored the architectural keyhole peplum paired with the starry organza skirt. Structured enough for portraits yet fluid enough to dance in all night.',
    image: navyPeplumImg,
    imageAlt: 'Sapphire Navy Paisley Peplum Set silhouette from Elyra',
  },
  {
    id: 'rev-5',
    name: 'Nandini Iyer',
    role: 'Moonlight Silver Banarasi Set • Mumbai',
    quote:
      'Subtle Chanderi sheen paired with the deep navy Banarasi dupatta gave an effortless royal drape. Delivered early in crisp garment-bag packaging.',
    image: silverSuitImg,
    imageAlt: 'Moonlight Silver Silk and Banarasi Suit silhouette from Elyra',
  },
  {
    id: 'rev-6',
    name: 'Shruti Menon',
    role: 'Charcoal Slub Linen Maxi • Kochi',
    quote:
      'Breathable yarn-dyed linen with razor-clean crochet piping. Transitions smoothly from gallery mornings to candlelit dinners without losing shape.',
    image: charcoalMaxiImg,
    imageAlt: 'Charcoal Slub Linen Wrap Maxi silhouette from Elyra',
  },
];

export function Testimonials({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'Testimonials');
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(() => !document.hidden);

  const total = TESTIMONIALS.length;
  const activeReview = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (isPaused || !isVisible || !isDocumentVisible) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, isVisible, isDocumentVisible, total]);

  return (
    <section
      ref={sectionRef}
      id="testimonials-section"
      className="testimonials-page"
      aria-label="Customer Feedback"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container testimonials-shell">
        <header className="testimonials-header">
          <h2 className="testimonials-title">Customer Feedback</h2>
        </header>

        <article
          key={activeReview.id}
          className="testimonials-spotlight"
          aria-live="polite"
        >
          <div className="testimonials-media">
            <img
              src={activeReview.image}
              alt={activeReview.imageAlt}
              className="testimonials-media__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="testimonials-content">
            <blockquote className="testimonials-quote">
              {activeReview.quote}
            </blockquote>

            <div className="testimonials-bottom">
              <div className="testimonials-author">
                <strong className="testimonials-author__name">{activeReview.name}</strong>
                <span className="testimonials-author__role">{activeReview.role}</span>
              </div>

              <div className="testimonials-controls" aria-label="Testimonial controls">
                <button
                  type="button"
                  className="testimonials-nav-btn testimonials-nav-btn--prev"
                  onClick={handlePrev}
                  aria-label="Previous customer review"
                >
                  <ArrowLeft size={16} strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  className="testimonials-nav-btn testimonials-nav-btn--next"
                  onClick={handleNext}
                  aria-label="Next customer review"
                >
                  <ArrowUpRight size={16} strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
