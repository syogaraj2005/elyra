import { useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, Send } from 'lucide-react';
import { Button } from '../../components/buttons/Button';
import { SectionHeader } from '../../components/common/SectionHeader';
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

const MAP_QUERY = encodeURIComponent(BRAND.address);
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const MAP_EXTERNAL_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function Contact({ embedded = false }) {
  useDocumentTitle(embedded ? 'Home' : 'Contact');

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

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
    <section id="contact-section" className="contact-page" aria-label="Contact Elyra">
      <div className="container contact-shell">
        <SectionHeader
          eyebrow="Appointments"
          title="Visit Elyra"
          description="Send us your inquiry on the left or locate our SoHo flagship studio on the map."
        />

        <div className="contact-grid">
          {/* Left: Contact Inquiry Form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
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
                rows={2}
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

          {/* Right: Live Google Map with Store Location */}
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
      </div>
    </section>
  );
}
