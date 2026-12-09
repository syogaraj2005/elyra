import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Compass, Feather, ShieldCheck } from 'lucide-react';
import aboutHeroModel from '../../assets/images/about-hero-model.png';
import aboutStudioChair from '../../assets/images/about-studio-chair.jpg';
import aboutTextiles from '../../assets/images/about-textiles.jpg';
import anarkaliImg from '../../assets/images/anarkali-3d.png';
import charcoalMaxiImg from '../../assets/images/charcoal-maxi-3d.png';
import lehengaImg from '../../assets/images/lehenga-3d.png';
import navyPeplumImg from '../../assets/images/navy-peplum-3d.png';
import purpleGownImg from '../../assets/images/purple-gown-3d.png';
import silverSuitImg from '../../assets/images/silver-suit-3d.png';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { isValidEmail } from '../../utils/helpers';
import './About.css';

const MARQUEE_ITEMS = [
  'ABOUT THE STUDIO',
  'ELYRA ATELIER',
  'BESPOKE TAILORING',
  'HAND-FINISHED COUTURE',
  'SUSTAINABLE NATURAL FIBERS',
];

const PILLARS = [
  {
    icon: Feather,
    tag: 'Materiality',
    title: 'Intentional Fabrics',
    description:
      'Breathable silk, organic linen, and biodegradable textiles milled without harsh synthetic finishes.',
  },
  {
    icon: Compass,
    tag: 'Precision',
    title: 'Architectural Cut',
    description:
      'Balanced seam geometry and tailored ease ensure garments hold structure while moving effortlessly.',
  },
  {
    icon: ShieldCheck,
    tag: 'Longevity',
    title: 'Repairable Construction',
    description:
      'Generous seam allowances and French-seamed interiors allow lifetime tailoring adjustments.',
  },
];

const LOOKBOOK_GALLERY = [
  { src: silverSuitImg, label: 'Moonlight Silver Silk' },
  { src: lehengaImg, label: 'Peacock Zari Lehenga' },
  { src: anarkaliImg, label: 'Petrol Velvet Anarkali' },
  { src: purpleGownImg, label: 'Amethyst Tiered Gown' },
];

