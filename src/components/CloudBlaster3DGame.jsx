import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Crosshair, Heart, Play, RotateCcw, Zap } from 'lucide-react';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

const BLASTER_WAVES = [
  {
    prompt: '🚨 ¡Alarma! Pod en OKE con `ImagePullBackOff` en repo privado OCIR. ¡Dispara a la cura!',
    correct: 'imagePullSecrets',
    targets: ['imagePullSecrets', 'Flannel CNI', 'CORS Policy', 'Audit Logs'],
    why: 'Los repos privados en OCIR requieren un Secret `docker-registry` con Auth Token en `imagePullSecrets`.'
  },
  {
    prompt: '🔐 ¿Qué permiso IAM exacto necesita Functions para leer el valor de un secreto en OCI Vault?',
    correct: 'read secret-bundles',
    targets: ['read secrets', 'read secret-bundles', 'inspect vault', 'use buckets'],
    why: '`read secrets` solo lee metadata; el valor real exige `read secret-bundles`.'
  },
  {
    prompt: '⚡ Comando único de Fn CLI que construye, sube a OCIR y despliega una OCI Function:',
    correct: 'fn deploy --app',
    targets: ['fn init', 'fn deploy --app', 'kubectl apply', 'docker login'],
    why: '`fn deploy --app <APP>` automatiza build + push a OCIR + registro en OCI Functions.'
  },
  {
    prompt: '💥 Imagen ARM64 desplegada en Worker Nodes AMD64 de OKE. ¿Qué error dispara?',
    correct: 'Exec format error',
    targets: ['ImagePullBackOff', 'Exec format error', 'HTTP 429', 'Pending'],
    why: 'La imagen se descarga bien pero el binario ARM64 falla al ejecutarse en CPU AMD64 (`Exec format error`).'
  },
  {
    prompt: '🧠 ¿Cómo le das MÁS CPU a una OCI Function que tarda mucho calculando?',
    correct: 'Subir Memoria RAM',
    targets: ['Subir Memoria RAM', 'Subir Timeout', 'Usar Base64', 'Activar CORS'],
    why: 'En OCI Functions la CPU escala proporcionalmente junto con la memoria RAM asignada.'
  },
  {
    prompt: '🎟️ ¿Qué función de API Gateway da cuotas distintas por cliente (Plan Gratis vs Plan Oro)?',
    correct: 'Usage Plans',
    targets: ['Stock Response', 'Usage Plans', 'Audit Logs', 'Flannel'],
    why: 'API Gateway Usage Plans asigna cuotas y límites por suscriptor/API Key.'
  },
  {
    prompt: '🏰 ¿Qué tipo de OCI Vault te da una partición HSM física dedicada solo para tu empresa?',
    correct: 'Virtual Private Vault',
    targets: ['Default Vault', 'Virtual Private Vault', 'Object Storage', 'ConfigMap'],
    why: 'Virtual Private Vault garantiza aislamiento físico en una partición HSM de un solo inquilino.'
  },
  {
    prompt: '🔔 Subes archivos a Object Storage pero OCI Events no dispara tu Function. ¿Qué falta activar?',
    correct: 'Emit Object Events',
    targets: ['Emit Object Events', 'NAT Gateway', 'Cluster Autoscaler', 'mTLS'],
    why: 'Debes activar "Emit Object Events" en el bucket para que emita eventos `ObjectCreate`.'
  },
  {
    prompt: '🔄 Pod en `CrashLoopBackOff`. ¿Qué comando muestra el error justo antes de reiniciarse?',
    correct: 'kubectl logs --previous',
    targets: ['kubectl logs --previous', 'fn list apps', 'docker pull', 'oci iam list'],
    why: '`kubectl logs <pod> --previous` recupera la salida del contenedor anterior antes del crash.'
  },
  {
    prompt: '🔑 ¿Qué tipo de llave en OCI Vault necesitas para firmar imágenes de OCIR?',
    correct: 'Llave Asimétrica (RSA)',
    targets: ['Llave Simétrica AES', 'Llave Asimétrica (RSA)', 'Auth Token', 'Base64'],
    why: 'La firma criptográfica de imágenes (Image Signing) requiere llaves asimétricas RSA o ECDSA.'
  }
];

