import { Award, RotateCcw, Sparkles, UserRound, LogOut } from 'lucide-react';
import { EXAM_INFO } from '../data/ociCurriculum';

export default function HeaderProgress({
  username,
  globalPercent,
  learnedCount,
  totalConcepts,
  passedQuizCount,
  totalQuizzes,
  currentRank,
  unlockedMedalsCount,
  totalWorlds,
  onRequestReset,
  onSwitchUser
}) {
  return (
    <header className="top-hud">
      <div className="container top-hud-inner">
        <div className="brand-block">
          <div className="brand-icon" aria-hidden="true">
            ☁️
          </div>
          <div>
            <div className="brand-title-row">
              <span className="brand-name">OCI Cloud Quest</span>
              <span className="exam-pill">{EXAM_INFO.code}</span>
            </div>
            <p className="brand-sub">
              <UserRound size={12} aria-hidden="true" /> Jugador: <strong>{username}</strong>
            </p>
          </div>
        </div>

        <div className="hud-progress-wrap" aria-label="Progreso global de estudio">
          <div className="hud-progress-labels">
            <span className="rank-badge" style={{ '--rank-color': currentRank.color }}>
              <span aria-hidden="true">{currentRank.emoji}</span> {currentRank.title}
            </span>
            <span className="progress-percent-text">
              <Sparkles size={16} aria-hidden="true" />
              <strong>{globalPercent}%</strong> completado
            </span>
          </div>

          <div
            className="global-progress-track"
            role="progressbar"
            aria-valuenow={globalPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progreso global: ${globalPercent}%`}
          >
            <div
              className="global-progress-fill"
              style={{ width: `${globalPercent}%` }}
            />
          </div>

          <div className="hud-mini-stats">
            <span>
              ⭐ {learnedCount}/{totalConcepts} conceptos
            </span>
            <span>
              🎯 {passedQuizCount}/{totalQuizzes} retos superados
            </span>
            <span>
              <Award size={14} aria-hidden="true" /> {unlockedMedalsCount}/{totalWorlds} medallas
            </span>
          </div>
        </div>

        <div className="hud-actions">
          <button
            type="button"
            className="btn-switch-user"
            onClick={onSwitchUser}
            title="Cambiar de usuario"
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Cambiar</span>
          </button>
          <button
            type="button"
            className="btn-reset"
            onClick={onRequestReset}
            title="Reiniciar mi progreso"
            aria-label="Reiniciar mi progreso"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