export function About() {
  useDocumentTitle('About');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!isValidEmail(newsletterEmail)) return;
    setSubscribed(true);
    setNewsletterEmail('');
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <div id="about-section" className="about-page">
      {/* Continuous Atelier Ticker */}
      <div className="about-marquee" role="region" aria-label="About The Studio ticker">
        <div className="about-marquee__track">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              className="about-marquee__group"
              aria-hidden={copyIdx === 1 || undefined}
            >
              {MARQUEE_ITEMS.map((label) => (
                <span key={`${copyIdx}-${label}`} className="about-marquee__item">
                  <span>{label}</span>
                  <span className="about-marquee__dot" aria-hidden="true">&bull;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Band 1: ELYRA Ghost Wordmark + Walking Couture Silhouette */}
      <section className="about-hero" aria-label="Elyra Brand Story Hero">
        <div className="about-hero__wordmark" aria-hidden="true">
          ELYRA
        </div>
        <div className="about-hero__figure">
          <img
            src={aboutHeroModel}
            alt="Elyra woman walking in a pleated ivory silk couture dress"
            className="about-hero__img"
          />
          <div className="about-hero__fade" aria-hidden="true" />
        </div>
      </section>

      {/* Band 2: Editorial Split ("Designed for Modern Living, Made to Last Beyond Seasons") */}
      <section className="about-split-band" aria-label="Design Philosophy">
        <div className="about-split-grid">
          <div className="about-split-media">
            <img
              src={aboutStudioChair}
              alt="Woman seated in a sunlit limewash studio wearing a sand linen tailored suit"
              className="about-split-img"
            />
          </div>

          <div className="about-split-content">
            <h1 className="about-split-title">
              Designed for Modern <em>Living,</em> Made to Last <em>Beyond</em> Seasons
            </h1>
            <p className="about-split-lead">
              Elyra unites quiet luxury apparel with sculptural form. Thoughtfully constructed,
              responsibly woven, tailored to move with you effortlessly.
            </p>

            <div className="about-split-thumbs">
              <div className="about-mini-thumb">
                <img src={aboutTextiles} alt="Organic natural yarn cones and handwoven fabrics" />
              </div>
              <div className="about-mini-thumb about-mini-thumb--portrait">
                <img src={charcoalMaxiImg} alt="Tailored charcoal linen wrap dress silhouette" />
              </div>
            </div>

            <Link to="/products" className="about-cta-dark">
              Explore our Atelier
            </Link>
          </div>
        </div>
      </section>

      {/* Band 3: Who We Are Architectural Stone Banner */}
      <section className="about-who-band" aria-label="Who We Are">
        <div className="about-who-arch" aria-hidden="true" />
        <div className="container about-who-inner">
          <div className="about-who-top">
            <span>Guided by craft and form</span>
            <span>Materiality &middot; Precision &middot; Longevity &middot; Legacy</span>
          </div>

          <div className="about-who-center">
            <h2 className="about-who-title">
              Who <em>We</em> Are
            </h2>
            <p className="about-who-copy">
              Elyra is a contemporary couture studio rooted in calm, purposeful tailoring. We
              partner directly with heritage textile artisans and private clients to eliminate excess
              inventory while perfecting 24-point posture fit.
            </p>

            <dl className="about-who-metrics">
              <div>
                <dt>12+ Years</dt>
                <dd>Couture &amp; Bespoke</dd>
              </div>
              <div>
                <dt>100%</dt>
                <dd>Natural Fibers</dd>
              </div>
              <div>
                <dt>3-Stage</dt>
                <dd>Atelier Workflow</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Band 4: How Elyra Began Dual Image Story */}
      <section className="about-origin-band" aria-label="How Elyra Began">
        <div className="container about-origin-header">
          <span>Our Story</span>
        </div>

        <div className="about-origin-split">
          <div className="about-origin-panel about-origin-panel--garments">
            <div className="about-origin-garments" aria-hidden="true">
              <img src={silverSuitImg} alt="" />
              <img src={charcoalMaxiImg} alt="" />
              <img src={navyPeplumImg} alt="" />
            </div>
            <p className="about-origin-caption">
              It started with one quiet belief: garments should elevate presence, calm the mind,
              and remain wearable for years to come.
            </p>
          </div>

          <div className="about-origin-panel about-origin-panel--yarns">
            <img
              src={aboutTextiles}
              alt="Unbleached natural silk and organic cotton yarn spools"
              className="about-origin-bg"
            />
            <p className="about-origin-caption">
              With decades of handloom partnership, every capsule celebrates mindful yarn selection,
              French-seamed interiors, and architectural ease.
            </p>
          </div>

          <h2 className="about-origin-overlay-title">
            How <em>Elyra</em> Began
          </h2>
        </div>
      </section>

      {/* Band 5: Craftsmanship Bento Grid & Three Atelier Pillars */}
      <section className="about-craft-band" aria-label="Craftsmanship and Materiality">
        <div className="container about-craft-container">
          <div className="about-craft-grid">
            <div className="about-craft-card about-craft-card--tall">
              <img src={aboutTextiles} alt="Woven linen and silk fabric layers" />
              <div className="about-craft-label">
                <span>Fine Tailoring</span>
                <p>Precision hand-basted seams and draped pleats balanced for weightless posture.</p>
              </div>
            </div>

            <div className="about-craft-card about-craft-card--wide">
              <img src={aboutStudioChair} alt="Natural studio linen silhouette in daylight" />
              <div className="about-craft-label">
                <span>Pure Materiality</span>
                <p>Breathable silk, yarn-dyed linen, and biodegradable textiles crafted gently.</p>
              </div>
            </div>
          </div>

          <div className="about-pillars-row">
            {PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <article key={pillar.title} className="about-pillar-tile">
                  <div className="about-pillar-tile__head">
                    <IconComponent size={18} strokeWidth={1.6} aria-hidden="true" />
                    <span>{pillar.tag}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 6: What We Value Full-Width Monument */}
      <section className="about-values-band" aria-label="What We Value">
        <div className="container about-values-inner">
          <span className="about-values-eyebrow">Our Philosophy</span>

          <h2 className="about-values-title">
            What <em>We</em> Value
          </h2>

          <div className="about-values-cards">
            <div className="about-value-box">
              <h3>Thoughtful Quality</h3>
              <p>
                We honor time over trend cycles—designing limited couture capsules that breathe
                naturally and hold shape across decades.
              </p>
            </div>
            <div className="about-value-box">
              <h3>Intentional Simplicity</h3>
              <p>
                Quiet silhouettes, tactile weaves, and adaptable seam allowances leave room for life
                rather than fleeting excess.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 7: Subscribe to Our Newsletter + Lookbook Gallery Strip */}
      <section className="about-newsletter-band" aria-label="Newsletter & Lookbook">
        <div className="container about-newsletter-top">
          <div className="about-news-side about-news-side--left" aria-hidden="true">
            <img src={silverSuitImg} alt="" />
          </div>

          <div className="about-news-center">
            <h2 className="about-news-title">SUBSCRIBE TO OUR NEWSLETTER</h2>
            <p className="about-news-copy">
              Receive private capsule previews, salon invitations, bespoke fabric releases, and quiet
              atelier dispatches.
            </p>

            <form className="about-news-form" onSubmit={handleSubscribe}>
              <label htmlFor="about-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="about-newsletter-email"
                type="email"
                placeholder="Enter your email..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit">
                {subscribed ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Joined</span>
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
          </div>

          <div className="about-news-side about-news-side--right" aria-hidden="true">
            <img src={navyPeplumImg} alt="" />
          </div>
        </div>

        <div className="about-lookbook-strip" aria-label="Elyra Silhouette Highlights">
          {LOOKBOOK_GALLERY.map((item) => (
            <Link key={item.label} to="/products" className="about-lookbook-tile">
              <img src={item.src} alt={item.label} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
