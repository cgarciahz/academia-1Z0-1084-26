import { useMemo, useState } from 'react';
import {
  Heart,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
  CheckCircle2,
  Bomb,
  Wrench,
  Blocks
} from 'lucide-react';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

/* ===========================
   1. HOSPITAL DE LA NUBE
   =========================== */
const HOSPITAL_CASES = [
  {
    patient: '🐳 Pod en OKE',
    symptom: 'Status: ImagePullBackOff al intentar descargar una imagen privada de OCIR.',
    cure: 'Crear docker-registry Secret con Auth Token y referenciarlo en imagePullSecrets',
    options: [
      'Crear docker-registry Secret con Auth Token y referenciarlo en imagePullSecrets',
      'Subir el timeout de OCI Functions a 300s',
      'Activar CORS en el API Gateway',
      'Cambiar a Flannel CNI'
    ],
    reason: 'Los repositorios privados en OCIR requieren `imagePullSecrets` en el YAML de Kubernetes.'
  },
  {
    patient: '💥 Pod en OKE',
    symptom: 'La imagen ARM64 se descargó bien, pero crashea al instante con "Exec format error" en nodos AMD64.',
    cure: 'Recompilar la imagen para linux/amd64 (docker buildx --platform linux/amd64)',
    options: [
      'Recompilar la imagen para linux/amd64 (docker buildx --platform linux/amd64)',
      'Agregar un NAT Gateway',
      'Crear un Topic en OCI Notifications',
      'Activar Audit Logs'
    ],
    reason: 'Un binario ARM64 no puede ejecutarse en CPU AMD64 (x86_64): produce `Exec format error`.'
  },
  {
    patient: '🔄 Contenedor en OKE',
    symptom: 'Status: CrashLoopBackOff. Arranca y muere cada 10 segundos. Necesitas ver el error exacto.',
    cure: 'Ejecutar `kubectl logs <pod> --previous`',
    options: [
      'Ejecutar `kubectl logs <pod> --previous`',
      'Ejecutar `fn deploy --app mi-app`',
      'Borrar la VCN completa',
      'Crear una llave simétrica AES'
    ],
    reason: '`--previous` te muestra los logs del contenedor justo antes de morir.'
  },
  {
    patient: '⏳ Pods en OKE',
    symptom: 'HPA creó 10 Pods nuevos por pico de tráfico, pero quedaron en estado Pending por falta de CPU.',
    cure: 'Habilitar Kubernetes Cluster Autoscaler en el Node Pool',
    options: [
      'Habilitar Kubernetes Cluster Autoscaler en el Node Pool',
      'Agregar una livenessProbe',
      'Crear un Stock Response en API Gateway',
      'Activar Base64 en func.yaml'
    ],
    reason: 'Cluster Autoscaler detecta Pods `Pending` sin espacio y agrega más Worker Nodes.'
  },
  {
    patient: '🔔 Regla de OCI Events',
    symptom: 'Subes archivos a Object Storage pero la OCI Function jamás se dispara (las políticas IAM están bien).',
    cure: 'Activar "Emit Object Events" en la configuración del bucket de Object Storage',
    options: [
      'Activar "Emit Object Events" en la configuración del bucket de Object Storage',
      'Instalar KEDA en el bucket',
      'Cambiar Block Volume a File Storage',
      'Agregar Rate Limiting'
    ],
    reason: 'Los buckets de Object Storage no emiten eventos por defecto hasta activar "Emit Object Events".'
  },
  {
    patient: '📓 OCI Function',
    symptom: 'Tu código tiene `console.log("hola")` y corre sin error, pero OCI Logging aparece vacío.',
    cure: 'Habilitar Invocation Logs (Service Logs) en la Application de OCI Functions',
    options: [
      'Habilitar Invocation Logs (Service Logs) en la Application de OCI Functions',
      'Agregar un Internet Gateway',
      'Activar Provisioned Concurrency',
      'Crear un Auth Token nuevo'
    ],
    reason: 'Los logs de ejecución de Functions deben activarse como Service Logs a nivel de Application.'
  },
  {
    patient: '🔐 OCI Function -> Vault',
    symptom: 'Error 403/404 al intentar leer el contenido de un secreto en OCI Vault usando Resource Principal.',
    cure: 'Dar permiso `read secret-bundles` al Dynamic Group de la función',
    options: [
      'Dar permiso `read secret-bundles` al Dynamic Group de la función',
      'Dar permiso `inspect buckets` a un usuario',
      'Poner la contraseña en Base64 en func.yaml',
      'Cambiar a OCI Streaming'
    ],
    reason: '`read secrets` solo lee metadata; el valor real requiere `read secret-bundles`.'
  },
  {
    patient: '🚦 API Gateway',
    symptom: 'Un cliente recibe error HTTP 429 Too Many Requests al llamar a tu API.',
    cure: 'Superó el Rate Limiting o cuota del Usage Plan configurado en API Gateway',
    options: [
      'Superó el Rate Limiting o cuota del Usage Plan configurado en API Gateway',
      'Falta un DaemonSet en OKE',
      'El disco Block Volume es ReadWriteOnce',
      'La función usa Python en vez de Java'
    ],
    reason: 'HTTP 429 siempre indica throttling por Rate Limiting o cuota de Usage Plan.'
  },
  {
    patient: '🌐 App en Subnet Privada',
    symptom: 'Tu microservicio en subnet privada da Timeout al descargar paquetes de npmjs.org en internet.',
    cure: 'Agregar un NAT Gateway en la Route Table de la subnet privada',
    options: [
      'Agregar un NAT Gateway en la Route Table de la subnet privada',
      'Cambiar el Pod a StatefulSet',
      'Activar Image Signing',
      'Crear una Dead-Letter Queue'
    ],
    reason: 'Una subnet privada necesita NAT Gateway para salida a internet de una sola vía.'
  },
  {
    patient: '🌡️ Pod recién arrancado',
    symptom: 'El Pod tarda 20s en cargar caché, pero recibe tráfico de inmediato devolviendo errores 500.',
    cure: 'Configurar una `readinessProbe` en el Deployment',
    options: [
      'Configurar una `readinessProbe` en el Deployment',
      'Poner `livenessProbe` de 1 segundo',
      'Usar Virtual Private Vault',
      'Cambiar el cursor a TRIM_HORIZON'
    ],
    reason: '`readinessProbe` evita que el Service envíe tráfico hasta que el Pod esté listo.'
  }
];

