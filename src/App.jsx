import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  Gamepad2,
  Sparkles,
  Trophy,
  Layers,
  BookOpenCheck,
  Flame,
  BookMarked,
  GraduationCap,
  Users
} from 'lucide-react';
import { EXAM_INFO, RANKS, WORLDS } from './data/ociCurriculum';
import HeaderProgress from './components/HeaderProgress';
import WorldCard from './components/WorldCard';
import ConceptCard from './components/ConceptCard';
import QuizModal from './components/QuizModal';
import ResetDialog from './components/ResetDialog';
import GlossaryView, { GlossaryModal } from './components/GlossaryView';
import EnglishExamSimulator from './components/EnglishExamSimulator';
import MemoryArcade from './components/MemoryArcade';
import UserGateModal from './components/UserGateModal';
import LeaderboardView from './components/LeaderboardView';
import { fireBigCelebration, fireMiniConfetti } from './utils/confetti';

const ACTIVE_USER_KEY = 'oci-quest-2026-active-username';

function buildMockExamWorld() {
  const allQuestions = WORLDS.flatMap((w) => w.quiz);
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 15);
  return {
    id: 'mock-exam-15',
    number: '★',
    domainName: 'Simulacro Mixto Oficial 1Z0-1084-26',
    worldTitle: 'Simulacro Final (15 Preguntas)',
    weight: 100,
    emoji: '🏆',
    accent: '#7c3aed',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
    quiz: shuffled
  };
}