const TARGET_POSITIONS = [
  [-2.8, 1.85, -3.5],
  [2.8, 1.85, -3.5],
  [-2.6, -0.55, -2.8],
  [2.6, -0.55, -2.8]
];

const TARGET_COLORS = ['#38bdf8', '#f59e0b', '#ec4899', '#10b981'];

function createAsteroidLabel(text, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 40px Fredoka, Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const words = text.split(' ');
  if (words.length >= 2 && text.length > 14) {
    const mid = Math.ceil(words.length / 2);
    ctx.fillText(words.slice(0, mid).join(' '), canvas.width / 2, 64);
    ctx.fillText(words.slice(mid).join(' '), canvas.width / 2, 118);
  } else {
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function CloudBlaster3DGame({ onScoreEarned }) {
  const mountRef = useRef(null);
  const [phase, setPhase] = useState('ready'); // ready | playing | over
  const [waves, setWaves] = useState(() =>
    [...BLASTER_WAVES].sort(() => Math.random() - 0.5).slice(0, 8)
  );
  const [waveIdx, setWaveIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [feedback, setFeedback] = useState(null);

  const engineRef = useRef({
    phase: 'ready',
    waves,
    waveIdx: 0,
    score: 0,
    streak: 0,
    hearts: 3,
    locked: false,
    shake: 0,
    spawnWave: null,
    fireLaserAt: null
  });

  const startGame = useCallback(() => {
    const fresh = [...BLASTER_WAVES].sort(() => Math.random() - 0.5).slice(0, 8);
    setWaves(fresh);
    setWaveIdx(0);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setFeedback(null);
    setPhase('playing');

    const eng = engineRef.current;
    eng.waves = fresh;
    eng.waveIdx = 0;
    eng.score = 0;
    eng.streak = 0;
    eng.hearts = 3;
    eng.locked = false;
    eng.phase = 'playing';
    eng.spawnWave?.(fresh[0]);
  }, []);

  const handleShootLabel = useCallback(
    (label, worldPos) => {
      const eng = engineRef.current;
      if (eng.phase !== 'playing' || eng.locked) return;
      const curWave = eng.waves[eng.waveIdx];
      const isHit = label === curWave.correct;

      eng.fireLaserAt?.(worldPos, isHit);

      if (isHit) {
        eng.locked = true;
        eng.streak += 1;
        eng.score += 35 + eng.streak * 5;
        setScore(eng.score);
        setStreak(eng.streak);
        setFeedback({ ok: true, text: `💥 ¡IMPACTO DIRECTO! ${curWave.why}` });
        fireMiniConfetti();

        setTimeout(() => {
          eng.locked = false;
          if (eng.waveIdx + 1 >= eng.waves.length) {
            eng.phase = 'over';
            setPhase('over');
            onScoreEarned?.(eng.score);
            fireBigCelebration();
          } else {
            eng.waveIdx += 1;
            setWaveIdx(eng.waveIdx);
            eng.spawnWave?.(eng.waves[eng.waveIdx]);
          }
        }, 1250);
      } else {
        eng.streak = 0;
        eng.hearts -= 1;
        eng.shake = 0.4;
        setStreak(0);
        setHearts(eng.hearts);
        setFeedback({
          ok: false,
          text: `🛡️ El rayo rebotó en "${label}". ¡Apunta al asteroide correcto!`
        });

        if (eng.hearts <= 0) {
          eng.phase = 'over';
          setPhase('over');
          onScoreEarned?.(eng.score);
        }
      }
    },
    [onScoreEarned]
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = 370;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d24);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 6.8);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const dir = new THREE.DirectionalLight(0x93c5fd, 1.3);
    dir.position.set(5, 8, 6);
    scene.add(dir);

    // Background stars
    const starCount = 150;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 30;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      starPos[i * 3 + 2] = -Math.random() * 25 - 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.14 })
    );
    scene.add(stars);

    // 3D Laser Turret at bottom center
    const turret = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.9, 0.55, 10),
      new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.3, metalness: 0.35 })
    );
    turret.add(base);

    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.22, 1.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3 })
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.35, -0.55);
    turret.add(barrel);

    turret.position.set(0, -2.35, 2.2);
    scene.add(turret);

    // 3D Laser Beam
    let laserTimer = 0;
    const laserMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0 });
    const laserBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1, 8), laserMat);
    scene.add(laserBeam);

    // Explosion particles
    const expCount = 42;
    const expPos = new Float32Array(expCount * 3);
    const expVel = [];
    for (let i = 0; i < expCount; i++) {
      expVel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.26,
          (Math.random() - 0.5) * 0.26,
          (Math.random() - 0.5) * 0.26
        )
      );
    }
    const expGeo = new THREE.BufferGeometry();
    expGeo.setAttribute('position', new THREE.BufferAttribute(expPos, 3));
    const expMat = new THREE.PointsMaterial({
      color: 0xfde047,
      size: 0.28,
      transparent: true,
      opacity: 0
    });
    const explosion = new THREE.Points(expGeo, expMat);
    scene.add(explosion);
    let expTimer = 0;

    // Targets group
    const targetsGroup = new THREE.Group();
    scene.add(targetsGroup);
    const hitMeshes = [];
    const targetNodes = [];

    const clearTargets = () => {
      hitMeshes.length = 0;
      targetNodes.length = 0;
      while (targetsGroup.children.length > 0) {
        const obj = targetsGroup.children.pop();
        obj.traverse((c) => {
          if (c.geometry) c.geometry.dispose();
          if (c.material) {
            if (c.material.map) c.material.map.dispose();
            c.material.dispose();
          }
        });
      }
    };

    const spawnWave = (wave) => {
      clearTargets();
      if (!wave) return;

      const shuffled = [...wave.targets].sort(() => Math.random() - 0.5);
      shuffled.forEach((label, i) => {
        const group = new THREE.Group();
        const accent = TARGET_COLORS[i % TARGET_COLORS.length];
        const [bx, by, bz] = TARGET_POSITIONS[i];

        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.68, 0),
          new THREE.MeshStandardMaterial({
            color: accent,
            roughness: 0.35,
            metalness: 0.2,
            flatShading: true
          })
        );
        rock.userData = { label, group };
        hitMeshes.push(rock);
        group.add(rock);

        const tex = createAsteroidLabel(label, accent);
        const plaque = new THREE.Mesh(
          new THREE.PlaneGeometry(2.35, 0.82),
          new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
        );
        plaque.position.set(0, 0.98, 0.25);
        plaque.userData = { label, group };
        hitMeshes.push(plaque);
        group.add(plaque);

        group.position.set(bx, by, bz);
        group.userData = { baseX: bx, baseY: by, phase: i * 1.4, rock, label };
        targetsGroup.add(group);
        targetNodes.push(group);
      });
    };

    const fireLaserAt = (targetVec, isHit) => {
      const start = new THREE.Vector3(0, -1.95, 1.8);
      const end = targetVec ? targetVec.clone() : new THREE.Vector3(0, 1, -3);
      const dist = start.distanceTo(end);

      laserBeam.scale.set(1, dist, 1);
      laserBeam.position.copy(start).lerp(end, 0.5);
      laserBeam.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        end.clone().sub(start).normalize()
      );
      laserMat.color.set(isHit ? 0x34d399 : 0xf43f5e);
      laserMat.opacity = 1;
      laserTimer = 1.0;

      if (isHit) {
        const attr = expGeo.getAttribute('position');
        for (let i = 0; i < expCount; i++) {
          attr.setXYZ(i, end.x, end.y, end.z);
        }
        attr.needsUpdate = true;
        expMat.opacity = 1;
        expTimer = 1.0;
      }
    };

    engineRef.current.spawnWave = spawnWave;
    engineRef.current.fireLaserAt = fireLaserAt;
    spawnWave(engineRef.current.waves[0]);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      turret.rotation.y = -nx * 0.75;
      turret.rotation.x = ny * 0.35;
    };

    const onPointerDown = (e) => {
      if (engineRef.current.phase !== 'playing' || engineRef.current.locked) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const { label, group } = hits[0].object.userData;
        const pos = new THREE.Vector3();
        group.getWorldPosition(pos);
        handleShootLabel(label, pos);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const onResize = () => {
      const w = container.clientWidth || 720;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let t = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.025;
      stars.rotation.z += 0.0008;

      targetNodes.forEach((g) => {
        const { baseX, baseY, phase: ph, rock } = g.userData;
        g.position.x = baseX + Math.sin(t + ph) * 0.25;
        g.position.y = baseY + Math.cos(t * 1.2 + ph) * 0.2;
        rock.rotation.x += 0.015;
        rock.rotation.y += 0.02;
      });

      if (laserTimer > 0) {
        laserTimer = Math.max(0, laserTimer - 0.08);
        laserMat.opacity = laserTimer;
      }

      if (expTimer > 0) {
        const attr = expGeo.getAttribute('position');
        for (let i = 0; i < expCount; i++) {
          attr.setXYZ(
            i,
            attr.getX(i) + expVel[i].x,
            attr.getY(i) + expVel[i].y,
            attr.getZ(i) + expVel[i].z
          );
        }
        attr.needsUpdate = true;
        expTimer = Math.max(0, expTimer - 0.035);
        expMat.opacity = expTimer;
      }

      if (engineRef.current.shake > 0.01) {
        camera.position.x = (Math.random() - 0.5) * engineRef.current.shake;
        engineRef.current.shake *= 0.85;
      } else {
        camera.position.x = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      clearTargets();
      starGeo.dispose();
      expGeo.dispose();
      expMat.dispose();
      laserMat.dispose();
      renderer.dispose();
    };
  }, [handleShootLabel]);

  const curWave = waves[waveIdx];

  return (
    <div className="runner3d-card">
      <div className="arcade-stats-bar">
        <span>
          <Crosshair size={16} aria-hidden="true" /> Oleada <strong>{waveIdx + 1}</strong>/
          {waves.length}
        </span>
        <span className="hearts-bar" aria-label={`Escudos: ${hearts}`}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart
              key={i}
              size={18}
              fill={i < hearts ? '#e11d48' : 'none'}
              color={i < hearts ? '#e11d48' : '#cbd5e1'}
              aria-hidden="true"
            />
          ))}
        </span>
        <span>
          Puntos: <strong>{score}</strong>
        </span>
        <span className="streak-pill">
          <Zap size={15} aria-hidden="true" /> Racha: {streak}x
        </span>
      </div>

      {curWave && phase !== 'over' && (
        <div className="runner3d-mission-banner">
          <span className="runner3d-mission-kicker">
            🎯 Apunta y haz clic directamente sobre el asteroide 3D correcto para disparar el láser:
          </span>
          <p className="runner3d-mission-text">{curWave.prompt}</p>
        </div>
      )}

      <div className="runner3d-stage-wrap">
        <div ref={mountRef} className="runner3d-canvas" />

        {phase === 'ready' && (
          <div className="runner3d-overlay">
            <h3>🎯 Cañón Láser 3D: Defiende tu Nube</h3>
            <p>
              Mueve el ratón (o toca en pantalla) para apuntar el cañón 3D y dispara tu rayo láser
              al asteroide que tiene la respuesta correcta de 1Z0-1084-26.
            </p>
            <button type="button" className="btn-mock-exam" onClick={startGame}>
              <Play size={18} aria-hidden="true" />
              <span>¡Encender Cañón 3D!</span>
            </button>
          </div>
        )}

        {phase === 'over' && (
          <div className="runner3d-overlay">
            <div className="result-trophy" aria-hidden="true">
              {hearts > 0 ? '🎯🏆' : '💥🛡️'}
            </div>
            <h3>
              {hearts > 0 ? '¡Nube Defendida con Éxito!' : '¡Escudos agotados! Intenta otra vez'}
            </h3>
            <p>
              Puntaje final: <strong>{score} puntos</strong>
            </p>
            <button type="button" className="btn-mock-exam" onClick={startGame}>
              <RotateCcw size={18} aria-hidden="true" />
              <span>Nueva batalla láser 3D</span>
            </button>
          </div>
        )}
      </div>

      {feedback && (
        <div className={`runner3d-feedback ${feedback.ok ? 'ok' : 'fail'}`}>{feedback.text}</div>
      )}
    </div>
  );
}
