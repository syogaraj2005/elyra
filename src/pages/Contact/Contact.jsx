import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, Minus, Plus, Send } from 'lucide-react';
import contactHeroModel from '../../assets/images/contact-hero-model.png';
import { Button } from '../../components/buttons/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { studioApi } from '../../services/api';
import { BRAND } from '../../utils/constants';
import { isValidEmail, sanitizeText } from '../../utils/helpers';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  service: 'Bespoke Garment Commission',
  message: '',
};

const FAQ_ITEMS = [
  {
    question: 'How can I get in touch with Elyra for collaborations or bespoke fittings?',
    answer:
      "We're always open to creative ventures and private salon fittings. Fill out our Inquiry Form below or email studio@elyra.example and our coordinator will reply within 48 hours.",
  },
  {
    question: 'Where can I explore Elyra campaigns and new seasonal releases?',
    answer:
      'Discover all 6 sculpted 3D silhouettes on our Home runway rack, browse 30 curated color editions on the Products collection rail, or check the Trending picks.',
  },
  {
    question: 'How can I reach your client care & alteration support team?',
    answer:
      'Reach our SoHo showroom client team Monday to Friday, 10:00 AM - 6:30 PM EST via +1 (212) 555-0194 or studio@elyra.example for sizing, order updates, and tailoring.',
  },
  {
    question: 'How do I purchase or customize an Elyra dress?',
    answer:
      'Click any silhouette in the 3D rack or collection rail to select your size (XS-XXL), add to your Bag, or use instant Buy Now checkout with lifetime seam adjustments.',
  },
];

const MAP_QUERY = encodeURIComponent(BRAND.address);
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const MAP_EXTERNAL_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function Contact() {
  useDocumentTitle('Contact');

  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? -1 : idx));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanedName = sanitizeText(formData.name);
    const cleanedEmail = sanitizeText(formData.email);
    const cleanedMessage = sanitizeText(formData.message);

    if (!cleanedName || !isValidEmail(cleanedEmail) || !cleanedMessage) {
      setStatus({
        type: 'error',
        message: 'Please enter your name, a valid email address, and project details.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      await studioApi.submitInquiry({
        name: cleanedName,
        email: cleanedEmail,
        service: formData.service,
        message: cleanedMessage,
      });

      setStatus({
        type: 'success',
        message: 'Inquiry received. Our Elyra coordinator will respond within 48 hours.',
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to submit right now. Please email us directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="contact-section" className="contact-page">
      {/* Editorial Hero + Info + FAQ Split */}
      <section className="contact-hero-section" aria-label="Contact Elyra Atelier">
        <div className="container contact-editorial-grid">
          <h1 className="contact-giant-title" aria-label="Contact Us">
            CONTACT US
          </h1>

          {/* Left & Middle Content Columns */}
          <div className="contact-left-column">
            <div className="contact-info-columns">
              <p className="contact-intro-copy">
                For any inquiries, collaborations, or just to say hello, we&rsquo;d love to hear from
                you. Reach out, and let&rsquo;s connect.
              </p>

              <div className="contact-directory">
                <div className="contact-dir-block">
                  <h2>PRESS</h2>
                  <p className="contact-dir-sub">ELYRA COUTURE PRESS OFFICE</p>
                  <p>{BRAND.address}</p>
                  <p>
                    <a href="mailto:press@elyra.example">press@elyra.example</a>
                  </p>
                </div>

                <div className="contact-dir-block">
                  <h2>SALES</h2>
                  <p className="contact-dir-sub">ELYRA PRIVATE SHOWROOM</p>
                  <p>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </p>
                  <p>{BRAND.phone}</p>
                </div>

                <div className="contact-dir-block">
                  <h2>HEAD OFFICE</h2>
                  <p className="contact-dir-sub">ELYRA DESIGN STUDIO</p>
                  <p>{BRAND.address}</p>
                  <p>{BRAND.hours}</p>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="contact-faq-block" aria-label="Frequently Asked Questions">
              <h2 className="contact-faq-title">
                FREQUENTLY ASKED
                <br />
                QUESTIONS
              </h2>

              <div className="contact-faq-list">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.question}
                      className={`contact-faq-item ${isOpen ? 'contact-faq-item--open' : ''}`}
                    >
                      <button
                        type="button"
                        className="contact-faq-trigger"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.question}</span>
                        {isOpen ? (
                          <Minus size={16} strokeWidth={1.6} aria-hidden="true" />
                        ) : (
                          <Plus size={16} strokeWidth={1.6} aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="contact-faq-panel">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Tall Editorial Couture Model Portrait */}
          <div className="contact-model-column" aria-hidden="true">
            <img
              src={contactHeroModel}
              alt=""
              className="contact-model-img"
            />
          </div>
        </div>
      </section>

      {/* Claim Your Style Editorial Divider CTA */}
      <section className="contact-claim-band" aria-label="Explore Collections">
        <div className="container contact-claim-inner">
          <Link to="/products" className="contact-claim-link">
            <span>CLAIM YOUR STYLE</span>
            <ArrowRight size={20} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Direct Inquiry Form + Studio Location Map */}
      <section className="contact-studio-band" aria-label="Send an Inquiry & Studio Map">
        <div className="container contact-studio-grid">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__head">
              <span className="eyebrow">Direct Inquiry</span>
              <h3>Message the Studio</h3>
            </div>

            <div className="form-field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Elena Vance"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="elena@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-service">Collection / Fitting Interest</label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                <option value="Bespoke Garment Commission">Bespoke Garment Commission</option>
                <option value="Bridal & Occasion Couture">Bridal &amp; Occasion Couture</option>
                <option value="Custom Lehenga / Anarkali Fit">Custom Lehenga / Anarkali Fit</option>
                <option value="Evening Gown Styling">Evening Gown Styling</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Project Notes</label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                placeholder="Share garment type, target date, or fabric preferences..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.type !== 'idle' && (
              <p
                className={`form-status form-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'success' && <CheckCircle2 size={16} aria-hidden="true" />}
                <span>{status.message}</span>
              </p>
            )}

            <Button type="submit" size="md" icon={Send} disabled={submitting}>
              {submitting ? 'Sending...' : 'Send Inquiry'}
            </Button>
          </form>

          <div className="contact-map-card">
            <iframe
              title="Elyra Studio Google Map Location"
              src={MAP_EMBED_URL}
              className="contact-map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact-map-footer">
              <div className="contact-map-address">
                <MapPin size={16} aria-hidden="true" />
                <span>{BRAND.address}</span>
              </div>
              <a
                href={MAP_EXTERNAL_URL}
                target="_blank"
                rel="noreferrer"
                className="contact-map-link"
              >
                <span>Open in Maps</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
