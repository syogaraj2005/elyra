import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Compass, Feather, ShieldCheck } from 'lucide-react';
import * as THREE from 'three';
import aboutHeroModel from '../../assets/images/about-hero-model.webp';
import aboutStudioChair from '../../assets/images/about-studio-chair.webp';
import aboutTextiles from '../../assets/images/about-textiles.webp';
import anarkaliImg from '../../assets/images/anarkali-3d.webp';
import charcoalMaxiImg from '../../assets/images/charcoal-maxi-3d.webp';
import lehengaImg from '../../assets/images/lehenga-3d.webp';
import navyPeplumImg from '../../assets/images/navy-peplum-3d.webp';
import purpleGownImg from '../../assets/images/purple-gown-3d.webp';
import silverSuitImg from '../../assets/images/silver-suit-3d.webp';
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

function createAboutSculptedGeometry(width, height) {
  const segX = 36;
  const segY = 56;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  geo.translate(0, height / 2, 0);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / (width / 2);
    const v = 1 - y / height;

    const edgeFalloff = Math.max(0, 1 - u * u);
    const bodyRelief = edgeFalloff * 0.22 * Math.sin(Math.min(v * 1.4, 1) * Math.PI * 0.68);
    const dressBand = Math.max(0, Math.min(1, (v - 0.24) / 0.56));
    const pleatRipple = Math.sin(u * Math.PI * 9) * 0.024 * dressBand * edgeFalloff;
    const bellDepth = Math.pow(dressBand, 1.4) * 0.16 * edgeFalloff;

    pos.setZ(i, bodyRelief + bellDepth + pleatRipple - 0.06);
  }

  geo.computeVertexNormals();
  return geo;
}

function AboutHero3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    container.innerHTML = '';

    const scene = new THREE.Scene();
    const modelHeight = 3.95;
    const modelAspect = 348 / 984;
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
      const minZForHeight = 4.45 / (2 * tanHalfFov);
      const minZForWidth = (modelWidth * 1.45) / (2 * aspect * tanHalfFov);
      camera.aspect = w / Math.max(h, 1);
      camera.position.set(0, modelHeight * 0.51, Math.max(minZForHeight, minZForWidth));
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
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    updateCamera(container.clientWidth, container.clientHeight);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cfc4, 1.45));

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.48);
    keyLight.position.set(-2.4, 5.6, 4.6);
    keyLight.castShadow = !mobileRender;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.2;
    keyLight.shadow.camera.right = 2.2;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -1;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf3f5ff, 0.72);
    fillLight.position.set(3.2, 3.0, 3.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe6cc, 0.65);
    rimLight.position.set(0.3, 4.2, -3.6);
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
    const tex = loader.load(aboutHeroModel);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const root = new THREE.Group();
    const mesh = new THREE.Mesh(
      createAboutSculptedGeometry(modelWidth, modelHeight),
      new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.05,
        roughness: 0.58,
        metalness: 0.05,
        side: THREE.DoubleSide,
      })
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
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
        targetYaw = THREE.MathUtils.clamp(dragBaseYaw + (e.clientX - dragStartX) * 0.008, -0.68, 0.68);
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
      root.position.y = Math.sin(elapsed * 1.1) * 0.016;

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
      className="about-hero__canvas"
      role="img"
      aria-label="Interactive 3D Elyra woman model in a pleated ivory silk couture dress"
    />
  );
}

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

      {/* Band 1: Highlighted 3D ELYRA Backdrop + Interactive 3D Couture Model */}
      <section className="about-hero" aria-label="Elyra Brand Story Hero">
        <div className="about-hero__glow" aria-hidden="true" />
        <div className="about-hero__wordmark" aria-hidden="true">
          ELYRA
        </div>
        <div className="about-hero__figure">
          <AboutHero3D />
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
              loading="lazy"
              decoding="async"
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
                <img
                  src={aboutTextiles}
                  alt="Organic natural yarn cones and handwoven fabrics"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="about-mini-thumb about-mini-thumb--portrait">
                <img
                  src={charcoalMaxiImg}
                  alt="Tailored charcoal linen wrap dress silhouette"
                  loading="lazy"
                  decoding="async"
                />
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
              <img src={silverSuitImg} alt="" loading="lazy" decoding="async" />
              <img src={charcoalMaxiImg} alt="" loading="lazy" decoding="async" />
              <img src={navyPeplumImg} alt="" loading="lazy" decoding="async" />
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
              loading="lazy"
              decoding="async"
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
              <img
                src={aboutTextiles}
                alt="Woven linen and silk fabric layers"
                loading="lazy"
                decoding="async"
              />
              <div className="about-craft-label">
                <span>Fine Tailoring</span>
                <p>Precision hand-basted seams and draped pleats balanced for weightless posture.</p>
              </div>
            </div>

            <div className="about-craft-card about-craft-card--wide">
              <img
                src={aboutStudioChair}
                alt="Natural studio linen silhouette in daylight"
                loading="lazy"
                decoding="async"
              />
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
            <img src={silverSuitImg} alt="" loading="lazy" decoding="async" />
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
            <img src={navyPeplumImg} alt="" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="about-lookbook-strip" aria-label="Elyra Silhouette Highlights">
          {LOOKBOOK_GALLERY.map((item) => (
            <Link key={item.label} to="/products" className="about-lookbook-tile">
              <img src={item.src} alt={item.label} loading="lazy" decoding="async" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
