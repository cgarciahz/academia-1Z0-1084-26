import { useState } from 'react';
import { Zap, Trophy } from 'lucide-react';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';
import { BalloonPopGame, RocketSpellerGame } from './DictionaryGames';
import {
  CloudHospitalGame,
  TwinDuelGame,
  LegoCommandGame,
  TrapHunterGame
} from './ExamArcadeGames';
import Arcade3DStage from './Arcade3DStage';
import CloudRunner3DGame from './CloudRunner3DGame';
import CloudBlaster3DGame from './CloudBlaster3DGame';
import ClusterTower3DGame from './ClusterTower3DGame';

const HERO_CHALLENGES = [
  {
    prompt: '🥶 "¡Ayuda! Mi OCI Function tarda mucho en despertar la primera vez (Cold Start)."',
    answer: 'Provisioned Concurrency',
    options: ['Provisioned Concurrency', 'Flannel CNI', 'OCI Audit Logs', 'Stock Response']
  },
  {
    prompt: '🔐 "¡Socorro! Necesito guardar la contraseña de la base de datos sin escribirla en el código."',
    answer: 'OCI Vault (Secrets)',
    options: ['OCI Vault (Secrets)', 'func.yaml en Base64', 'OCI Notifications', 'NAT Gateway']
  },
  {
    prompt: '🧑‍🤝‍🧑 "¡3 Pods en distintos nodos de OKE necesitan escribir en la misma carpeta compartida (RWX)!"',
    answer: 'OCI File Storage (FSS)',
    options: ['OCI File Storage (FSS)', 'OCI Block Volume', 'OCIR', 'OCI Queue']
  },
  {
    prompt: '🛣️ "¡Quiero que cada Pod de OKE tenga su propia IP real de mi VCN para ponerle un NSG individual!"',
    answer: 'VCN-Native Pod Networking',
    options: ['VCN-Native Pod Networking', 'Flannel Overlay', 'Internet Gateway', 'OCI Bastion']
  },
  {
    prompt: '📬 "¡Quiero una fila de pedidos donde cada worker confirme (ACK) su tarea y lo que falle vaya a una DLQ!"',
    answer: 'OCI Queue',
    options: ['OCI Queue', 'OCI Streaming', 'OCI Events', 'OCI Monitoring']
  },
  {
    prompt: '🌊 "¡Llegan millones de datos IoT por segundo y mi equipo usa código compatible con Apache Kafka!"',
    answer: 'OCI Streaming',
    options: ['OCI Streaming', 'OCI Queue', 'OCI Vault', 'OCI Notifications']
  },
  {
    prompt: '🔔 "¡Quiero que al subir una foto a Object Storage se dispare automáticamente una OCI Function!"',
    answer: 'OCI Events',
    options: ['OCI Events', 'OCI Monitoring', 'Cluster Autoscaler', 'OCI Bastion']
  },
  {
    prompt: '🧵 "¡Una petición pasa por 5 microservicios y tarda 8 segundos! ¿Qué servicio rastrea Traces y Spans?"',
    answer: 'OCI APM',
    options: ['OCI APM', 'OCI Queue', 'OCIR', 'OCI Vault']
  },
  {
    prompt: '🚪 "¡Mi app en subnet privada necesita bajar paquetes de internet sin que nadie pueda entrar!"',
    answer: 'NAT Gateway',
    options: ['NAT Gateway', 'Internet Gateway', 'API Gateway', 'Local Peering']
  },
  {
    prompt: '🔀 "¡Quiero archivar automáticamente los logs de OCI Logging hacia Object Storage sin crear servidores!"',
    answer: 'Service Connector Hub',
    options: ['Service Connector Hub', 'OCI Bastion', 'Flannel CNI', 'KEDA']
  }
];

const GAME_TABS = [
  { id: 'runner3d', label: '🛸 Piloto 3D' },
  { id: 'blaster3d', label: '🎯 Cañón Láser 3D' },
  { id: 'tower3d', label: '🏗️ Torre OCI 3D' },
  { id: 'hospital', label: '🏥 Hospital de la Nube' },
  { id: 'twins', label: '⚖️ Duelo de Gemelos' },
  { id: 'lego', label: '🧱 Bloques LEGO CLI' },
  { id: 'traps', label: '💣 Cazador de Trampas' },
  { id: 'balloons', label: '🎈 Explota el Globo' },
  { id: 'rocket', label: '🚀 Arma la Sigla' },
  { id: 'hero', label: '⚡ Superhéroe' }
];

