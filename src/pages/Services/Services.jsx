import { ArrowRight, Palette, Ruler, Shirt, Sparkles } from 'lucide-react';
import { Button } from '../../components/buttons/Button';
import { FeatureCard } from '../../components/cards/FeatureCard';
import { SectionHeader } from '../../components/common/SectionHeader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Services.css';

const SERVICES = [
  {
    icon: Ruler,
    tag: '4 - 6 Weeks',
    title: 'Bespoke Garment Commission',
    description:
      'Custom suiting, eveningwear, and coats drafted to your exact posture and measurements across three fittings.',
    deliverable: 'Includes muslin toile + final pressing',
  },
  {
    icon: Shirt,
    tag: '2 - 4 Weeks',
    title: 'Bridal & Occasion Couture',
    description:
      'Sculpted silk and organza silhouettes with hand-appliqued lace, internal corsetry, and custom veils.',
    deliverable: 'Includes private atelier fittings',
  },
  {
    icon: Palette,
    tag: '3 - 8 Weeks',
    title: 'Collection Development',
    description:
      'End-to-end tech packs, fabric sourcing, sample room oversight, and grading support for fashion brands.',
    deliverable: 'Includes production-ready patterns',
  },
  {
    icon: Sparkles,
    tag: 'By Appointment',
    title: 'Wardrobe Architecture',
    description:
      'Seasonal capsule curation, archival restoration, and precision alterations for investment pieces.',
    deliverable: 'Includes lookbook styling notes',
  },
];

export function Services() {
  useDocumentTitle('Services');

  return (
    <div className="services-page">
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Atelier Offerings"
            title="Tailored services for private clients &amp; independent labels"
            description="Every engagement starts with a discovery consultation to align on silhouette, timeline, and textile selection."
          />

          <div className="grid grid-2">
            {SERVICES.map((service) => (
              <FeatureCard
                key={service.title}
                icon={service.icon}
                tag={service.tag}
                title={service.title}
                description={service.description}
                footer={<span className="services-deliverable">{service.deliverable}</span>}
              />
            ))}
          </div>

          <div className="services-cta-banner">
            <div>
              <h2>Ready to begin a custom design brief?</h2>
              <p>Share your timeline and inspiration with our head patternmaker.</p>
            </div>
            <Button to="/contact" size="lg" icon={ArrowRight}>
              Request Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