export function CloudHospitalGame({ onScoreEarned, onReact }) {
  const [cases, setCases] = useState(() => [...HOSPITAL_CASES].sort(() => Math.random() - 0.5).slice(0, 7));
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const cur = cases[idx];
  const shuffledOptions = useMemo(
    () => (cur ? [...cur.options].sort(() => Math.random() - 0.5) : []),
    [cur]
  );

  const restart = () => {
    setCases([...HOSPITAL_CASES].sort(() => Math.random() - 0.5).slice(0, 7));
    setIdx(0);
    setHearts(3);
    setScore(0);
    setStreak(0);
    setPicked(null);
    setDone(false);
    onReact?.('idle', 0);
  };

  const handleCure = (opt) => {
    if (picked) return;
    const ok = opt === cur.cure;
    setPicked(opt);
    if (ok) {
      const ns = streak + 1;
      setStreak(ns);
      setScore((s) => s + 30 + ns * 5);
      onReact?.('win', ns);
      fireMiniConfetti();
    } else {
      setStreak(0);
      setHearts((h) => h - 1);
      onReact?.('wrong', 0);
    }
  };

  const handleNext = () => {
    if (hearts <= 0 || idx + 1 >= cases.length) {
      setDone(true);
      onScoreEarned?.(score);
      onReact?.('idle', 0);
      if (hearts > 0) fireBigCelebration();
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    onReact?.('idle', streak);
  };

  if (done) {
    return (
      <div className="arcade-board-card">
        <div className="quiz-result">
          <div className="result-trophy" aria-hidden="true">
            {hearts > 0 ? '🏥🏆' : '🩺💪'}
          </div>
          <h3>
            {hearts > 0 ? '¡Doctor Estrella de la Nube!' : '¡Turno terminado! Sigue practicando'}
          </h3>
          <p className="result-score">
            Puntaje: <strong>{score} puntos</strong> · Corazones restantes: {'❤️'.repeat(Math.max(0, hearts)) || '0'}
          </p>
          <button type="button" className="btn-primary-action" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Atender nuevos pacientes</span>
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = picked === cur.cure;

  return (
    <div className="arcade-board-card">
      <div className="arcade-stats-bar">
        <span>
          <Wrench size={15} aria-hidden="true" /> Paciente <strong>{idx + 1}</strong>/{cases.length}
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
      </div>

      <div className="hospital-monitor">
        <span className="alarm-chip">🚨 ALARMA EN PRODUCCIÓN · {cur.patient}</span>
        <p className="hospital-symptom">{cur.symptom}</p>
      </div>

      <div className="quiz-options">
        {shuffledOptions.map((opt) => {
          let cls = '';
          if (picked) {
            if (opt === cur.cure) cls = 'correct';
            else if (opt === picked) cls = 'wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={`quiz-option-btn ${cls}`}
              onClick={() => handleCure(opt)}
              disabled={Boolean(picked)}
            >
              <span className="option-label">💊 {opt}</span>
            </button>
          );
        })}
      </div>

      {picked && (
        <div className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <p className="feedback-heading">
            {isCorrect ? '🎉 ¡Paciente curado al instante!' : '🩺 ¡Cuidado! Mira el diagnóstico real:'}
          </p>
          <p>{cur.reason}</p>
          <button type="button" className="btn-primary-action" onClick={handleNext}>
            <span>{hearts <= 0 || idx + 1 >= cases.length ? 'Ver resultado' : 'Siguiente paciente'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   2. DUELO DE GEMELOS
   =========================== */
const TWIN_ROUNDS = [
  {
    clue: 'Millones de eventos IoT por segundo, particiones, Cursors y compatibilidad Apache Kafka.',
    left: '📬 OCI Queue',
    right: '🌊 OCI Streaming',
    winner: 'right',
    why: 'Alto volumen + Kafka + Partitions + Cursors = OCI Streaming.'
  },
  {
    clue: 'Cola de tareas 1 a 1 donde cada worker hace ACK individual, con Visibility Timeout y DLQ.',
    left: '📬 OCI Queue',
    right: '🌊 OCI Streaming',
    winner: 'left',
    why: 'ACK individual + Visibility Timeout + DLQ siempre es OCI Queue.'
  },
  {
    clue: 'Tres Pods en distintos nodos de OKE escriben simultáneamente en la misma carpeta (ReadWriteMany).',
    left: '📔 OCI Block Volume',
    right: '🗂️ OCI File Storage (FSS)',
    winner: 'right',
    why: 'ReadWriteMany (RWX) compartido entre varios Pods = OCI File Storage (FSS).'
  },
  {
    clue: 'Aplicar OCI Network Security Groups (NSGs) directamente a cada Pod individual con IP real de VCN.',
    left: '🛣️ VCN-Native Pod Networking',
    right: '🕸️ Flannel CNI Overlay',
    winner: 'left',
    why: 'VCN-Native da IP real de la VCN a cada Pod para aplicar NSGs individuales.'
  },
  {
    clue: 'Tu app en subnet privada quiere leer Object Storage sin salir jamás al internet público.',
    left: '🚪 NAT Gateway',
    right: '🚇 Service Gateway',
    winner: 'right',
    why: 'Tráfico privado directo a servicios OCI = Service Gateway.'
  },
  {
    clue: 'Tu app en subnet privada necesita descargar librerías externas de internet (salida de una sola vía).',
    left: '🚪 NAT Gateway',
    right: '🚇 Service Gateway',
    winner: 'left',
    why: 'Salida de una sola vía a internet desde subnet privada = NAT Gateway.'
  },
  {
    clue: 'Dar permiso IAM únicamente a UN Pod específico en OKE sin compartirlo con los otros Pods del nodo.',
    left: '🖥️ Instance Principal',
    right: '🎟️ OKE Workload Identity',
    winner: 'right',
    why: 'Workload Identity aplica mínimo privilegio a nivel de Pod/ServiceAccount individual.'
  },
  {
    clue: 'Probar la versión 2 primero con solo el 5% de usuarios reales antes de pasar al 100%.',
    left: '🐤 Canary Deployment',
    right: '🔵🟢 Blue/Green Deployment',
    winner: 'left',
    why: 'Un pequeño % de tráfico para reducir impacto es Canary.'
  },
  {
    clue: 'Tener dos entornos completos y hacer el cambio y rollback al 100% en un segundo.',
    left: '🐤 Canary Deployment',
    right: '🔵🟢 Blue/Green Deployment',
    winner: 'right',
    why: 'Dos entornos completos + switch/rollback instantáneo es Blue/Green.'
  },
  {
    clue: 'Un banco exige una partición HSM física dedicada exclusivamente para un solo cliente.',
    left: '🏦 Default Vault',
    right: '🏰 Virtual Private Vault',
    winner: 'right',
    why: 'Partición HSM física dedicada = Virtual Private Vault.'
  },
  {
    clue: 'Enviar el mismo aviso simultáneamente a Email, Slack, PagerDuty y un webhook HTTPS.',
    left: '📢 OCI Notifications',
    right: '📬 OCI Queue',
    winner: 'left',
    why: 'Fan-out Pub/Sub a múltiples suscriptores = OCI Notifications.'
  },
  {
    clue: 'Correr un contenedor batch durante 45 minutos sin administrar Kubernetes ni VMs.',
    left: '⚡ OCI Functions',
    right: '📦 OCI Container Instances',
    winner: 'right',
    why: 'OCI Functions tiene timeout máximo de 5 min; Container Instances corre sin límite de duración.'
  }
];

export function TwinDuelGame({ onScoreEarned, onReact }) {
  const [rounds, setRounds] = useState(() => [...TWIN_ROUNDS].sort(() => Math.random() - 0.5).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [choice, setChoice] = useState(null);
  const [done, setDone] = useState(false);

  const cur = rounds[idx];

  const restart = () => {
    setRounds([...TWIN_ROUNDS].sort(() => Math.random() - 0.5).slice(0, 8));
    setIdx(0);
    setScore(0);
    setStreak(0);
    setChoice(null);
    setDone(false);
    onReact?.('idle', 0);
  };

  const handleChoose = (side) => {
    if (choice) return;
    setChoice(side);
    const ok = side === cur.winner;
    if (ok) {
      const ns = streak + 1;
      setStreak(ns);
      setScore((s) => s + 25 + ns * 5);
      onReact?.('win', ns);
      fireMiniConfetti();
    } else {
      setStreak(0);
      onReact?.('wrong', 0);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= rounds.length) {
      setDone(true);
      onScoreEarned?.(score);
      onReact?.('idle', 0);
      if (score >= 160) fireBigCelebration();
      return;
    }
    setIdx((i) => i + 1);
    setChoice(null);
    onReact?.('idle', streak);
  };

  if (done) {
    return (
      <div className="arcade-board-card">
        <div className="quiz-result">
          <div className="result-trophy" aria-hidden="true">
            ⚖️🏆
          </div>
          <h3>¡Maestro del Duelo de Gemelos!</h3>
          <p className="result-score">
            Puntaje: <strong>{score} puntos</strong>
          </p>
          <button type="button" className="btn-primary-action" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Jugar otro duelo</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="arcade-board-card">
      <div className="arcade-stats-bar">
        <span>
          Duelo <strong>{idx + 1}</strong>/{rounds.length}
        </span>
        <span>
          Puntos: <strong>{score}</strong>
        </span>
        <span className="streak-pill">
          <Zap size={15} aria-hidden="true" /> Racha: {streak}x
        </span>
      </div>

      <div className="balloon-clue-box">
        <h3>⚖️ ¿A qué caja pertenece este escenario?</h3>
        <p className="balloon-clue-main">{cur.clue}</p>
      </div>

      <div className="twin-boxes-grid">
        {['left', 'right'].map((side) => {
          const label = side === 'left' ? cur.left : cur.right;
          let cls = '';
          if (choice) {
            if (side === cur.winner) cls = 'win';
            else if (side === choice) cls = 'lose';
          }
          return (
            <button
              key={side}
              type="button"
              className={`twin-box-btn ${side} ${cls}`}
              onClick={() => handleChoose(side)}
              disabled={Boolean(choice)}
            >
              {label}
            </button>
          );
        })}
      </div>

      {choice && (
        <div className={`quiz-feedback ${choice === cur.winner ? 'is-correct' : 'is-wrong'}`}>
          <p className="feedback-heading">
            {choice === cur.winner ? '🎉 ¡Caja correcta!' : '💡 ¡Ups! Era la otra caja:'}
          </p>
          <p>{cur.why}</p>
          <button type="button" className="btn-primary-action" onClick={handleNext}>
            <span>{idx + 1 >= rounds.length ? 'Ver puntaje' : 'Siguiente duelo'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   3. BLOQUES LEGO DE COMANDOS
   =========================== */
const LEGO_COMMANDS = [
  {
    goal: 'Construir, subir a OCIR y desplegar una OCI Function en un solo comando:',
    tokens: ['fn', 'deploy', '--app', 'mi-app']
  },
  {
    goal: 'Inyectar una variable de entorno a TODAS las funciones de una app sin recompilar:',
    tokens: ['fn', 'config', 'app', 'mi-app', 'LOG_LEVEL', 'DEBUG']
  },
  {
    goal: 'Generar el archivo kubeconfig para conectar kubectl a tu clúster OKE:',
    tokens: ['oci', 'ce', 'cluster', 'create-kubeconfig', '--cluster-id', '<OCID>']
  },
  {
    goal: 'Ver los logs de un Pod en CrashLoopBackOff justo antes de que muriera:',
    tokens: ['kubectl', 'logs', 'mi-pod', '--previous']
  },
  {
    goal: 'Crear el Kubernetes Secret para descargar imágenes privadas desde OCIR:',
    tokens: ['kubectl', 'create', 'secret', 'docker-registry', 'ocirsecret']
  },
  {
    goal: 'Política IAM para que un Dynamic Group lea el valor real de secretos en OCI Vault:',
    tokens: ['Allow', 'dynamic-group', 'fn-dg', 'to', 'read', 'secret-bundles']
  }
];

export function LegoCommandGame({ onScoreEarned, onReact }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState([]);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('playing'); // playing | right | wrong | finished

  const cur = LEGO_COMMANDS[idx];
  const bank = useMemo(
    () =>
      cur.tokens
        .map((text, i) => ({ id: `${idx}-${i}-${text}`, text }))
        .sort(() => Math.random() - 0.5),
    [idx, cur]
  );

  const restart = () => {
    setIdx(0);
    setPicked([]);
    setScore(0);
    setStatus('playing');
    onReact?.('idle', 0);
  };

  const handlePick = (block) => {
    if (status !== 'playing' || picked.some((b) => b.id === block.id)) return;
    const next = [...picked, block];
    setPicked(next);

    if (next.length === cur.tokens.length) {
      const ok = next.map((b) => b.text).join(' ') === cur.tokens.join(' ');
      if (ok) {
        setScore((s) => s + 35);
        setStatus('right');
        onReact?.('win', idx + 1);
        fireMiniConfetti();
      } else {
        setStatus('wrong');
        onReact?.('wrong', 0);
      }
    }
  };

  const handleNext = () => {
    if (idx + 1 >= LEGO_COMMANDS.length) {
      setStatus('finished');
      onScoreEarned?.(score);
      onReact?.('idle', 0);
      fireBigCelebration();
      return;
    }
    setIdx((i) => i + 1);
    setPicked([]);
    setStatus('playing');
    onReact?.('idle', 0);
  };

  if (status === 'finished') {
    return (
      <div className="arcade-board-card">
        <div className="quiz-result">
          <div className="result-trophy" aria-hidden="true">
            🧱🏆
          </div>
          <h3>¡Arquitecto LEGO de Comandos OCI!</h3>
          <p className="result-score">
            Puntaje: <strong>{score} puntos</strong>
          </p>
          <button type="button" className="btn-primary-action" onClick={restart}>
            <Trophy size={16} aria-hidden="true" />
            <span>Armar comandos de nuevo</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="arcade-board-card">
      <div className="arcade-stats-bar">
        <span>
          <Blocks size={16} aria-hidden="true" /> Comando <strong>{idx + 1}</strong>/
          {LEGO_COMMANDS.length}
        </span>
        <span>
          Puntos: <strong>{score}</strong>
        </span>
      </div>

      <div className="balloon-clue-box">
        <h3>🧱 Arma el comando mágico haciendo clic en los bloques en orden</h3>
        <p className="balloon-clue-main">{cur.goal}</p>
      </div>

      <div className={`lego-terminal ${status}`}>
        <span className="terminal-prompt">$</span>
        {picked.length === 0 ? (
          <span className="terminal-placeholder">Toca los bloques de abajo en orden...</span>
        ) : (
          picked.map((b) => (
            <span key={b.id} className="lego-placed-chip">
              {b.text}
            </span>
          ))
        )}
      </div>

      <div className="lego-bank">
        {bank.map((block) => {
          const used = picked.some((b) => b.id === block.id);
          return (
            <button
              key={block.id}
              type="button"
              className={`lego-block-btn ${used ? 'used' : ''}`}
              onClick={() => handlePick(block)}
              disabled={used || status !== 'playing'}
            >
              {block.text}
            </button>
          );
        })}
      </div>

      <div className="speller-controls">
        {picked.length > 0 && status !== 'right' && (
          <button
            type="button"
            className="btn-secondary-action"
            onClick={() => {
              setPicked((p) => p.slice(0, -1));
              setStatus('playing');
            }}
          >
            ⌫ Quitar último bloque
          </button>
        )}
        {status === 'wrong' && (
          <button
            type="button"
            className="btn-secondary-action"
            onClick={() => {
              setPicked([]);
              setStatus('playing');
            }}
          >
            🔄 Reintentar
          </button>
        )}
      </div>

      {status === 'wrong' && (
        <div className="balloon-wrong-hint">
          💡 ¡Casi! Orden correcto: <code>{cur.tokens.join(' ')}</code>
        </div>
      )}

      {status === 'right' && (
        <div className="arcade-win-banner balloon-win-box">
          <strong>🎉 ¡Comando perfecto! <code>{cur.tokens.join(' ')}</code></strong>
          <button type="button" className="btn-primary-action" onClick={handleNext}>
            <Sparkles size={16} aria-hidden="true" />
            <span>{idx + 1 >= LEGO_COMMANDS.length ? 'Terminar' : 'Siguiente comando'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   4. CAZADOR DE TRAMPAS
   =========================== */
const TRAP_CARDS = [
  {
    statement: 'Guardar una contraseña codificada en Base64 dentro de `func.yaml` es una práctica segura en OCI.',
    isTrue: false,
    why: '💣 ¡TRAMPA! Base64 NO es cifrado. Las contraseñas siempre van en OCI Vault Secrets + Resource Principal.'
  },
  {
    statement: 'En OCI Functions, aumentar la memoria RAM asignada también aumenta proporcionalmente la CPU.',
    isTrue: true,
    why: '✅ ¡VERDAD! En OCI Functions la CPU escala junto con la memoria configurada.'
  },
  {
    statement: 'OCI Block Volume soporta montaje `ReadWriteMany` (RWX) simultáneo en varios Worker Nodes de OKE.',
    isTrue: false,
    why: '💣 ¡TRAMPA! Block Volume es solo `ReadWriteOnce` (RWO). Para RWX necesitas OCI File Storage (FSS).'
  },
  {
    statement: 'Para firmar imágenes Docker en OCIR con OCI Vault necesitas una llave asimétrica (RSA o ECDSA).',
    isTrue: true,
    why: '✅ ¡VERDAD! Las firmas digitales requieren llaves asimétricas, nunca simétricas AES.'
  },
  {
    statement: 'Para que una OCI Function lea el contenido real de un secreto en OCI Vault basta con darle `read secrets`.',
    isTrue: false,
    why: '💣 ¡TRAMPA! `read secrets` solo lee metadata; el valor real exige `read secret-bundles`.'
  },
  {
    statement: 'Provisioned Concurrency en OCI Functions reduce o elimina los Cold Starts ante picos de tráfico.',
    isTrue: true,
    why: '✅ ¡VERDAD! Mantiene instancias pre-inicializadas calientes listas para responder.'
  },
  {
    statement: 'Los Audit Logs de OCI vienen activados automáticamente y no se pueden desactivar.',
    isTrue: true,
    why: '✅ ¡VERDAD! Registran todas las llamadas a las APIs de control de OCI.'
  },
  {
    statement: 'OCI Functions puede ejecutar procesos continuos de 45 minutos sin problema.',
    isTrue: false,
    why: '💣 ¡TRAMPA! El timeout máximo de OCI Functions es 300 segundos (5 minutos). Para 45 min usa Container Instances u OKE.'
  },
  {
    statement: 'En OKE, VCN-Native Pod Networking permite aplicar NSGs directamente a Pods individuales.',
    isTrue: true,
    why: '✅ ¡VERDAD! Cada Pod obtiene una IP real de la VCN.'
  },
  {
    statement: 'Cuando un bucket de Object Storage se crea, emite automáticamente eventos a OCI Events sin configurar nada.',
    isTrue: false,
    why: '💣 ¡TRAMPA! Debes activar explícitamente "Emit Object Events" en el bucket.'
  }
];

export function TrapHunterGame({ onScoreEarned, onReact }) {
  const [cards, setCards] = useState(() => [...TRAP_CARDS].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const cur = cards[idx];

  const restart = () => {
    setCards([...TRAP_CARDS].sort(() => Math.random() - 0.5));
    setIdx(0);
    setScore(0);
    setStreak(0);
    setPicked(null);
    setDone(false);
    onReact?.('idle', 0);
  };

  const handleVote = (val) => {
    if (picked !== null) return;
    setPicked(val);
    const ok = val === cur.isTrue;
    if (ok) {
      const ns = streak + 1;
      setStreak(ns);
      setScore((s) => s + 20 + ns * 5);
      onReact?.('win', ns);
      fireMiniConfetti();
    } else {
      setStreak(0);
      onReact?.('wrong', 0);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= cards.length) {
      setDone(true);
      onScoreEarned?.(score);
      onReact?.('idle', 0);
      if (score >= 160) fireBigCelebration();
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    onReact?.('idle', streak);
  };

  if (done) {
    return (
      <div className="arcade-board-card">
        <div className="quiz-result">
          <div className="result-trophy" aria-hidden="true">
            💣🏆
          </div>
          <h3>¡Cazador Anti-Trampas Certificado!</h3>
          <p className="result-score">
            Puntaje: <strong>{score} puntos</strong>
          </p>
          <button type="button" className="btn-primary-action" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Cazar más trampas</span>
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = picked === cur.isTrue;

  return (
    <div className="arcade-board-card">
      <div className="arcade-stats-bar">
        <span>
          Carta <strong>{idx + 1}</strong>/{cards.length}
        </span>
        <span>
          Puntos: <strong>{score}</strong>
        </span>
        <span className="streak-pill">
          <Zap size={15} aria-hidden="true" /> Racha: {streak}x
        </span>
      </div>

      <div className="trap-statement-box">
        <p className="trap-statement-text">"{cur.statement}"</p>
      </div>

      <div className="twin-boxes-grid">
        <button
          type="button"
          className={`trap-vote-btn truth ${picked !== null && cur.isTrue ? 'win' : ''} ${
            picked === true && !cur.isTrue ? 'lose' : ''
          }`}
          onClick={() => handleVote(true)}
          disabled={picked !== null}
        >
          <CheckCircle2 size={22} aria-hidden="true" />
          <span>✅ ¡VERDAD OCI!</span>
        </button>
        <button
          type="button"
          className={`trap-vote-btn myth ${picked !== null && !cur.isTrue ? 'win' : ''} ${
            picked === false && cur.isTrue ? 'lose' : ''
          }`}
          onClick={() => handleVote(false)}
          disabled={picked !== null}
        >
          <Bomb size={22} aria-hidden="true" />
          <span>💣 ¡TRAMPA DE ORACLE!</span>
        </button>
      </div>

      {picked !== null && (
        <div className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <p className="feedback-heading">
            {isCorrect ? '🎉 ¡No caíste en la trampa!' : '👀 ¡Ojo con esta en el examen!'}
          </p>
          <p>{cur.why}</p>
          <button type="button" className="btn-primary-action" onClick={handleNext}>
            <span>{idx + 1 >= cards.length ? 'Ver resultado' : 'Siguiente carta'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
