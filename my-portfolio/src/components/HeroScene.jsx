import { useEffect, useRef } from "react";
import * as THREE from "three";

function HeroScene({ anchorRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // No WebGL: the hero still works without the 3D effect
    }

    const isSmall = window.matchMedia("(max-width: 640px)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 10;

    const brandMaterial = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.45 });
    const accentMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.7 });
    const dotMaterial = new THREE.PointsMaterial({ size: 0.05, transparent: true, opacity: 0.75 });

    // Wireframe shape (radius 1, scaled to match the photo)
    const orbit = new THREE.Group();
    const ico = new THREE.IcosahedronGeometry(1, 1);
    const edges = new THREE.EdgesGeometry(ico);
    const shape = new THREE.LineSegments(edges, brandMaterial);
    orbit.add(shape);

    // Two rings, each with a small ball travelling on it
    const ringGeometry = new THREE.TorusGeometry(1.15, 0.004, 8, 120);
    const ballGeometry = new THREE.SphereGeometry(0.035, 16, 16);
    const rings = [
      [1.2, 0.3],
      [1.9, -0.5],
    ].map(([tiltX, tiltY]) => {
      const tilt = new THREE.Group();
      tilt.rotation.set(tiltX, tiltY, 0);
      const spin = new THREE.Group();
      const ball = new THREE.Mesh(ballGeometry, accentMaterial);
      ball.position.x = 1.15;
      spin.add(ball);
      tilt.add(new THREE.Mesh(ringGeometry, accentMaterial), spin);
      orbit.add(tilt);
      return spin;
    });
    scene.add(orbit);

    // Background particles (fewer on phones)
    const count = isSmall ? 250 : 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dots = new THREE.Points(dotGeometry, dotMaterial);
    scene.add(dots);

    // Read colors from index.css so dark and light mode both work
    const applyColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const brand = styles.getPropertyValue("--c-brand").trim();
      const accent = styles.getPropertyValue("--c-accent").trim();
      brandMaterial.color.set(brand);
      accentMaterial.color.set(accent);
      dotMaterial.color.set(accent);
    };

    const mouse = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      mouse.x = event.clientX / window.innerWidth - 0.5;
      mouse.y = event.clientY / window.innerHeight - 0.5;
    };

    let time = 0;
    const draw = () => {
      // Keep the shape centred on the profile photo
      const box = mount.getBoundingClientRect();
      const anchor = anchorRef.current?.getBoundingClientRect();
      if (anchor && box.height) {
        const unit =
          (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z) /
          box.height;
        orbit.position.x = (anchor.left + anchor.width / 2 - box.left - box.width / 2) * unit;
        orbit.position.y = -(anchor.top + anchor.height / 2 - box.top - box.height / 2) * unit;
        orbit.scale.setScalar(anchor.width * 0.72 * unit);
      }

      shape.rotation.set(time * 0.12 + mouse.y * 0.5, time * 0.18 + mouse.x * 0.5, 0);
      rings[0].rotation.z = time * 0.7;
      rings[1].rotation.z = -time * 0.5;
      dots.rotation.y += (mouse.x * 0.25 - dots.rotation.y) * 0.04;
      dots.rotation.x += (mouse.y * 0.18 - dots.rotation.x) * 0.04;
      renderer.render(scene, camera);
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = mount;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw();
    };

    applyColors();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const themeObserver = new MutationObserver(() => {
      applyColors();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Animate only while the hero is on screen, to save battery
    let last = 0;
    const animate = (now) => {
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      draw();
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(entry.isIntersecting && !reduceMotion ? animate : null);
    });
    visibilityObserver.observe(mount);
    if (!reduceMotion) window.addEventListener("pointermove", onPointerMove);

    return () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      [ico, edges, ringGeometry, ballGeometry, dotGeometry].forEach((item) => item.dispose());
      [brandMaterial, accentMaterial, dotMaterial].forEach((item) => item.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [anchorRef]);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}

export default HeroScene;