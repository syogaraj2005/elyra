import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import * as THREE from 'three';
import { BRAND, NAV_LINKS } from '../../utils/constants';
import { DRESSES } from '../../utils/dresses';
import './Footer.css';

const BOTTOM_LEGAL = [
  { label: 'Terms & Conditions', path: '/policy/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/policy/privacy-policy' },
  { label: 'Shipping & Delivery', path: '/policy/shipping-delivery' },
  { label: 'Returns & Exchanges', path: '/policy/returns-exchanges' },
];

const SECTION_IDS = {
  '/': 'home-section',
  '/trending': 'trending-section',
};

const FOOTER_RACK_DRESSES = [
  { dress: DRESSES[0], x: -0.92, restY: 0.14 },
  { dress: DRESSES[3], x: 0.92, restY: -0.14 },
];

function createMiniClothGeometry(width, height, depthScale = 1.2) {
  const geo = new THREE.PlaneGeometry(width, height, 20, 28);
  geo.translate(0, -height / 2, 0);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / (width / 2);
    const v = -y / height;

    const torsoCurve = Math.sin(Math.min(v * 2.5, 1) * Math.PI * 0.5);
    const wrapZ = -(u * u) * 0.08 * depthScale * torsoCurve;
    const skirtFactor = Math.max(0, (v - 0.3) / 0.7);
    const pleatZ = Math.sin(u * Math.PI * 6) * 0.022 * depthScale * skirtFactor * skirtFactor;

    pos.setZ(i, wrapZ + pleatZ);
  }

  geo.computeVertexNormals();
  return geo;
}

function FooterRack3D() {
  const mountRef = useRef(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEnteredViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '200px 0px' });
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredViewport) return undefined;
    const container = mountRef.current;
    if (!container) return undefined;

    container.innerHTML = '';

    const scene = new THREE.Scene();
    const rodY = 3.45;
    const rodZ = 0.2;
    const dressHeight = 2.84;

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      30
    );

    const updateCamera = (w, h) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.75);
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(34 / 2));
      const minZForHeight = 5.75;
      const minZForWidth = 2.28 / (aspect * tanHalfFov);
      camera.aspect = w / Math.max(h, 1);
      camera.position.set(0, 2.02, Math.max(minZForHeight, minZForWidth));
      camera.lookAt(0, 1.98, 0.12);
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    updateCamera(container.clientWidth, container.clientHeight);

    scene.add(new THREE.HemisphereLight(0xfffaf3, 0x3b342f, 1.55));

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.6);
    keyLight.position.set(-2.4, 5.2, 4.8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef3ff, 0.75);
    fillLight.position.set(3.2, 2.8, 3.6);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe6cc, 0.55);
    rimLight.position.set(0, 4.2, -3.5);
    scene.add(rimLight);

    // Single brushed steel hanging bar sized cleanly for 2 dresses
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xe6eaf2,
      roughness: 0.2,
      metalness: 0.92,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xc2c8d2,
      roughness: 0.28,
      metalness: 0.86,
    });

    const barLength = 3.84;
    const barGeo = new THREE.CylinderGeometry(0.036, 0.036, barLength, 28);
    barGeo.rotateZ(Math.PI / 2);
    const barMesh = new THREE.Mesh(barGeo, steelMat);
    barMesh.position.set(0, rodY, rodZ);
    scene.add(barMesh);

    for (const ex of [-barLength / 2, barLength / 2]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.042, 24), capMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(ex, rodY, rodZ);
      scene.add(cap);
    }

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const hitTargets = [];
    const entries = [];

    FOOTER_RACK_DRESSES.forEach(({ dress, x, restY }, index) => {
      const root = new THREE.Group();
      root.position.set(x, rodY + 0.04, rodZ);

      const width = dressHeight * (dress.front.w / dress.front.h);
      const tex = loader.load(dress.front.src);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(maxAniso, 8);

      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.01,
        roughness: 0.62,
        metalness: 0.06,
        side: THREE.DoubleSide,
      });

      const clothMesh = new THREE.Mesh(createMiniClothGeometry(width, dressHeight, 1.25), mat);
      clothMesh.rotation.y = restY;
      root.add(clothMesh);

      const hitMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.38, dressHeight, 0.7),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.set(0, -dressHeight / 2, 0);
      hitMesh.userData.slug = dress.slug;
      hitMesh.userData.index = index;
      root.add(hitMesh);
      hitTargets.push(hitMesh);

      scene.add(root);
      entries.push({ root, clothMesh, restY, index, hoverMix: 0 });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let hoveredIndex = -1;

    const updatePointer = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      hoveredIndex = hits.length > 0 ? hits[0].object.userData.index : -1;
      renderer.domElement.style.cursor = hoveredIndex !== -1 ? 'pointer' : 'default';
    };

    const onPointerLeave = () => {
      hoveredIndex = -1;
      renderer.domElement.style.cursor = 'default';
    };

    const onClick = (e) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        navigateRef.current(`/dress/${hits[0].object.userData.slug}`);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 2));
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

      entries.forEach((entry) => {
        const isHovered = hoveredIndex === entry.index;
        const targetMix = isHovered ? 1 : 0;
        entry.hoverMix += (targetMix - entry.hoverMix) * Math.min(1, delta * 5.5);

        const sway = Math.sin(elapsed * 1.15 + entry.index * 1.6) * 0.022;
        entry.clothMesh.rotation.y = THREE.MathUtils.lerp(entry.restY + sway, 0, entry.hoverMix);
        const s = THREE.MathUtils.lerp(1, 1.045, entry.hoverMix);
        entry.root.scale.set(s, s, s);
      });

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
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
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
  }, [hasEnteredViewport]);

  return (
    <div
      ref={mountRef}
      className="footer__rack-canvas"
      role="img"
      aria-label="Two 3D Elyra couture dresses hanging on a brushed steel garment bar"
    />
  );
}

