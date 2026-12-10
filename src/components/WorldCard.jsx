import { Gamepad2, BookOpen, CheckCircle2 } from 'lucide-react';

export default function WorldCard({
  world,
  isSelected,
  learnedInWorld,
  quizPassed,
  worldPercent,
  onSelectWorld,
  onStartQuiz
}) {
  const isMedalUnlocked = learnedInWorld === world.concepts.length && quizPassed;

  return (
    <article
      className={`world-card ${isSelected ? 'is-selected' : ''} ${
        isMedalUnlocked ? 'is-complete' : ''
      }`}
      style={{ '--world-accent': world.accent, '--world-soft': world.accentSoft }}
    >
      <div className="world-card-top" style={{ background: world.gradient }}>
        <div className="world-badges-row">
          <span className="world-num-pill">Mundo {world.number}</span>
          <span className="world-weight-pill">Peso examen: {world.weight}%</span>
        </div>
        <div className="world-hero-row">
          <span className="world-big-emoji" aria-hidden="true">
            {world.emoji}
          </span>
          <div>
            <h2 className="world-title">{world.worldTitle}</h2>
            <p className="world-official-domain">{world.domainName}</p>
          </div>
        </div>
      </div>

      <div className="world-card-body">
        <p className="world-summary">{world.summary}</p>

        <div className="world-progress-block">
          <div className="world-progress-meta">
            <span>
              {learnedInWorld}/{world.concepts.length} fichas ·{' '}
              {quizPassed ? 'Reto ✅' : 'Reto pendiente'}
            </span>
            <strong>{worldPercent}%</strong>
          </div>
          <div
            className="world-progress-track"
            role="progressbar"
            aria-valuenow={worldPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Avance en ${world.worldTitle}: ${worldPercent}%`}
          >
            <div className="world-progress-fill" style={{ width: `${worldPercent}%` }} />
          </div>
        </div>

        <div className={`world-medal-strip ${isMedalUnlocked ? 'unlocked' : ''}`}>
          <span aria-hidden="true">{isMedalUnlocked ? world.badgeEmoji : '🔒'}</span>
          <span>
            {isMedalUnlocked
              ? `¡${world.badgeName} desbloqueada!`
              : `Completa fichas y reto para ganar: ${world.badgeName}`}
          </span>
          {isMedalUnlocked && <CheckCircle2 size={16} aria-hidden="true" />}
        </div>

        <div className="world-card-actions">
          <button
            type="button"
            className={`btn-world-open ${isSelected ? 'active' : ''}`}
            onClick={() => onSelectWorld(world.id)}
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>{isSelected ? 'Explorando' : 'Estudiar fichas'}</span>
          </button>

          <button
            type="button"
            className="btn-world-quiz"
            onClick={() => onStartQuiz(world)}
          >
            <Gamepad2 size={16} aria-hidden="true" />
            <span>{quizPassed ? 'Repetir Quiz' : 'Jugar Quiz'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