export default function App() {
  const [activeUser, setActiveUser] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [evictedNotice, setEvictedNotice] = useState('');

  const [activeTab, setActiveTab] = useState('study'); // study | glossary | exam-en | arcade | leaderboard
  const [selectedWorldId, setSelectedWorldId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandAllDeepDive, setExpandAllDeepDive] = useState(true);
  const [activeQuizWorld, setActiveQuizWorld] = useState(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [glossaryEntry, setGlossaryEntry] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch('/api/users');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.users)) {
        setUsersList(data.users);
      }
    } catch {
      // Ignore network hiccup
    }
  }, []);

  const handleLogin = useCallback(async (username) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'No se pudo entrar con ese usuario.');
        return;
      }

      setActiveUser(data.user);
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (data.evictedUser) {
        setEvictedNotice(
          `El límite de 10 usuarios estaba lleno, así que se reemplazó automáticamente a "${data.evictedUser}" (menor progreso).`
        );
      } else {
        setEvictedNotice('');
      }
      window.localStorage.setItem(ACTIVE_USER_KEY, data.user.username);
    } catch {
      setAuthError('Error de conexión con el servidor. Intenta de nuevo.');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // Load existing users and auto-resume previous username if present
  useEffect(() => {
    fetchUsers();
    const savedName = window.localStorage.getItem(ACTIVE_USER_KEY);
    if (savedName && savedName.trim().length >= 2) {
      handleLogin(savedName);
    }
  }, [fetchUsers, handleLogin]);

  const allConcepts = useMemo(
    () =>
      WORLDS.flatMap((world) =>
        world.concepts.map((concept) => ({
          concept,
          world
        }))
      ),
    []
  );

  const totalConcepts = allConcepts.length;
  const totalQuizzes = WORLDS.length;
  const totalMilestones = totalConcepts + totalQuizzes;

  const computeGlobalPercent = useCallback(
    (learnedArr, passedArr) => {
      const learnedValid = allConcepts.filter(({ concept }) =>
        learnedArr.includes(concept.id)
      ).length;
      const passedValid = WORLDS.filter((w) => passedArr.includes(w.id)).length;
      return Math.min(100, Math.round(((learnedValid + passedValid) / totalMilestones) * 100));
    },
    [allConcepts, totalMilestones]
  );

  const syncProgressToServer = useCallback(async (nextUser) => {
    try {
      const res = await fetch(`/api/users/${encodeURIComponent(nextUser.username)}/progress`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          learnedConcepts: nextUser.learnedConcepts,
          passedQuizzes: nextUser.passedQuizzes,
          globalPercent: nextUser.globalPercent,
          englishBestScore: nextUser.englishBestScore,
          arcadeBestScore: nextUser.arcadeBestScore
        })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.users)) setUsersList(data.users);
    } catch {
      // Ignore temporary sync error
    }
  }, []);

  const learnedSet = useMemo(
    () => new Set(activeUser?.learnedConcepts || []),
    [activeUser?.learnedConcepts]
  );
  const passedQuizSet = useMemo(
    () => new Set(activeUser?.passedQuizzes || []),
    [activeUser?.passedQuizzes]
  );

  const learnedCount = allConcepts.filter(({ concept }) => learnedSet.has(concept.id)).length;
  const passedQuizCount = WORLDS.filter((w) => passedQuizSet.has(w.id)).length;
  const globalPercent = Math.min(
    100,
    Math.round(((learnedCount + passedQuizCount) / totalMilestones) * 100)
  );

  const currentRank = useMemo(() => {
    let matched = RANKS[0];
    for (const rank of RANKS) {
      if (globalPercent >= rank.minPercent) matched = rank;
    }
    return matched;
  }, [globalPercent]);

  const worldStats = useMemo(() => {
    const map = {};
    for (const world of WORLDS) {
      const learnedInWorld = world.concepts.filter((c) => learnedSet.has(c.id)).length;
      const quizPassed = passedQuizSet.has(world.id);
      const totalItems = world.concepts.length + 1;
      const doneItems = learnedInWorld + (quizPassed ? 1 : 0);
      map[world.id] = {
        learnedInWorld,
        quizPassed,
        percent: Math.round((doneItems / totalItems) * 100),
        medalUnlocked: learnedInWorld === world.concepts.length && quizPassed
      };
    }
    return map;
  }, [learnedSet, passedQuizSet]);

  const unlockedMedalsCount = useMemo(
    () => WORLDS.filter((w) => worldStats[w.id]?.medalUnlocked).length,
    [worldStats]
  );

  const handleToggleLearned = (conceptId) => {
    if (!activeUser) return;
    const exists = activeUser.learnedConcepts.includes(conceptId);
    const nextLearned = exists
      ? activeUser.learnedConcepts.filter((id) => id !== conceptId)
      : [...activeUser.learnedConcepts, conceptId];

    const nextPercent = computeGlobalPercent(nextLearned, activeUser.passedQuizzes);
    const nextUser = {
      ...activeUser,
      learnedConcepts: nextLearned,
      globalPercent: nextPercent
    };

    if (!exists) {
      if (nextPercent >= 100) fireBigCelebration();
      else fireMiniConfetti();
    }

    setActiveUser(nextUser);
    syncProgressToServer(nextUser);
  };

  const handleQuizPassed = (worldId) => {
    if (!activeUser || worldId === 'mock-exam-15') return;
    if (activeUser.passedQuizzes.includes(worldId)) return;

    const nextPassed = [...activeUser.passedQuizzes, worldId];
    const nextPercent = computeGlobalPercent(activeUser.learnedConcepts, nextPassed);
    const nextUser = {
      ...activeUser,
      passedQuizzes: nextPassed,
      globalPercent: nextPercent
    };

    setActiveUser(nextUser);
    syncProgressToServer(nextUser);
  };

  const handleEnglishExamComplete = (scorePercent) => {
    if (!activeUser) return;
    const nextBest =
      activeUser.englishBestScore === null || activeUser.englishBestScore === undefined
        ? scorePercent
        : Math.max(activeUser.englishBestScore, scorePercent);

    const nextUser = { ...activeUser, englishBestScore: nextBest };
    setActiveUser(nextUser);
    syncProgressToServer(nextUser);
  };

  const handleArcadeScore = (score) => {
    if (!activeUser) return;
    const nextBest = Math.max(activeUser.arcadeBestScore || 0, score);
    const nextUser = { ...activeUser, arcadeBestScore: nextBest };
    setActiveUser(nextUser);
    syncProgressToServer(nextUser);
  };

  const handleResetConfirm = () => {
    if (!activeUser) return;
    const nextUser = {
      ...activeUser,
      learnedConcepts: [],
      passedQuizzes: [],
      globalPercent: 0,
      englishBestScore: null,
      arcadeBestScore: 0
    };
    setActiveUser(nextUser);
    syncProgressToServer(nextUser);
    setResetDialogOpen(false);
  };

  const handleSwitchUser = () => {
    window.localStorage.removeItem(ACTIVE_USER_KEY);
    setActiveUser(null);
    fetchUsers();
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return allConcepts.filter(({ concept, world }) => {
      if (selectedWorldId !== 'all' && world.id !== selectedWorldId) {
        return false;
      }

      const isLearned = learnedSet.has(concept.id);
      if (statusFilter === 'learned' && !isLearned) return false;
      if (statusFilter === 'pending' && isLearned) return false;

      if (!normalizedQuery) return true;

      const haystack = [
        concept.officialName,
        concept.kidExplanation,
        concept.analogy,
        concept.memoryTrick,
        concept.deepDive,
        concept.examTrap,
        world.domainName,
        world.worldTitle,
        ...concept.tags
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [allConcepts, selectedWorldId, statusFilter, normalizedQuery, learnedSet]);

  const activeWorld =
    selectedWorldId === 'all' ? null : WORLDS.find((w) => w.id === selectedWorldId) || null;

  if (!activeUser) {
    return (
      <UserGateModal
        existingUsers={usersList}
        onLogin={handleLogin}
        loading={authLoading}
        errorMsg={authError}
      />
    );
  }

  return (
    <div className="app-shell">
      <HeaderProgress
        username={activeUser.username}
        globalPercent={globalPercent}
        learnedCount={learnedCount}
        totalConcepts={totalConcepts}
        passedQuizCount={passedQuizCount}
        totalQuizzes={totalQuizzes}
        currentRank={currentRank}
        unlockedMedalsCount={unlockedMedalsCount}
        totalWorlds={WORLDS.length}
        onRequestReset={() => setResetDialogOpen(true)}
        onSwitchUser={handleSwitchUser}
      />

      <nav className="main-nav-bar" aria-label="Secciones de la aplicación">
        <div className="container main-nav-inner">
          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'study' ? 'active' : ''}`}
            onClick={() => setActiveTab('study')}
          >
            <Layers size={17} aria-hidden="true" />
            <span>Mundos y Fichas</span>
          </button>
          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'glossary' ? 'active' : ''}`}
            onClick={() => setActiveTab('glossary')}
          >
            <BookMarked size={17} aria-hidden="true" />
            <span>Diccionario de Siglas</span>
          </button>
          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'exam-en' ? 'active' : ''}`}
            onClick={() => setActiveTab('exam-en')}
          >
            <GraduationCap size={17} aria-hidden="true" />
            <span>Examen Real (EN)</span>
          </button>
          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'arcade' ? 'active' : ''}`}
            onClick={() => setActiveTab('arcade')}
          >
            <Gamepad2 size={17} aria-hidden="true" />
            <span>Arcade de Memoria</span>
          </button>
          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('leaderboard');
              fetchUsers();
            }}
          >
            <Users size={17} aria-hidden="true" />
            <span>Tabla de Usuarios ({usersList.length}/10)</span>
          </button>
        </div>
      </nav>

      <main className="container main-content">
        {evictedNotice && activeTab !== 'leaderboard' && (
          <div className="evicted-banner">ℹ️ {evictedNotice}</div>
        )}

        {activeTab === 'study' && (
          <>
            <section className="hero-banner">
              <div className="hero-copy">
                <span className="hero-chip">
                  <Sparkles size={16} aria-hidden="true" /> ¡Hola, {activeUser.username}! ·{' '}
                  {EXAM_INFO.code}
                </span>
                <h1 className="hero-title">
                  ¡Conquista la Nube de Oracle jugando como un{' '}
                  <span className="text-highlight">Superhéroe</span>!
                </h1>
                <p className="hero-subtitle">
                  ¿Ves una palabra rara como <strong>OCI, OKE, OCIR, VCN o DLQ</strong>?{' '}
                  <strong>Haz clic encima</strong> en cualquier ficha y te la explico al instante sin
                  salir a Google.
                </p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn-mock-exam"
                    onClick={() => setActiveTab('exam-en')}
                  >
                    <GraduationCap size={18} aria-hidden="true" />
                    <span>Simulador Examen en Inglés</span>
                  </button>
                  <button
                    type="button"
                    className="btn-primary-action"
                    onClick={() => setActiveQuizWorld(buildMockExamWorld())}
                  >
                    <Flame size={18} aria-hidden="true" />
                    <span>Quiz Rápido Mixto (ES)</span>
                  </button>
                  <button
                    type="button"
                    className="btn-secondary-action"
                    onClick={() => setActiveTab('arcade')}
                  >
                    <Gamepad2 size={18} aria-hidden="true" />
                    <span>Jugar Atrapaglobos</span>
                  </button>
                </div>
              </div>

              <div className="medals-shelf" aria-label="Medallas de los 5 mundos">
                <div className="medals-shelf-title">
                  <Trophy size={18} aria-hidden="true" />
                  <span>Vitrina de Medallas de {activeUser.username}</span>
                </div>
                <div className="medals-grid">
                  {WORLDS.map((w) => {
                    const unlocked = worldStats[w.id]?.medalUnlocked;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        className={`medal-pill ${unlocked ? 'unlocked' : ''}`}
                        onClick={() => setSelectedWorldId(w.id)}
                        title={`${w.badgeName} (${w.domainName})`}
                      >
                        <span className="medal-icon" aria-hidden="true">
                          {unlocked ? w.badgeEmoji : '🔒'}
                        </span>
                        <span className="medal-label">Mundo {w.number}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="worlds-section" aria-labelledby="worlds-heading">
              <div className="section-heading-row">
                <div>
                  <h2 id="worlds-heading" className="section-title">
                    🗺️ Elige tu Mundo de Estudio (Temario Oficial 100%)
                  </h2>
                  <p className="section-desc">
                    Cada mundo corresponde a un dominio oficial del examen 1Z0-1084-26 con su peso
                    real y 6 preguntas tipo examen.
                  </p>
                </div>
                {selectedWorldId !== 'all' && (
                  <button
                    type="button"
                    className="btn-show-all"
                    onClick={() => setSelectedWorldId('all')}
                  >
                    <Layers size={16} aria-hidden="true" />
                    <span>Ver los 5 mundos juntos</span>
                  </button>
                )}
              </div>

              <div className="worlds-grid">
                {WORLDS.map((world) => {
                  const st = worldStats[world.id];
                  return (
                    <WorldCard
                      key={world.id}
                      world={world}
                      isSelected={selectedWorldId === world.id}
                      learnedInWorld={st.learnedInWorld}
                      quizPassed={st.quizPassed}
                      worldPercent={st.percent}
                      onSelectWorld={(id) =>
                        setSelectedWorldId((prev) => (prev === id ? 'all' : id))
                      }
                      onStartQuiz={(w) => setActiveQuizWorld(w)}
                    />
                  );
                })}
              </div>
            </section>

            <section className="study-section" aria-labelledby="study-heading">
              <div className="study-toolbar">
                <div className="search-box">
                  <Search size={20} className="search-icon" aria-hidden="true" />
                  <label htmlFor="concept-search" className="sr-only">
                    Buscar conceptos de OCI 1Z0-1084-26
                  </label>
                  <input
                    id="concept-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Busca al instante: VCN-Native, Provisioned Concurrency, imagePullSecrets, DLQ, secret-bundles..."
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="search-clear"
                      onClick={() => setSearchQuery('')}
                      aria-label="Limpiar búsqueda"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="filter-pills" role="group" aria-label="Filtrar fichas por estado">
                  <button
                    type="button"
                    className={`filter-pill ${statusFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('all')}
                  >
                    Todas ({totalConcepts})
                  </button>
                  <button
                    type="button"
                    className={`filter-pill ${statusFilter === 'pending' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('pending')}
                  >
                    Por aprender ({totalConcepts - learnedCount})
                  </button>
                  <button
                    type="button"
                    className={`filter-pill ${statusFilter === 'learned' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('learned')}
                  >
                    Aprendidas ⭐ ({learnedCount})
                  </button>
                  <button
                    type="button"
                    className={`filter-pill pro-toggle ${expandAllDeepDive ? 'active' : ''}`}
                    onClick={() => setExpandAllDeepDive((prev) => !prev)}
                    aria-pressed={expandAllDeepDive}
                  >
                    <BookOpenCheck size={15} aria-hidden="true" />
                    <span>{expandAllDeepDive ? 'Modo Pro: Abierto' : 'Modo Pro: Compacto'}</span>
                  </button>
                </div>
              </div>

              <div className="study-header-row">
                <div>
                  <h2 id="study-heading" className="section-title">
                    {activeWorld
                      ? `${activeWorld.emoji} Fichas de ${activeWorld.worldTitle}`
                      : '📚 Todas las Fichas Mágicas + Modo Pro del Examen 1Z0-1084-26'}
                  </h2>
                  <p className="section-desc">
                    Mostrando <strong>{filteredItems.length}</strong> de {totalConcepts} conceptos
                    clave.
                  </p>
                </div>

                {activeWorld && (
                  <button
                    type="button"
                    className="btn-primary-action"
                    onClick={() => setActiveQuizWorld(activeWorld)}
                  >
                    <Gamepad2 size={18} aria-hidden="true" />
                    <span>¡Jugar Quiz de este Mundo (6 preguntas)!</span>
                  </button>
                )}
              </div>

              {filteredItems.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-emoji" aria-hidden="true">
                    🔎
                  </div>
                  <h3>¡No encontramos fichas con ese filtro!</h3>
                  <p>Prueba otra palabra clave o limpia los filtros para ver todos los conceptos.</p>
                  <button
                    type="button"
                    className="btn-secondary-action"
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('all');
                      setSelectedWorldId('all');
                    }}
                  >
                    Mostrar todas las fichas
                  </button>
                </div>
              ) : (
                <div className="concepts-grid">
                  {filteredItems.map(({ concept, world }) => (
                    <ConceptCard
                      key={concept.id}
                      concept={concept}
                      world={world}
                      isLearned={learnedSet.has(concept.id)}
                      onToggleLearned={handleToggleLearned}
                      expandDeepDive={expandAllDeepDive}
                      onOpenGlossaryTerm={setGlossaryEntry}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'glossary' && <GlossaryView onScoreEarned={handleArcadeScore} />}

        {activeTab === 'exam-en' && (
          <EnglishExamSimulator
            bestScore={activeUser.englishBestScore ?? null}
            onCompleteExam={handleEnglishExamComplete}
          />
        )}

        {activeTab === 'arcade' && (
          <MemoryArcade
            bestArcadeScore={activeUser.arcadeBestScore || 0}
            onNewArcadeScore={handleArcadeScore}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            users={usersList}
            currentUsername={activeUser.username}
            totalConcepts={totalConcepts}
            totalQuizzes={totalQuizzes}
            onRefresh={fetchUsers}
            evictedNotice={evictedNotice}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            ☁️ <strong>OCI Cloud Quest 2026</strong> · Usuario activo:{' '}
            <strong>{activeUser.username}</strong> · Progreso sincronizado en el servidor (máx. 10
            usuarios).
          </p>
        </div>
      </footer>

      <QuizModal
        world={activeQuizWorld}
        onClose={() => setActiveQuizWorld(null)}
        onQuizPassed={handleQuizPassed}
      />

      <ResetDialog
        open={resetDialogOpen}
        onCancel={() => setResetDialogOpen(false)}
        onConfirm={handleResetConfirm}
      />

      <GlossaryModal entry={glossaryEntry} onClose={() => setGlossaryEntry(null)} />
    </div>
  );
}