function SocialCircles() {
  return (
    <div className="footer__socials" aria-label="Social media links">
      <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      </a>
      <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>
      <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="3" />
          <path d="M8 11v5" />
          <path d="M8 8v.01" />
          <path d="M12 16v-5" />
          <path d="M16 16v-3a2 2 0 1 0-4 0" />
        </svg>
      </a>
      <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 20l4-9" />
          <path d="M10.7 14c.4 1.1 1.4 1.7 2.5 1.7 2.3 0 3.8-2.1 3.8-4.7 0-2.6-2-4.5-4.9-4.5-3.2 0-5.1 2.2-5.1 4.6 0 1 .4 2 1.1 2.5" />
        </svg>
      </a>
    </div>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();

  const handleSectionLink = (event, path) => {
    const id = SECTION_IDS[path];
    if (pathname === '/' && id) {
      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer className="footer">
      <div className="footer__watermark" aria-hidden="true">
        {BRAND.name}
      </div>

      <div className="container footer__inner">
        <div className="footer__grid">
          {/* Brand + Quick Links */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand-wrap" onClick={(e) => handleSectionLink(e, '/')}>
              <h3 className="footer__brand">{BRAND.name}</h3>
            </Link>
            <p className="footer__tagline">
              {BRAND.tagline} Tailored with hand-finished natural silks for timeless celebrations.
            </p>

            <p className="footer__quick-title">Quick links</p>
            <SocialCircles />
          </div>

          {/* Navigation Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Homepage</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="footer__link"
                    onClick={(e) => handleSectionLink(e, item.path)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <Phone size={15} aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
            </ul>
          </div>

          {/* Two 3D Hanger Dresses Card */}
          <div className="footer__visual-col">
            <div className="footer__rack-card">
              <FooterRack3D />
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            Copyright &copy; {currentYear} {BRAND.name} - All Rights Reserved
          </p>

          <div className="footer__bottom-socials">
            <SocialCircles />
          </div>

          <nav className="footer__legal" aria-label="Legal policies">
            {BOTTOM_LEGAL.map((item) => (
              <Link key={item.path} to={item.path} className="footer__legal-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
