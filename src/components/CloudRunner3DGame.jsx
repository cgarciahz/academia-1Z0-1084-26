import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Heart, Play, Pause, RotateCcw, ArrowLeft, ArrowRight, Trophy, Zap } from 'lucide-react';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

const FLIGHT_MISSIONS = [
  {
    prompt: '🔐 ¿Dónde guardas contraseñas de BD sin escribirlas en el código?',
    correct: 'OCI Vault',
    gates: ['OCIR', 'OCI Vault', 'OCI Queue'],
    why: 'OCI Vault guarda tus secretos cifrados con KMS y los lees con Resource Principal.'
  },
  {
    prompt: '🌊 Millones de datos IoT por segundo compatibles con Apache Kafka:',
    correct: 'OCI Streaming',
    gates: ['OCI Streaming', 'OCI Queue', 'OCI Vault'],
    why: 'OCI Streaming es el río gigante compatible con Kafka, particiones y Cursors.'
  },
  {
    prompt: '📬 Fila de tareas 1 a 1 con Visibility Timeout y Dead-Letter Queue (DLQ):',
    correct: 'OCI Queue',
    gates: ['OCI Events', 'OCI Queue', 'OCI APM'],
    why: 'OCI Queue maneja ACK individual, Visibility Timeout y DLQ.'
  },
  {
    prompt: '🔥 ¿Cómo eliminas los Cold Starts en una OCI Function crítica?',
    correct: 'Provisioned Concurrency',
    gates: ['Flannel CNI', 'Audit Logs', 'Provisioned Concurrency'],
    why: 'Provisioned Concurrency mantiene instancias calientes listas al instante.'
  },
  {
    prompt: '🛣️ IP real de tu VCN para cada Pod en OKE + NSGs por Pod individual:',
    correct: 'VCN-Native',
    gates: ['VCN-Native', 'Flannel Overlay', 'NAT Gateway'],
    why: 'VCN-Native Pod Networking asigna IPs reales de VCN a cada Pod.'
  },
  {
    prompt: '🧑‍🤝‍🧑 Varios Pods en distintos nodos escribiendo la misma carpeta (RWX):',
    correct: 'File Storage (FSS)',
    gates: ['Block Volume', 'File Storage (FSS)', 'OCIR'],
    why: 'ReadWriteMany (RWX) en OKE siempre usa OCI File Storage (FSS).'
  },
  {
    prompt: '🚪 Salida a internet de una sola vía para apps en subnet privada:',
    correct: 'NAT Gateway',
    gates: ['NAT Gateway', 'Internet Gateway', 'API Gateway'],
    why: 'NAT Gateway deja salir a internet sin permitir conexiones entrantes.'
  },
  {
    prompt: '🚇 Túnel privado hacia Object Storage sin pasar nunca por internet:',
    correct: 'Service Gateway',
    gates: ['NAT Gateway', 'Service Gateway', 'Ingress'],
    why: 'Service Gateway conecta directo a servicios OCI por la red privada de Oracle.'
  },
  {
    prompt: '🧵 Rastrear latencia (Traces y Spans OpenTelemetry) entre 5 microservicios:',
    correct: 'OCI APM',
    gates: ['OCI APM', 'OCI Queue', 'OCI Vault'],
    why: 'OCI APM hace Distributed Tracing extremo a extremo con OpenTelemetry.'
  },
  {
    prompt: '🔀 Archivar logs de OCI Logging hacia Object Storage sin servidores:',
    correct: 'Service Connector Hub',
    gates: ['Cluster Autoscaler', 'Service Connector Hub', 'OCI Bastion'],
    why: 'Service Connector Hub mueve logs y streams automáticamente entre servicios.'
  },
  {
    prompt: '🎟️ Permiso IAM granular solo para UN Pod específico en OKE:',
    correct: 'Workload Identity',
    gates: ['Workload Identity', 'Auth Token', 'Base64 YAML'],
    why: 'OKE Workload Identity da identidad IAM a un ServiceAccount/Pod individual.'
  },
  {
    prompt: '🏪 Almacén privado de imágenes Docker en OCI (usa Auth Token):',
    correct: 'OCIR',
    gates: ['OCI Vault', 'OKE', 'OCIR'],
    why: 'OCIR (OCI Registry) guarda tus imágenes Docker y usa Auth Tokens para login.'
  }
];

