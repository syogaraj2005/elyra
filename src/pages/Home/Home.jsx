import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as THREE from 'three';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DRESSES } from '../../utils/dresses';
import { Products } from '../Products/Products';
import { Testimonials } from '../Testimonials/Testimonials';
import { TrendingProducts } from '../TrendingProducts/TrendingProducts';
import './Home.css';

const ROD_Y = 3.55;
const ROD_Z = 0.24;
const DRESS_HEIGHT = 3.12;
const MOBILE_BREAKPOINT = 768;

/**
 * Builds a static, smoothly sculpted 3D cloth mesh anchored at top-center (y = 0)
 * with subtle natural cylindrical wrap and pleated skirt depth.
 */
function createSculptedClothGeometry(width, height, depthScale = 1) {
  const segX = 24;
  const segY = 32;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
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
    const pleatZ = Math.sin(u * Math.PI * 6) * 0.02 * depthScale * skirtFactor * skirtFactor;

    pos.setZ(i, wrapZ + pleatZ);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Constructs a single sleek 3D brushed steel hanging bar with turned end caps.
 */
function buildSingleSteelBar3D() {
  const barGroup = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xe4e8ef,
    roughness: 0.18,
    metalness: 0.92,
  });

  const capMat = new THREE.MeshStandardMaterial({
    color: 0xbfc5cf,
    roughness: 0.28,
    metalness: 0.85,
  });

  const barLength = 6.24;
  const barGeo = new THREE.CylinderGeometry(0.044, 0.044, barLength, 32);
  barGeo.rotateZ(Math.PI / 2);
  const barMesh = new THREE.Mesh(barGeo, steelMat);
  barMesh.position.set(0, ROD_Y, ROD_Z);
  barMesh.castShadow = true;
  barGroup.add(barMesh);

  for (const ex of [-barLength / 2, barLength / 2]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.045, 24), capMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(ex, ROD_Y, ROD_Z);
    cap.castShadow = true;
    barGroup.add(cap);
  }

  return barGroup;
}

