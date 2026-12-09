import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, Minus, Plus, Send } from 'lucide-react';
import * as THREE from 'three';
import contactHeroWoman from '../../assets/images/contact-hero-woman.webp';
import contactBlueDress from '../../assets/images/contact-blue-dress.webp';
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

/**
 * Sculpts 3D anatomical volume and pleated radial skirt contours onto the portrait mesh
 * so directional studio light and interactive 3D rotation catch real gown depth.
 */
function createSculptedPortraitGeometry(width, height) {
  const segX = 40;
  const segY = 56;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  geo.translate(0, height / 2, 0);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / (width / 2); // -1..1
    const v = 1 - y / height; // 0 (head top) .. 1 (skirt hem)

    // Soft cylindrical volume forward in center, wrapping smoothly back at edges
    const edgeFalloff = Math.max(0, 1 - u * u);
    const bodyRelief = edgeFalloff * 0.24 * Math.sin(Math.min(v * 1.45, 1) * Math.PI * 0.68);

    // Flared embroidered gown fullness + pleated skirt folds across lower 62%
    const skirtFactor = Math.max(0, (v - 0.36) / 0.64);
    const bellVolume = skirtFactor * skirtFactor * 0.22 * edgeFalloff;
    const pleats = Math.sin(u * Math.PI * 6.5) * 0.036 * skirtFactor * skirtFactor;

    pos.setZ(i, bodyRelief + bellVolume + pleats - 0.08);
  }

  geo.computeVertexNormals();
  return geo;
}

function ContactModel3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    container.innerHTML = '';

    const scene = new THREE.Scene();
    const modelHeight = 3.9;
    const modelAspect = 624 / 1004;
    const modelWidth = modelHeight * modelAspect;

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      30
    );

    const updateCamera = (w, h) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.45);
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(32 / 2));
      const minZForHeight = 4.55 / (2 * tanHalfFov);
      const minZForWidth = (modelWidth * 1.24) / (2 * aspect * tanHalfFov);
      camera.aspect = w / Math.max(h, 1);
      camera.position.set(0, modelHeight * 0.52, Math.max(minZForHeight, minZForWidth));
      camera.lookAt(0, modelHeight * 0.49, 0);
      camera.updateProjectionMatrix();
    };

    const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
    const mobileRender = isMobile();
    const renderer = new THREE.WebGLRenderer({
      antialias: !mobileRender,
      alpha: true,
      powerPreference: mobileRender ? 'low-power' : 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileRender ? 1.25 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = !mobileRender;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    updateCamera(container.clientWidth, container.clientHeight);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c8, 1.48));

    const keyLight = new THREE.DirectionalLight(0xfff9f2, 1.55);
    keyLight.position.set(-2.6, 5.8, 4.8);
    keyLight.castShadow = !mobileRender;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -1;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf3f6ff, 0.72);
    fillLight.position.set(3.4, 3.2, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe9d6, 0.65);
    rimLight.position.set(0.4, 4.4, -3.8);
    scene.add(rimLight);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const loader = new THREE.TextureLoader();
    const tex = loader.load(contactHeroWoman);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const root = new THREE.Group();
    const geo = createSculptedPortraitGeometry(modelWidth, modelHeight);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.56,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    const portraitMesh = new THREE.Mesh(geo, mat);
    portraitMesh.castShadow = true;
    portraitMesh.receiveShadow = true;
    root.add(portraitMesh);
    scene.add(root);

    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let isPointerInside = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragBaseYaw = 0;

    const onPointerEnter = () => {
      isPointerInside = true;
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;

      if (isDragging) {
        const deltaX = e.clientX - dragStartX;
        targetYaw = THREE.MathUtils.clamp(dragBaseYaw + deltaX * 0.008, -0.68, 0.68);
      } else {
        targetYaw = THREE.MathUtils.clamp(nx * 0.32, -0.34, 0.34);
      }
      targetPitch = THREE.MathUtils.clamp(ny * 0.06, -0.07, 0.07);
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragBaseYaw = currentYaw;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerUp = () => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const onPointerLeave = () => {
      isPointerInside = false;
      isDragging = false;
      targetYaw = 0;
      targetPitch = 0;
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerenter', onPointerEnter);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const mobile = isMobile();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 2));
      renderer.shadowMap.enabled = !mobile;
      keyLight.castShadow = !mobile;
      renderer.setSize(w, h);
      updateCamera(w, h);
    };
    window.addEventListener('resize', onResize);

    const timer = new THREE.Timer();
    let frameId = 0;
    let lastFrameTime = 0;
    let isInViewport = false;

    const animate = (timestamp) => {
      if (!isInViewport) {
        frameId = 0;
        return;
      }
      frameId = window.requestAnimationFrame(animate);
      if (isMobile() && timestamp - lastFrameTime < 1000 / 30) return;
      lastFrameTime = timestamp;
      timer.update(timestamp);
      const delta = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      const idleYaw = isPointerInside ? 0 : Math.sin(elapsed * 0.85) * 0.14;
      const desiredYaw = isPointerInside ? targetYaw : idleYaw;
      const desiredPitch = isPointerInside ? targetPitch : Math.cos(elapsed * 0.65) * 0.015;

      currentYaw += (desiredYaw - currentYaw) * Math.min(1, delta * 4.5);
      currentPitch += (desiredPitch - currentPitch) * Math.min(1, delta * 4.5);

      root.rotation.y = currentYaw;
      root.rotation.x = currentPitch;
      root.position.y = Math.sin(elapsed * 1.1) * 0.018;

      renderer.render(scene, camera);
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isInViewport = entry.isIntersecting;
      if (isInViewport && !frameId) {
        frameId = window.requestAnimationFrame(animate);
      } else if (!isInViewport && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { rootMargin: '100px 0px' });
    visibilityObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerenter', onPointerEnter);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (obj.material.map) obj.material.map.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="contact-model-canvas"
      role="img"
      aria-label="Interactive 3D Elyra couture woman portrait in black floral embroidered anarkali gown"
    />
  );
}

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
              <div className="contact-intro-column">
                <p className="contact-intro-copy">
                  For any inquiries, collaborations, or just to say hello, we&rsquo;d love to hear from
                  you. Reach out, and let&rsquo;s connect.
                </p>

                <div className="contact-intro-visual">
                  <img
                    src={contactBlueDress}
                    alt="Elyra sapphire-blue dress showcase"
                    className="contact-intro-img"
                    decoding="async"
                  />
                </div>
              </div>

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

          {/* Right Interactive 3D Couture Woman Model */}
          <div className="contact-model-column">
            <ContactModel3D />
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
