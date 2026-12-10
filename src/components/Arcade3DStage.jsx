import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const THEME_COLORS = {
  hospital: 0xef4444,
  twins: 0x0ea5e9,
  lego: 0xf59e0b,
  traps: 0xec4899,
  balloons: 0x10b981,
  rocket: 0x6366f1,
  hero: 0x8b5cf6
};

export default function Arcade3DStage({ activeGame = 'hospital', mood = 'idle', streak = 0 }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ mood, streak, activeGame, burstTime: 0 });

  useEffect(() => {
    const prevMood = stateRef.current.mood;
    stateRef.current.mood = mood;
    stateRef.current.streak = streak;
    stateRef.current.activeGame = activeGame;
    if (mood === 'win' && prevMood !== 'win') {
      stateRef.current.burstTime = 1.0;
    }
  }, [mood, streak, activeGame]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 640;
    const height = 160;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 6.4);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 1.4, 18);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Central hero crystal (OKE / Cloud Gem)
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: THEME_COLORS[activeGame] || 0x6366f1,
      roughness: 0.25,
      metalness: 0.18,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Orbiting toy shapes (Docker Cube, Vault Torus, Streaming Sphere, Serverless Cone)
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const cubeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.68, 0.68),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, flatShading: true })
    );
    cubeMesh.position.set(-2.6, 0.35, 0);
    orbitGroup.add(cubeMesh);

    const torusMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.17, 10, 20),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.2 })
    );
    torusMesh.position.set(2.6, -0.2, 0.2);
    orbitGroup.add(torusMesh);

    const coneMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 0.85, 6),
      new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.3, flatShading: true })
    );
    coneMesh.position.set(-1.5, -0.7, 1.1);
    orbitGroup.add(coneMesh);

    const sphereMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.46, 0),
      new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.28, flatShading: true })
    );
    sphereMesh.position.set(1.55, 0.72, -0.6);
    orbitGroup.add(sphereMesh);

    // Floating star particles
    const starCount = 48;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xf59e0b,
      size: 0.14,
      transparent: true,
      opacity: 0.85
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const onResize = () => {
      const w = container.clientWidth || 640;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let t = 0;

    const renderFrame = () => {
      const { mood: curMood, streak: curStreak, activeGame: curGame, burstTime } = stateRef.current;
      const targetColor = new THREE.Color(
        curMood === 'wrong'
          ? 0xf43f5e
          : curMood === 'win'
            ? 0x10b981
            : THEME_COLORS[curGame] || 0x6366f1
      );
      coreMat.color.lerp(targetColor, 0.1);

      if (!prefersReduced) {
        const speed = curMood === 'win' ? 0.045 : curStreak >= 3 ? 0.025 : 0.012;
        t += speed;

        coreMesh.rotation.y += speed * 1.4;
        coreMesh.rotation.x = Math.sin(t) * 0.25;

        if (burstTime > 0) {
          const bounce = 1 + Math.sin(burstTime * Math.PI) * 0.34;
          coreMesh.scale.set(bounce, bounce, bounce);
          stateRef.current.burstTime = Math.max(0, burstTime - 0.04);
        } else if (curMood === 'wrong') {
          coreMesh.position.x = Math.sin(t * 14) * 0.18;
          coreMesh.scale.set(0.92, 0.92, 0.92);
        } else {
          coreMesh.position.x *= 0.85;
          coreMesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
        }

        orbitGroup.rotation.y = Math.sin(t * 0.6) * 0.45;
        cubeMesh.rotation.x += 0.015;
        cubeMesh.rotation.y += 0.018;
        cubeMesh.position.y = 0.35 + Math.sin(t * 1.6) * 0.25;

        torusMesh.rotation.x += 0.02;
        torusMesh.rotation.y += 0.014;
        torusMesh.position.y = -0.2 + Math.cos(t * 1.5) * 0.25;

        coneMesh.rotation.z += 0.018;
        sphereMesh.rotation.y -= 0.02;
        stars.rotation.y += 0.003;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
      coreGeo.dispose();
      coreMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      orbitGroup.children.forEach((child) => {
        child.geometry?.dispose();
        child.material?.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className="arcade-3d-wrap" aria-hidden="true">
      <div ref={mountRef} className="arcade-3d-canvas" />
      <div className="arcade-3d-overlay">
        <span className="arcade-3d-pill">
          {mood === 'win'
            ? '✨ ¡3D Turbo Acierto!'
            : mood === 'wrong'
              ? '🛠️ ¡Ajustando motores!'
              : streak >= 3
                ? `🔥 ¡Modo Turbo Racha ${streak}x!`
                : '🧊 Mundo 3D OCI (Three.js)'}
        </span>
      </div>
    </div>
  );
}
