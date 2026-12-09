import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { BRAND } from '../../utils/constants';
import './Policy.css';

const POLICIES = {
  'privacy-policy': {
    eyebrow: 'Legal & Privacy',
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: `When you submit an inquiry or place an order with ${BRAND.name}, we collect only the details you provide—such as your name, email address, phone number, delivery address, and garment sizing preferences.`,
      },
      {
        heading: '2. How We Use Your Information',
        body: 'Your details are used solely to coordinate fittings, tailor made-to-order garments, process purchases, and respond to studio appointments. We never sell or rent client information to third parties.',
      },
      {
        heading: '3. Data Security & Retention',
        body: `You may request access, correction, or deletion of your personal records at any time by writing to ${BRAND.email}.`,
      },
    ],
  },
  'terms-and-conditions': {
    eyebrow: 'Terms of Service',
    title: 'Terms & Conditions',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Made-to-Order & Couture Craftsmanship',
        body: `All ${BRAND.name} garments are crafted in small batches or tailored to order. Minor variations in hand-embroidery, zari placement, and natural weave texture are hallmarks of artisanal work.`,
      },
      {
        heading: '2. Pricing & Orders',
        body: 'Listed prices are in Indian Rupees (INR) and include bespoke studio finishing. Orders are confirmed upon checkout completion and studio measurement verification.',
      },
      {
        heading: '3. Intellectual Property',
        body: `All garment silhouettes, embroidery motifs, photography, and 3D showcase visuals remain the intellectual property of ${BRAND.name}.`,
      },
    ],
  },
  'shipping-delivery': {
    eyebrow: 'Client Care',
    title: 'Shipping & Delivery Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Dispatch Timelines',
        body: 'Ready-to-ship studio editions dispatch within 3–5 business days. Custom-fitted bridal lehengas, Anarkalis, and couture gowns require 2–4 weeks for tailoring and quality inspection.',
      },
      {
        heading: '2. Insured Packaging',
        body: 'Every garment ships in breathable cotton muslin inside protective keepsake boxes via insured courier with live tracking.',
      },
    ],
  },
  'returns-exchanges': {
    eyebrow: 'Client Care',
    title: 'Returns, Exchanges & Alterations',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Standard Size Exchanges',
        body: 'Unworn, unwashed standard-size pieces with original tags intact are eligible for size exchange or studio credit within 7 days of delivery.',
      },
      {
        heading: '2. Complimentary Fitting Adjustments',
        body: 'Bespoke and custom-measured pieces include complimentary minor fit alterations at our studio within 14 days of receipt.',
      },
    ],
  },
  'size-care-guide': {
    eyebrow: 'Garment Care',
    title: 'Size & Garment Care Guide',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Sizing & Custom Measurements',
        body: 'Available in XS through XL plus Custom Fit. Select Custom Fit at checkout or via Contact to submit bust, waist, hip, and length measurements.',
      },
      {
        heading: '2. Silk, Zari & Tulle Care',
        body: 'Professional dry clean only for embroidered silk, velvet, and Banarasi brocade. Store hanging on wide padded/walnut hangers or folded flat in breathable cotton.',
      },
    ],
  },
  'cookie-policy': {
    eyebrow: 'Legal & Privacy',
    title: 'Cookie Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Essential Storage Only',
        body: `${BRAND.name} uses minimal browser storage solely to preserve your active shopping bag and navigation state without intrusive third-party ad tracking.`,
      },
    ],
  },
};

export function Policy() {
  const { slug } = useParams();
  const policy = POLICIES[slug] || POLICIES['privacy-policy'];

  useDocumentTitle(policy.title);

  return (
    <section className="policy-page" aria-label={policy.title}>
      <div className="container policy-shell">
        <Link to="/" className="policy-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="policy-header">
          <span className="eyebrow">{policy.eyebrow}</span>
          <h1 className="policy-title">{policy.title}</h1>
          <p className="policy-updated">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{policy.updated}</span>
          </p>
        </header>

        <div className="policy-card">
          {policy.sections.map((sec) => (
            <div key={sec.heading} className="policy-section">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>

        <nav className="policy-quick-links" aria-label="Other store policies">
          {Object.entries(POLICIES).map(([key, entry]) => (
            <Link
              key={key}
              to={`/policy/${key}`}
              className={`policy-tab ${key === (POLICIES[slug] ? slug : 'privacy-policy') ? 'policy-tab--active' : ''}`}
            >
              {entry.title}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