const LANE_X = [-2.5, 0, 2.5];

function makeSignTexture(label, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  // Rounded glowing sign background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px Fredoka, Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Wrap text nicely if long
  const words = label.split(' ');
  if (words.length >= 2 && label.length > 14) {
    const mid = Math.ceil(words.length / 2);
    const line1 = words.slice(0, mid).join(' ');
    const line2 = words.slice(mid).join(' ');
    ctx.fillText(line1, canvas.width / 2, 72);
    ctx.fillText(line2, canvas.width / 2, 128);
  } else {
    ctx.fillText(label, canvas.width / 2, canvas.height / 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function CloudRunner3DGame({ onScoreEarned }) {
  const canvasWrapRef = useRef(null);

  const [gameState, setGameState] = useState('ready'); // ready | playing | paused | over
  const [missions, setMissions] = useState(() =>
    [...FLIGHT_MISSIONS].sort(() => Math.random() - 0.5).slice(0, 10)
  );
  const [missionIdx, setMissionIdx] = useState(0);
  const [lane, setLane] = useState(1); // 0=left, 1=center, 2=right
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [banner, setBanner] = useState(null);

  const engineRef = useRef({
    gameState: 'ready',
    lane: 1,
    missionIdx: 0,
    missions,
    gateZ: -26,
    speed: 0.145,
    shake: 0,
    roll: 0,
    burstTimer: 0,
    score: 0,
    streak: 0,
    hearts: 3,
    rebuildGates: null
  });

  useEffect(() => {
    engineRef.current.gameState = gameState;
  }, [gameState]);

  useEffect(() => {
    engineRef.current.lane = lane;
  }, [lane]);

  const moveLane = useCallback((dir) => {
    setLane((prev) => {
      const next = Math.max(0, Math.min(2, prev + dir));
      engineRef.current.lane = next;
      return next;
    });
  }, []);

  const selectLane = useCallback((targetLane) => {
    setLane(targetLane);
    engineRef.current.lane = targetLane;
  }, []);

  const startFlight = useCallback(() => {
    const fresh = [...FLIGHT_MISSIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    setMissions(fresh);
    setMissionIdx(0);
    setLane(1);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setBanner(null);
    setGameState('playing');

    const eng = engineRef.current;
    eng.missions = fresh;
    eng.missionIdx = 0;
    eng.lane = 1;
    eng.score = 0;
    eng.streak = 0;
    eng.hearts = 3;
    eng.gateZ = -26;
    eng.speed = 0.145;
    eng.shake = 0;
    eng.roll = 0;
    eng.gameState = 'playing';
    eng.rebuildGates?.(fresh[0]);
  }, []);

  // Keyboard controls (ArrowLeft / ArrowRight / A / D)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (engineRef.current.gameState !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveLane(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveLane]);

  // Main Three.js 3D Engine
  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = 370;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1026);
    scene.fog = new THREE.Fog(0x0b1026, 16, 48);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 100);
    camera.position.set(0, 3.3, 6.4);
    camera.lookAt(0, 0.7, -8);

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

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const sun = new THREE.DirectionalLight(0x93c5fd, 1.3);
    sun.position.set(4, 10, 6);
    scene.add(sun);
    const shipGlow = new THREE.PointLight(0x38bdf8, 2.2, 12);
    shipGlow.position.set(0, 1.2, 1.8);
    scene.add(shipGlow);

    // 3-Lane Cyber Cloud Highway
    const trackGeo = new THREE.PlaneGeometry(8.8, 70);
    const trackMat = new THREE.MeshStandardMaterial({
      color: 0x1e1b4b,
      roughness: 0.75,
      metalness: 0.2
    });
    const track = new THREE.Mesh(trackGeo, trackMat);
    track.rotation.x = -Math.PI / 2;
    track.position.set(0, 0, -24);
    scene.add(track);

    // Glowing lane dividers
    const dividerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    [-3.75, -1.25, 1.25, 3.75].forEach((x) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 70), dividerMat);
      strip.position.set(x, 0.02, -24);
      scene.add(strip);
    });

    // Moving speed stripes
    const stripeGroup = new THREE.Group();
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0x6366f1 });
    for (let z = 4; z > -46; z -= 4) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.02, 0.14), stripeMat);
      bar.position.set(0, 0.015, z);
      stripeGroup.add(bar);
    }
    scene.add(stripeGroup);

    // Starfield
    const starCount = 160;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 34;
      starPos[i * 3 + 1] = Math.random() * 14 + 1.5;
      starPos[i * 3 + 2] = -Math.random() * 50 + 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.16 })
    );
    scene.add(stars);

    // Playable 3D Spaceship
    const shipGroup = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.ConeGeometry(0.48, 1.75, 8),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.35 })
    );
    body.rotation.x = -Math.PI / 2;
    shipGroup.add(body);

    const cockpit = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.45 })
    );
    cockpit.position.set(0, 0.22, -0.1);
    shipGroup.add(cockpit);

    const wingGeo = new THREE.BoxGeometry(1.75, 0.09, 0.58);
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.3 });
    const wings = new THREE.Mesh(wingGeo, wingMat);
    wings.position.set(0, -0.05, 0.28);
    shipGroup.add(wings);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.8, 6),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    flame.rotation.x = Math.PI / 2;
    flame.position.set(0, 0, 1.15);
    shipGroup.add(flame);

    shipGroup.position.set(0, 0.72, 1.8);
    scene.add(shipGroup);

    // Burst particles on correct gate
    const burstCount = 36;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = [];
    for (let i = 0; i < burstCount; i++) {
      burstVel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.25,
          Math.random() * 0.22 + 0.04,
          (Math.random() - 0.5) * 0.25
        )
      );
    }
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
    const burstMat = new THREE.PointsMaterial({
      color: 0xfde047,
      size: 0.26,
      transparent: true,
      opacity: 0
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    const triggerBurst = (x) => {
      const attr = burstGeo.getAttribute('position');
      for (let i = 0; i < burstCount; i++) {
        attr.setXYZ(i, x, 0.9, 1.4);
      }
      attr.needsUpdate = true;
      burstMat.opacity = 1;
      engineRef.current.burstTimer = 1.0;
    };

    // 3D Answer Gates Group
    const gatesGroup = new THREE.Group();
    scene.add(gatesGroup);
    const gateAccents = ['#38bdf8', '#a855f7', '#10b981'];
    const clickableMeshes = [];

    const clearGates = () => {
      clickableMeshes.length = 0;
      while (gatesGroup.children.length > 0) {
        const obj = gatesGroup.children.pop();
        obj.traverse((child) => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (child.material.map) child.material.map.dispose();
            child.material.dispose();
          }
        });
      }
    };

    const rebuildGates = (mission) => {
      clearGates();
      if (!mission) return;

      mission.gates.forEach((label, laneIdx) => {
        const gate = new THREE.Group();
        const x = LANE_X[laneIdx];
        const colorHex = gateAccents[laneIdx % 3];

        // Two glowing pillars
        const pillarGeo = new THREE.BoxGeometry(0.18, 2.3, 0.18);
        const pillarMat = new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 0.35
        });
        const leftP = new THREE.Mesh(pillarGeo, pillarMat);
        leftP.position.set(-0.98, 1.15, 0);
        const rightP = new THREE.Mesh(pillarGeo, pillarMat);
        rightP.position.set(0.98, 1.15, 0);
        gate.add(leftP, rightP);

        // Translucent energy portal
        const portal = new THREE.Mesh(
          new THREE.PlaneGeometry(1.86, 2.1),
          new THREE.MeshBasicMaterial({
            color: colorHex,
            transparent: true,
            opacity: 0.18,
            side: THREE.DoubleSide
          })
        );
        portal.position.set(0, 1.05, 0);
        portal.userData = { laneIdx };
        clickableMeshes.push(portal);
        gate.add(portal);

        // Overhead 3D signboard with crisp CanvasTexture
        const tex = makeSignTexture(label, colorHex);
        const sign = new THREE.Mesh(
          new THREE.PlaneGeometry(2.15, 0.85),
          new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
        );
        sign.position.set(0, 2.65, 0);
        sign.userData = { laneIdx };
        clickableMeshes.push(sign);
        gate.add(sign);

        gate.position.set(x, 0, 0);
        gatesGroup.add(gate);
      });
    };

    engineRef.current.rebuildGates = rebuildGates;
    rebuildGates(engineRef.current.missions[0]);

    // Raycaster so clicking directly on a 3D gate steers the ship to that lane!
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (ev) => {
      if (engineRef.current.gameState !== 'playing') return;
      const rect = renderer.domElement.getBoundingClientRect();
      const relX = (ev.clientX - rect.left) / rect.width;
      pointer.x = relX * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && typeof hits[0].object.userData.laneIdx === 'number') {
        selectLane(hits[0].object.userData.laneIdx);
      } else {
        // Fallback: click left/center/right third of canvas
        const clickedLane = relX < 0.34 ? 0 : relX > 0.66 ? 2 : 1;
        selectLane(clickedLane);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const onResize = () => {
      const w = container.clientWidth || 720;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const eng = engineRef.current;

      // Smoothly glide ship toward target lane
      const targetX = LANE_X[eng.lane];
      const dx = targetX - shipGroup.position.x;
      shipGroup.position.x += dx * 0.18;
      shipGroup.rotation.z = -dx * 0.28 + eng.roll;
      shipGlow.position.x = shipGroup.position.x;

      if (eng.roll > 0.01) {
        eng.roll *= 0.88;
      } else {
        eng.roll = 0;
      }

      // Thruster flicker
      flame.scale.y = 0.8 + Math.random() * 0.45;

      // Burst particles update
      if (eng.burstTimer > 0) {
        const attr = burstGeo.getAttribute('position');
        for (let i = 0; i < burstCount; i++) {
          attr.setXYZ(
            i,
            attr.getX(i) + burstVel[i].x,
            attr.getY(i) + burstVel[i].y,
            attr.getZ(i) + burstVel[i].z
          );
        }
        attr.needsUpdate = true;
        eng.burstTimer = Math.max(0, eng.burstTimer - 0.03);
        burstMat.opacity = eng.burstTimer;
      }

      // Camera shake decay
      if (eng.shake > 0.01) {
        camera.position.x = (Math.random() - 0.5) * eng.shake;
        camera.position.y = 3.3 + (Math.random() - 0.5) * eng.shake * 0.5;
        eng.shake *= 0.86;
      } else {
        camera.position.x = 0;
        camera.position.y = 3.3;
      }

      if (eng.gameState === 'playing') {
        // Scroll road stripes & stars
        stripeGroup.children.forEach((bar) => {
          bar.position.z += eng.speed * 1.8;
          if (bar.position.z > 6) bar.position.z -= 50;
        });

        const sAttr = starGeo.getAttribute('position');
        for (let i = 0; i < starCount; i++) {
          let z = sAttr.getZ(i) + eng.speed * 1.4;
          if (z > 6) z = -48;
          sAttr.setZ(i, z);
        }
        sAttr.needsUpdate = true;

        // Advance answer gates toward spaceship
        eng.gateZ += eng.speed;
        gatesGroup.position.z = eng.gateZ;

        // Collision check when gates reach ship (z ~= 1.6)
        if (eng.gateZ >= 1.55) {
          const curMission = eng.missions[eng.missionIdx];
          const chosenLabel = curMission.gates[eng.lane];
          const isHit = chosenLabel === curMission.correct;

          if (isHit) {
            eng.streak += 1;
            eng.score += 35 + eng.streak * 5;
            eng.roll = Math.PI * 2;
            triggerBurst(shipGroup.position.x);
            fireMiniConfetti();
            setScore(eng.score);
            setStreak(eng.streak);
            setBanner({
              ok: true,
              text: `✨ ¡Portal correcto (${curMission.correct})! ${curMission.why}`
            });
          } else {
            eng.streak = 0;
            eng.hearts -= 1;
            eng.shake = 0.45;
            setStreak(0);
            setHearts(eng.hearts);
            setBanner({
              ok: false,
              text: `💥 Tocaste "${chosenLabel}". La correcta era "${curMission.correct}": ${curMission.why}`
            });
          }

          if (eng.hearts <= 0 || eng.missionIdx + 1 >= eng.missions.length) {
            eng.gameState = 'over';
            setGameState('over');
            onScoreEarned?.(eng.score);
            if (eng.hearts > 0) fireBigCelebration();
          } else {
            eng.missionIdx += 1;
            eng.gateZ = -27;
            eng.speed = Math.min(0.21, 0.145 + eng.missionIdx * 0.006);
            setMissionIdx(eng.missionIdx);
            rebuildGates(eng.missions[eng.missionIdx]);
          }
        }
      } else {
        gatesGroup.position.z = eng.gameState === 'ready' ? -14 : eng.gateZ;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      clearGates();
      trackGeo.dispose();
      trackMat.dispose();
      dividerMat.dispose();
      stripeMat.dispose();
      starGeo.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      renderer.dispose();
    };
  }, [onScoreEarned, selectLane]);

  const currentMission = missions[missionIdx];

  return (
    <div className="runner3d-card">
      <div className="arcade-stats-bar">
        <span>
          🚀 Misión <strong>{Math.min(missionIdx + 1, missions.length)}</strong>/{missions.length}
        </span>
        <span className="hearts-bar" aria-label={`Vidas: ${hearts}`}>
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
        {gameState === 'playing' && (
          <button
            type="button"
            className="btn-secondary-action"
            onClick={() => setGameState('paused')}
          >
            <Pause size={15} aria-hidden="true" />
            <span>Pausa</span>
          </button>
        )}
        {gameState === 'paused' && (
          <button
            type="button"
            className="btn-primary-action"
            onClick={() => setGameState('playing')}
          >
            <Play size={15} aria-hidden="true" />
            <span>Continuar</span>
          </button>
        )}
      </div>

      {currentMission && gameState !== 'over' && (
        <div className="runner3d-mission-banner">
          <span className="runner3d-mission-kicker">
            🎯 Mueve tu nave 3D (← / → o clic en el portal) hacia la respuesta correcta:
          </span>
          <p className="runner3d-mission-text">{currentMission.prompt}</p>
        </div>
      )}

      <div className="runner3d-stage-wrap">
        <div ref={canvasWrapRef} className="runner3d-canvas" />

        {gameState === 'ready' && (
          <div className="runner3d-overlay">
            <h3>🚀 Piloto Espacial OCI 3D (Three.js)</h3>
            <p>
              Vuela tu nave por los 3 carriles usando las teclas <strong>← / →</strong> (o tocando
              el portal/carril) y atraviesa el portal 3D con el servicio OCI correcto.
            </p>
            <button type="button" className="btn-mock-exam" onClick={startFlight}>
              <Play size={18} aria-hidden="true" />
              <span>¡Despegar Nave 3D!</span>
            </button>
          </div>
        )}

        {gameState === 'paused' && (
          <div className="runner3d-overlay">
            <h3>⏸️ Vuelo en Pausa</h3>
            <button
              type="button"
              className="btn-primary-action"
              onClick={() => setGameState('playing')}
            >
              <Play size={18} aria-hidden="true" />
              <span>Reanudar vuelo</span>
            </button>
          </div>
        )}

        {gameState === 'over' && (
          <div className="runner3d-overlay">
            <div className="result-trophy" aria-hidden="true">
              {hearts > 0 ? '🚀🏆' : '🛸💫'}
            </div>
            <h3>
              {hearts > 0 ? '¡Misión Espacial 3D Completada!' : '¡Escudos agotados, Piloto!'}
            </h3>
            <p>
              Puntaje final: <strong>{score} puntos</strong>
            </p>
            <button type="button" className="btn-mock-exam" onClick={startFlight}>
              <RotateCcw size={18} aria-hidden="true" />
              <span>Volar otra misión 3D</span>
            </button>
          </div>
        )}
      </div>

      {gameState === 'playing' && currentMission && (
        <div className="runner3d-controls" role="group" aria-label="Controles de carril 3D">
          <button type="button" className="btn-lane-ctrl" onClick={() => selectLane(0)}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{currentMission.gates[0]}</span>
          </button>
          <button type="button" className="btn-lane-ctrl center" onClick={() => selectLane(1)}>
            <Trophy size={16} aria-hidden="true" />
            <span>{currentMission.gates[1]}</span>
          </button>
          <button type="button" className="btn-lane-ctrl" onClick={() => selectLane(2)}>
            <span>{currentMission.gates[2]}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      {banner && (
        <div className={`runner3d-feedback ${banner.ok ? 'ok' : 'fail'}`}>{banner.text}</div>
      )}
    </div>
  );
}
