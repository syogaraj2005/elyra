import { Compass, Feather, ShieldCheck } from 'lucide-react';
import { FeatureCard } from '../../components/cards/FeatureCard';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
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

export function About({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'About');

  return (
    <section id="about-section" className="about-page" aria-label="About Elyra">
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

      <div className="container about-shell">
        <div className="about-intro">
          <div className="about-headline">
            <h1 className="about-title">
              Slow fashion built around craft, fit, and quiet permanence
            </h1>
            <p className="about-subtitle">
              Elyra partners with heritage textile artisans and private clients to create
              garments designed to outlast seasonal trends.
            </p>
          </div>

          <div className="about-story">
            <p>
              Operating on a made-to-order and limited-capsule model, we eliminate excess inventory
              and devote full attention to fit calibration, hand-basted tailoring, and fabric pairing.
            </p>
            <dl className="about-metrics">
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

        <div className="about-pillars">
          {PILLARS.map((pillar) => (
            <FeatureCard
              key={pillar.title}
              icon={pillar.icon}
              tag={pillar.tag}
              title={pillar.title}
              description={pillar.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
