import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Layers, Play, RotateCcw, Trophy } from 'lucide-react';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

const TOWER_FLOORS = [
  {
    floor: 1,
    color: '#0ea5e9',
    question: 'Piso 1 (Cimientos): ¿Con qué organizas tus recursos y das permisos de mínimo privilegio en OCI?',
    correct: 'Compartments & IAM',
    options: ['Compartments & IAM', 'Flannel CNI', 'OCI Queue'],
    why: 'Compartments ordenan tus recursos y las IAM Policies controlan quién puede acceder.'
  },
  {
    floor: 2,
    color: '#38bdf8',
    question: 'Piso 2 (Red Privada): ¿Qué gateways dan salida a internet y túnel privado a servicios OCI desde subnets privadas?',
    correct: 'NAT & Service Gateway',
    options: ['Internet Gateway solo', 'NAT & Service Gateway', 'Stock Response'],
    why: 'NAT Gateway da salida a internet de una sola vía y Service Gateway conecta en privado a servicios OCI.'
  },
  {
    floor: 3,
    color: '#6366f1',
    question: 'Piso 3 (Imágenes): ¿Dónde guardas tus imágenes Docker privadas con Auth Tokens?',
    correct: 'OCI Registry (OCIR)',
    options: ['OCI Registry (OCIR)', 'OCI Vault', 'OCI Monitoring'],
    why: 'OCIR almacena tus imágenes Docker y OKE las descarga usando `imagePullSecrets`.'
  },
  {
    floor: 4,
    color: '#8b5cf6',
    question: 'Piso 4 (Orquestación): ¿Qué servicio gestionado de OCI corre Kubernetes con Control Plane administrado?',
    correct: 'OKE (Kubernetes)',
    options: ['OCI Bastion', 'OKE (Kubernetes)', 'OCI Notifications'],
    why: 'Oracle Kubernetes Engine (OKE) gestiona el Control Plane y corre tus Pods en Managed o Virtual Nodes.'
  },
  {
    floor: 5,
    color: '#ec4899',
    question: 'Piso 5 (Disco Compartido): Varios Pods en distintos nodos deben escribir a la vez (ReadWriteMany). ¿Qué montas?',
    correct: 'OCI File Storage (FSS)',
    options: ['OCI Block Volume', 'OCI File Storage (FSS)', 'OCI Audit Logs'],
    why: 'Block Volume es solo ReadWriteOnce (RWO); para ReadWriteMany (RWX) usas OCI File Storage (FSS).'
  },
  {
    floor: 6,
    color: '#f59e0b',
    question: 'Piso 6 (Puerta de Entrada): ¿Qué servicio valida JWT, aplica Rate Limiting y enruta hacia Functions u OKE?',
    correct: 'OCI API Gateway',
    options: ['OCI API Gateway', 'Cluster Autoscaler', 'OCI Queue'],
    why: 'API Gateway es el portero HTTPS con JWT, Authorizer Functions, Usage Plans y Rate Limiting.'
  },
  {
    floor: 7,
    color: '#10b981',
    question: 'Piso 7 (Candado Maestro): ¿Cómo proteges y lees contraseñas de BD sin escribirlas en el código?',
    correct: 'OCI Vault + Resource Principal',
    options: ['Base64 en func.yaml', 'OCI Vault + Resource Principal', 'ConfigMap público'],
    why: 'OCI Vault cifra tus secretos y Resource Principal permite leer `secret-bundles` sin credenciales fijas.'
  },
  {
    floor: 8,
    color: '#eab308',
    question: 'Piso 8 (Torre de Control): ¿Qué trío te da Logs, Métricas/Alarmas y Trazas OpenTelemetry en OCI?',
    correct: 'Logging + Monitoring + APM',
    options: ['Logging + Monitoring + APM', 'OCIR + Flannel + NAT', 'Queue + Streaming + DLQ'],
    why: 'Los 3 pilares de la observabilidad en OCI son Logging (logs), Monitoring (métricas/MQL) y APM (trazas).'
  }
];