export default function MemoryArcade({ bestArcadeScore, onNewArcadeScore }) {
  const [gameTab, setGameTab] = useState('runner3d');
  const [stageMood, setStageMood] = useState('idle');
  const [stageStreak, setStageStreak] = useState(0);

  const [heroRound, setHeroRound] = useState(0);
  const [heroDeck, setHeroDeck] = useState(() =>
    [...HERO_CHALLENGES].sort(() => Math.random() - 0.5)
  );
  const [heroScore, setHeroScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [heroFeedback, setHeroFeedback] = useState(null);
  const [heroDone, setHeroDone] = useState(false);

  const handleStageReact = (mood, nextStreak = 0) => {
    setStageMood(mood);
    setStageStreak(nextStreak);
  };

  const handleTabChange = (id) => {
    setGameTab(id);
    setStageMood('idle');
    setStageStreak(0);
  };

  const resetHeroGame = () => {
    setHeroDeck([...HERO_CHALLENGES].sort(() => Math.random() - 0.5));
    setHeroRound(0);
    setHeroScore(0);
    setStreak(0);
    setHeroFeedback(null);
    setHeroDone(false);
    handleStageReact('idle', 0);
  };

  const currentHero = heroDeck[heroRound];

  const handleHeroPick = (option) => {
    if (heroFeedback) return;
    const isOk = option === currentHero.answer;
    const nextStreak = isOk ? streak + 1 : 0;
    const pointsEarned = isOk ? 20 + nextStreak * 5 : 0;
    const nextScore = heroScore + pointsEarned;

    setStreak(nextStreak);
    setHeroScore(nextScore);
    setHeroFeedback({ isOk, answer: currentHero.answer, pointsEarned });
    handleStageReact(isOk ? 'win' : 'wrong', nextStreak);

    if (isOk) fireMiniConfetti();

    setTimeout(() => {
      setHeroFeedback(null);
      handleStageReact('idle', nextStreak);
      if (heroRound + 1 < heroDeck.length) {
        setHeroRound((r) => r + 1);
      } else {
        setHeroDone(true);
        onNewArcadeScore(nextScore);
        if (nextScore >= 140) fireBigCelebration();
      }
    }, 1050);
  };

  return (
    <section className="arcade-section" aria-labelledby="arcade-heading">
      <div className="section-heading-row">
        <div>
          <h2 id="arcade-heading" className="section-title">
            🎮 Arcade 3D de Juegos OCI (7 Minijuegos Anti-Reprobación)
          </h2>
          <p className="section-desc">
            Entrena troubleshooting, gemelos del examen, comandos CLI y trampas de Oracle con mundo
            3D interactivo en Three.js. Tu récord: <strong>{bestArcadeScore || 0} pts</strong> 🏆
          </p>
        </div>
      </div>

      {gameTab !== 'runner3d' && gameTab !== 'blaster3d' && gameTab !== 'tower3d' && (
        <Arcade3DStage activeGame={gameTab} mood={stageMood} streak={stageStreak} />
      )}

      <div className="arcade-tabs-wrap" role="tablist" aria-label="Elegir minijuego">
        {GAME_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={gameTab === tab.id}
            className={`filter-pill ${gameTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {gameTab === 'runner3d' && <CloudRunner3DGame onScoreEarned={onNewArcadeScore} />}
      {gameTab === 'blaster3d' && <CloudBlaster3DGame onScoreEarned={onNewArcadeScore} />}
      {gameTab === 'tower3d' && <ClusterTower3DGame onScoreEarned={onNewArcadeScore} />}

      {gameTab === 'hospital' && (
        <CloudHospitalGame onScoreEarned={onNewArcadeScore} onReact={handleStageReact} />
      )}
      {gameTab === 'twins' && (
        <TwinDuelGame onScoreEarned={onNewArcadeScore} onReact={handleStageReact} />
      )}
      {gameTab === 'lego' && (
        <LegoCommandGame onScoreEarned={onNewArcadeScore} onReact={handleStageReact} />
      )}
      {gameTab === 'traps' && (
        <TrapHunterGame onScoreEarned={onNewArcadeScore} onReact={handleStageReact} />
      )}
      {gameTab === 'balloons' && <BalloonPopGame onScoreEarned={onNewArcadeScore} />}
      {gameTab === 'rocket' && <RocketSpellerGame onScoreEarned={onNewArcadeScore} />}

      {gameTab === 'hero' && (
        <div className="arcade-board-card">
          {!heroDone ? (
            <>
              <div className="arcade-stats-bar">
                <span>
                  Misión <strong>{heroRound + 1}</strong>/{heroDeck.length}
                </span>
                <span>
                  Puntos: <strong>{heroScore}</strong>
                </span>
                <span className="streak-pill">
                  <Zap size={15} aria-hidden="true" /> Racha: {streak}x
                </span>
              </div>

              <div className="hero-mission-box">
                <p className="hero-mission-text">{currentHero.prompt}</p>
              </div>

              <div className="hero-options-grid">
                {currentHero.options.map((opt) => {
                  let cls = '';
                  if (heroFeedback) {
                    if (opt === heroFeedback.answer) cls = 'correct';
                    else cls = 'dimmed';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`hero-choice-btn ${cls}`}
                      onClick={() => handleHeroPick(opt)}
                      disabled={Boolean(heroFeedback)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {heroFeedback && (
                <p className={`hero-feedback-msg ${heroFeedback.isOk ? 'ok' : 'fail'}`}>
                  {heroFeedback.isOk
                    ? `🎉 ¡Al rescate! +${heroFeedback.pointsEarned} puntos`
                    : `💡 El superhéroe correcto era: ${heroFeedback.answer}`}
                </p>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <div className="result-trophy" aria-hidden="true">
                🦸‍♂️
              </div>
              <h3>¡Misiones de Superhéroe Completadas!</h3>
              <p className="result-score">
                Puntaje final: <strong>{heroScore} puntos</strong>
              </p>
              <button type="button" className="btn-primary-action" onClick={resetHeroGame}>
                <Trophy size={16} aria-hidden="true" />
                <span>Jugar otra partida</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