export function Home() {
  useDocumentTitle('Home');
  const mountRef = useRef(null);
  const requestSceneRenderRef = useRef(null);
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;

  const [mobileIndex, setMobileIndex] = useState(3);
  const mobileIndexRef = useRef(0);
  mobileIndexRef.current = mobileIndex;

  const stepMobile = (delta) => {
    setMobileIndex((prev) => Math.max(0, Math.min(DRESSES.length - 1, prev + delta)));
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let requestSceneRender = () => {};
    container.innerHTML = '';

    const scene = new THREE.Scene();

    const isMobileWidth = () => container.clientWidth <= MOBILE_BREAKPOINT;
    let mobileViewport = isMobileWidth();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );

    const desktopCam = { x: -0.65, y: 2.02, z: 7.6, lookX: 0, lookY: 1.92 };
    const lookTarget = new THREE.Vector3(0, 1.92, 0.16);

    const getCamSetup = (w, h) => {
      const aspect = w / Math.max(h, 1);
      if (w <= MOBILE_BREAKPOINT) {
        const activeX = DRESSES[mobileIndexRef.current].x;
        // Frame single dress full-height on mobile portrait screen
        const mobileZ = aspect < 0.52 ? 6.0 : 5.5;
        return {
          fov: 38,
          x: activeX,
          y: 1.92,
          z: mobileZ,
          lookX: activeX,
          lookY: 1.92,
        };
      }
      const z = aspect < 1.48 ? desktopCam.z * (1.48 / Math.max(aspect, 0.72)) : desktopCam.z;
      return {
        fov: 34,
        x: desktopCam.x,
        y: desktopCam.y,
        z,
        lookX: desktopCam.lookX,
        lookY: desktopCam.lookY,
      };
    };

    const initialSetup = getCamSetup(container.clientWidth, container.clientHeight);
    let cameraSetup = initialSetup;
    camera.fov = initialSetup.fov;
    camera.position.set(initialSetup.x, initialSetup.y, initialSetup.z);
    lookTarget.set(initialSetup.lookX, initialSetup.lookY, 0.16);
    camera.updateProjectionMatrix();
    camera.lookAt(lookTarget);

    const mobileRender = mobileViewport;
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
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xfffaf3, 0xc8bfb4, 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ef, 1.65);
    keyLight.position.set(-3.2, 6.2, 5.5);
    keyLight.castShadow = !mobileRender;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -5.5;
    keyLight.shadow.camera.right = 5.5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -1;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef4ff, 0.65);
    fillLight.position.set(4.5, 3.2, 3.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.55);
    rimLight.position.set(0.5, 4.5, -4.5);
    scene.add(rimLight);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 18),
      new THREE.ShadowMaterial({ opacity: 0.2 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    const barGroup = buildSingleSteelBar3D();
    scene.add(barGroup);

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const loadClothTex = (url, onLoad) => {
      const tex = loader.load(url, onLoad);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(maxAniso, 8);
      return tex;
    };

    const dressEntries = [];
    const hitTargets = [];
    const requestDressTextures = (entry) => {
      if (entry.texturesRequested) return;
      entry.texturesRequested = true;
      let loadedTextures = 0;
      const onLoad = () => {
        loadedTextures += 1;
        if (loadedTextures === 2) {
          entry.texturesLoaded = true;
          requestSceneRender();
        }
      };
      entry.sideMat.map = loadClothTex(entry.item.side.src, onLoad);
      entry.frontMat.map = loadClothTex(entry.item.front.src, onLoad);
      entry.sideMat.needsUpdate = true;
      entry.frontMat.needsUpdate = true;
    };

    DRESSES.forEach((item, index) => {
      const root = new THREE.Group();
      root.position.set(item.x, ROD_Y + 0.045, ROD_Z);

      const sideWidth = DRESS_HEIGHT * (item.side.w / item.side.h);
      const sideGeo = createSculptedClothGeometry(sideWidth, DRESS_HEIGHT, 1.05);
      const sideMat = new THREE.MeshStandardMaterial({
        transparent: true,
        opacity: 1,
        alphaTest: 0.01,
        roughness: 0.64,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });
      const sideMesh = new THREE.Mesh(sideGeo, sideMat);
      sideMesh.castShadow = true;
      sideMesh.receiveShadow = true;
      sideMesh.rotation.y = item.side.restY;
      root.add(sideMesh);

      const frontWidth = DRESS_HEIGHT * (item.front.w / item.front.h);
      const frontGeo = createSculptedClothGeometry(frontWidth, DRESS_HEIGHT, 1.15);
      const frontMat = new THREE.MeshStandardMaterial({
        transparent: true,
        opacity: 0,
        alphaTest: 0.01,
        roughness: 0.62,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      const frontMesh = new THREE.Mesh(frontGeo, frontMat);
      frontMesh.castShadow = true;
      frontMesh.receiveShadow = true;
      frontMesh.visible = false;
      root.add(frontMesh);

      const hitMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.04, DRESS_HEIGHT, 0.96),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.set(0, -DRESS_HEIGHT / 2, 0);
      hitMesh.userData.dressIndex = index;
      root.add(hitMesh);
      hitTargets.push(hitMesh);

      scene.add(root);

      dressEntries.push({
        index,
        item,
        slug: item.slug,
        root,
        sideMesh,
        sideMat,
        frontMesh,
        frontMat,
        restY: item.side.restY,
        progress: 0,
        texturesRequested: false,
        texturesLoaded: false,
      });
    });

    if (mobileRender) {
      requestDressTextures(dressEntries[mobileIndexRef.current]);
    } else {
      dressEntries.forEach(requestDressTextures);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let hoveredIndex = -1;
    let pointerInCanvas = false;

    // Mobile horizontal swipe tracking (preserves vertical page scroll)
    let touchStartX = 0;
    let touchStartY = 0;
    let dragOffsetWorld = 0;
    let isHorizontalSwipe = false;

    const updatePointer = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerInCanvas = true;
    };

    const onPointerMove = (e) => {
      if (isMobileWidth()) return;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const nextHoveredIndex = hits.length > 0 ? hits[0].object.userData.dressIndex : -1;
      if (nextHoveredIndex !== hoveredIndex) {
        hoveredIndex = nextHoveredIndex;
        requestSceneRender();
      }
      renderer.domElement.style.cursor = hoveredIndex !== -1 ? 'pointer' : 'default';
    };

    const onPointerLeave = () => {
      pointerInCanvas = false;
      const hadHoveredDress = hoveredIndex !== -1;
      hoveredIndex = -1;
      renderer.domElement.style.cursor = 'default';
      if (hadHoveredDress) requestSceneRender();
    };

    const onClick = (e) => {
      if (isHorizontalSwipe) return;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const clickedIndex = hits[0].object.userData.dressIndex;
        const selected = DRESSES[clickedIndex];
        if (selected) {
          navigateRef.current(`/dress/${selected.slug}`);
        }
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      dragOffsetWorld = 0;
      isHorizontalSwipe = false;
    };

    const onTouchMove = (e) => {
      if (!isMobileWidth() || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      if (!isHorizontalSwipe && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        isHorizontalSwipe = true;
      }

      if (isHorizontalSwipe) {
        dragOffsetWorld = THREE.MathUtils.clamp(-dx / 170, -0.9, 0.9);
        requestSceneRender();
      }
    };

    const onTouchEnd = (e) => {
      if (!isMobileWidth() || !isHorizontalSwipe) {
        dragOffsetWorld = 0;
        requestSceneRender();
        return;
      }
      const endX = e.changedTouches[0]?.clientX ?? touchStartX;
      const dx = endX - touchStartX;

      if (dx < -40) {
        setMobileIndex((prev) => Math.min(DRESSES.length - 1, prev + 1));
      } else if (dx > 40) {
        setMobileIndex((prev) => Math.max(0, prev - 1));
      }

      dragOffsetWorld = 0;
      requestSceneRender();
      window.setTimeout(() => {
        isHorizontalSwipe = false;
      }, 60);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: true });
    renderer.domElement.addEventListener('touchend', onTouchEnd, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const setup = getCamSetup(w, h);
      cameraSetup = setup;
      mobileViewport = w <= MOBILE_BREAKPOINT;
      camera.fov = setup.fov;
      camera.aspect = w / h;
      camera.position.set(setup.x, setup.y, setup.z);
      lookTarget.set(setup.lookX, setup.lookY, 0.16);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileViewport ? 1.25 : 2));
      renderer.shadowMap.enabled = !mobileViewport;
      keyLight.castShadow = !mobileViewport;
      renderer.setSize(w, h);
      requestSceneRender();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animId = 0;
    let lastTime = performance.now();
    let lastFrameTime = 0;
    let isInViewport = false;

    const tick = (now) => {
      if (!isInViewport) {
        animId = 0;
        return;
      }
      const mobile = mobileViewport;
      if (mobile && now - lastFrameTime < 1000 / 30) {
        animId = requestAnimationFrame(tick);
        return;
      }
      lastFrameTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const setup = cameraSetup;
      const activeX = mobile ? DRESSES[mobileIndexRef.current].x : setup.x;
      const targetCamX = activeX + (mobile ? dragOffsetWorld : 0);
      const targetLookX = (mobile ? activeX : setup.lookX) + (mobile ? dragOffsetWorld : 0);

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, dt * 7);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, setup.y, dt * 7);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, setup.z, dt * 7);
      lookTarget.x = THREE.MathUtils.lerp(lookTarget.x, targetLookX, dt * 7);
      lookTarget.y = THREE.MathUtils.lerp(lookTarget.y, setup.lookY, dt * 7);
      camera.lookAt(lookTarget);
      let needsAnimation =
        Math.abs(camera.position.x - targetCamX) > 0.001 ||
        Math.abs(camera.position.y - setup.y) > 0.001 ||
        Math.abs(camera.position.z - setup.z) > 0.001 ||
        Math.abs(lookTarget.x - targetLookX) > 0.001 ||
        Math.abs(lookTarget.y - setup.lookY) > 0.001;

      const activeIndex = mobile
        ? mobileIndexRef.current
        : pointerInCanvas
          ? hoveredIndex
          : -1;

      for (const d of dressEntries) {
        if (mobile && d.index !== activeIndex && d.progress <= 0) continue;
        if (mobile && activeIndex === d.index && !d.texturesRequested) {
          requestDressTextures(d);
        }
        const target = activeIndex === d.index ? 1 : 0;

        const step = 1.15 * dt;
        if (d.progress < target) {
          d.progress = Math.min(target, d.progress + step);
        } else if (d.progress > target) {
          d.progress = Math.max(target, d.progress - step);
        }
        if (Math.abs(d.progress - target) > 0.001) needsAnimation = true;

        const p = d.progress;
        const smoothP = p * p * (3 - 2 * p);

        d.root.position.z = ROD_Z + smoothP * 0.12;
        const mobileDressScale = mobile && d.index === 3 ? 0.88 : 1;
        const s = mobileDressScale * (1 + smoothP * (mobile ? 0.04 : 0.07));
        d.root.scale.set(s, s, s);
        d.frontMesh.renderOrder = activeIndex === d.index ? 10 : 0;

        d.sideMesh.rotation.y = d.restY + smoothP * 0.78;
        d.frontMesh.rotation.y = (1 - smoothP) * -0.78;

        const sideOpacity = THREE.MathUtils.clamp(1 - smoothP * 2.2, 0, 1);
        const frontOpacity = THREE.MathUtils.clamp((smoothP - 0.36) * 2.1, 0, 1);

        d.sideMat.opacity = sideOpacity;
        d.sideMat.depthWrite = sideOpacity > 0.85;
        d.sideMesh.visible = d.texturesLoaded && sideOpacity > 0.01;

        d.frontMat.opacity = frontOpacity;
        d.frontMat.depthWrite = frontOpacity > 0.85;
        d.frontMesh.visible = d.texturesLoaded && frontOpacity > 0.01;

        const dim = activeIndex !== -1 && activeIndex !== d.index ? 0.86 : 1;
        d.sideMat.color.setScalar(dim);
        d.frontMat.color.setScalar(dim);
      }

      renderer.render(scene, camera);
      animId = needsAnimation ? requestAnimationFrame(tick) : 0;
    };

    requestSceneRender = () => {
      if (!isInViewport || animId) return;
      lastTime = performance.now();
      lastFrameTime = 0;
      animId = requestAnimationFrame(tick);
    };
    requestSceneRenderRef.current = requestSceneRender;

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isInViewport = entry.isIntersecting;
      if (isInViewport && !animId) {
        requestSceneRender();
      } else if (!isInViewport && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    }, { rootMargin: '100px 0px' });
    visibilityObserver.observe(container);

    return () => {
      requestSceneRenderRef.current = null;
      cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      renderer.domElement.removeEventListener('touchmove', onTouchMove);
      renderer.domElement.removeEventListener('touchend', onTouchEnd);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    requestSceneRenderRef.current?.();
  }, [mobileIndex]);

  const currentMobileDress = DRESSES[mobileIndex];

  return (
    <div className="home-flow">
      <section
        id="home-section"
        className="home-stage"
        aria-label="Interactive 3D Steel Hanging Bar"
      >
        <div
          ref={mountRef}
          className="rack-3d-canvas"
          role="img"
          aria-label="Single brushed steel hanging bar holding 6 3D dresses"
        />

        {/* Mobile-only swipe controls & indicator overlay */}
        <div className="mobile-rack-controls" aria-label="Swipe between 6 dresses">
          <div className="mobile-rack-info">
            <span className="mobile-rack-title">{currentMobileDress.name}</span>
            <span className="mobile-rack-hint">Swipe left/right &bull; Tap dress for details</span>
          </div>

          <div className="mobile-rack-nav">
            <button
              type="button"
              className="mobile-rack-arrow"
              onClick={() => stepMobile(-1)}
              disabled={mobileIndex === 0}
              aria-label="Previous dress"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="mobile-rack-dots" role="tablist" aria-label="Select dress">
              {DRESSES.map((dress, idx) => (
                <button
                  key={dress.slug}
                  type="button"
                  role="tab"
                  aria-selected={mobileIndex === idx}
                  aria-label={`View ${dress.name}`}
                  className={`mobile-rack-dot ${mobileIndex === idx ? 'mobile-rack-dot--active' : ''}`}
                  onClick={() => setMobileIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="mobile-rack-arrow"
              onClick={() => stepMobile(1)}
              disabled={mobileIndex === DRESSES.length - 1}
              aria-label="Next dress"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <Products embedded />
      <TrendingProducts embedded />
      <Testimonials embedded />
    </div>
  );
}