function createFloorTexture(floorNum, title, bgHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px Fredoka, Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Piso ${floorNum}: ${title}`, canvas.width / 2, canvas.height / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function ClusterTower3DGame({ onScoreEarned }) {
  const mountRef = useRef(null);
  const [phase, setPhase] = useState('ready'); // ready | playing | won
  const [floorIdx, setFloorIdx] = useState(0);
  const [builtCount, setBuiltCount] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const engineRef = useRef({
    addFloorBlock: null,
    addCrown: null,
    resetTower: null,
    shakeTower: null
  });

  const startGame = useCallback(() => {
    setFloorIdx(0);
    setBuiltCount(0);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setPhase('playing');
    engineRef.current.resetTower?.();
  }, []);

  const handleChoose = (option) => {
    if (phase !== 'playing') return;
    const cur = TOWER_FLOORS[floorIdx];
    const isRight = option === cur.correct;

    if (isRight) {
      const nextBuilt = builtCount + 1;
      const nextScore = score + 35;
      setBuiltCount(nextBuilt);
      setScore(nextScore);
      setFeedback({ ok: true, text: `🏗️ ¡Piso ${cur.floor} apilado! ${cur.why}` });
      engineRef.current.addFloorBlock?.(cur);
      fireMiniConfetti();

      if (floorIdx + 1 >= TOWER_FLOORS.length) {
        engineRef.current.addCrown?.();
        setPhase('won');
        onScoreEarned?.(nextScore);
        fireBigCelebration();
      } else {
        setFloorIdx((i) => i + 1);
      }
    } else {
      setMistakes((m) => m + 1);
      engineRef.current.shakeTower?.();
      setFeedback({
        ok: false,
        text: `🧱 "${option}" no encaja en el Piso ${cur.floor}. ¡Intenta con otra pieza!`
      });
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 3.2, 8.2);
    camera.lookAt(0, 1.5, 0);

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
    const dir = new THREE.DirectionalLight(0xffffff, 1.15);
    dir.position.set(6, 12, 8);
    scene.add(dir);

    // Floating 3D VCN Island Base
    const baseIsland = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 2.7, 0.5, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.2 })
    );
    baseIsland.position.set(0, -0.25, 0);
    scene.add(baseIsland);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.45, 0.06, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0, 0);
    scene.add(ring);

    // Tower group
    const towerGroup = new THREE.Group();
    scene.add(towerGroup);

    const droppingBlocks = [];
    let targetCamY = 3.2;
    let shakeAmt = 0;
    let crownMesh = null;

    const resetTower = () => {
      droppingBlocks.length = 0;
      crownMesh = null;
      targetCamY = 3.2;
      while (towerGroup.children.length > 0) {
        const obj = towerGroup.children.pop();
        obj.traverse((c) => {
          if (c.geometry) c.geometry.dispose();
          if (c.material) {
            if (Array.isArray(c.material)) {
              c.material.forEach((m) => {
                m.map?.dispose();
                m.dispose();
              });
            } else {
              c.material.map?.dispose();
              c.material.dispose();
            }
          }
        });
      }
    };

    const addFloorBlock = (floorData) => {
      const idx = floorData.floor - 1;
      const targetY = 0.45 + idx * 0.88;
      const widthScale = Math.max(2.6, 4.2 - idx * 0.14);

      const tex = createFloorTexture(floorData.floor, floorData.correct, floorData.color);
      const sideMat = new THREE.MeshStandardMaterial({
        color: floorData.color,
        roughness: 0.35
      });
      const frontMat = new THREE.MeshBasicMaterial({ map: tex });

      const block = new THREE.Mesh(new THREE.BoxGeometry(widthScale, 0.82, 2.2), [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        frontMat,
        frontMat
      ]);
      block.position.set(0, targetY + 4.5, 0);
      towerGroup.add(block);
      droppingBlocks.push({ mesh: block, targetY });
      targetCamY = Math.max(3.2, targetY + 2.4);
    };

    const addCrown = () => {
      const topY = 0.45 + TOWER_FLOORS.length * 0.88 + 0.45;
      crownMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.75, 0),
        new THREE.MeshStandardMaterial({
          color: 0xfde047,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.5,
          roughness: 0.2,
          metalness: 0.4
        })
      );
      crownMesh.position.set(0, topY + 3.5, 0);
      towerGroup.add(crownMesh);
      droppingBlocks.push({ mesh: crownMesh, targetY: topY });
      targetCamY = topY + 1.8;
    };

    engineRef.current.addFloorBlock = addFloorBlock;
    engineRef.current.addCrown = addCrown;
    engineRef.current.resetTower = resetTower;
    engineRef.current.shakeTower = () => {
      shakeAmt = 0.35;
    };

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
      t += 0.015;

      // Gentle 3D tower turntable showcase
      towerGroup.rotation.y = Math.sin(t * 0.7) * 0.32;

      if (crownMesh) {
        crownMesh.rotation.y += 0.04;
      }

      // Smooth gravity drop for newly stacked blocks
      for (let i = droppingBlocks.length - 1; i >= 0; i--) {
        const item = droppingBlocks[i];
        item.mesh.position.y += (item.targetY - item.mesh.position.y) * 0.16;
        if (Math.abs(item.mesh.position.y - item.targetY) < 0.01) {
          item.mesh.position.y = item.targetY;
          droppingBlocks.splice(i, 1);
        }
      }

      // Smooth camera rise as tower grows
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      if (shakeAmt > 0.01) {
        camera.position.x = (Math.random() - 0.5) * shakeAmt;
        shakeAmt *= 0.85;
      } else {
        camera.position.x = 0;
      }
      camera.lookAt(0, Math.max(1.2, camera.position.y - 1.6), 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      resetTower();
      renderer.dispose();
    };
  }, []);

  const currentFloor = TOWER_FLOORS[floorIdx];

  return (
    <div className="runner3d-card">
      <div className="arcade-stats-bar">
        <span>
          <Layers size={16} aria-hidden="true" /> Torre OCI: <strong>{builtCount}</strong>/
          {TOWER_FLOORS.length} pisos
        </span>
        <span>
          Puntos: <strong>{score}</strong>
        </span>
        <span>
          Errores: <strong>{mistakes}</strong>
        </span>
      </div>

      {currentFloor && phase === 'playing' && (
        <div className="runner3d-mission-banner">
          <span className="runner3d-mission-kicker">
            🏗️ Elige la pieza arquitectónica correcta para apilar el Piso {currentFloor.floor} en 3D:
          </span>
          <p className="runner3d-mission-text">{currentFloor.question}</p>
        </div>
      )}

      <div className="runner3d-stage-wrap" style={{ height: '340px' }}>
        <div ref={mountRef} className="runner3d-canvas" style={{ height: '340px' }} />

        {phase === 'ready' && (
          <div className="runner3d-overlay">
            <h3>🏗️ Torre de Contenedores 3D (Three.js)</h3>
            <p>
              Construye tu propio rascacielos Cloud-Native de 8 pisos en 3D desde los cimientos
              (IAM + VCN) hasta la corona de Observabilidad (APM + Logging).
            </p>
            <button type="button" className="btn-mock-exam" onClick={startGame}>
              <Play size={18} aria-hidden="true" />
              <span>¡Empezar a Construir en 3D!</span>
            </button>
          </div>
        )}

        {phase === 'won' && (
          <div className="runner3d-overlay">
            <div className="result-trophy" aria-hidden="true">
              🏗️👑
            </div>
            <h3>¡Rascacielos OCI 3D Completado!</h3>
            <p>
              Construiste los 8 pisos de arquitectura Cloud-Native con{' '}
              <strong>{score} puntos</strong>.
            </p>
            <button type="button" className="btn-mock-exam" onClick={startGame}>
              <RotateCcw size={18} aria-hidden="true" />
              <span>Construir otra torre 3D</span>
            </button>
          </div>
        )}
      </div>

      {phase === 'playing' && currentFloor && (
        <div className="runner3d-controls">
          {currentFloor.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="btn-lane-ctrl"
              onClick={() => handleChoose(opt)}
            >
              <Trophy size={15} aria-hidden="true" />
              <span>{opt}</span>
            </button>
          ))}
        </div>
      )}

      {feedback && (
        <div className={`runner3d-feedback ${feedback.ok ? 'ok' : 'fail'}`}>{feedback.text}</div>
      )}
    </div>
  );
}
