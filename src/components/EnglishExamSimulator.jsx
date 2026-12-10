import { useEffect, useState } from 'react';
import {
  Languages,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Clock,
  Trophy,
  GraduationCap
} from 'lucide-react';
import { ENGLISH_EXAM_QUESTIONS } from '../data/englishExamQuestions';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

export default function EnglishExamSimulator({ bestScore, onCompleteExam }) {
  const [mode, setMode] = useState('intro'); // intro | running | results
  const [timedMode, setTimedMode] = useState(false);
  const [questions, setQuestions] = useState(ENGLISH_EXAM_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(35 * 60);

  useEffect(() => {
    if (mode !== 'running' || !timedMode) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, timedMode]);

  const startExam = (count, isTimed) => {
    const shuffled = [...ENGLISH_EXAM_QUESTIONS]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(count, ENGLISH_EXAM_QUESTIONS.length));
    setQuestions(shuffled);
    setTimedMode(isTimed);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setShowTranslation(false);
    setAnswers([]);
    setSecondsLeft(count >= 50 ? 90 * 60 : count >= 25 ? 45 * 60 : 25 * 60);
    setMode('running');
  };

  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  if (mode === 'intro') {
    return (
      <section className="english-exam-section" aria-labelledby="english-exam-heading">
        <div className="exam-intro-card">
          <div className="exam-intro-badge">
            <GraduationCap size={18} aria-hidden="true" />
            <span>Real Exam Simulator · English + Traducción Oculta</span>
          </div>
          <h2 id="english-exam-heading" className="section-title">
            📝 Simulador de Examen Real 1Z0-1084-26 (en Inglés)
          </h2>
          <p className="exam-intro-desc">
            El examen oficial de Oracle se presenta <strong>en inglés</strong>. Aquí practicarás con{' '}
            <strong>{ENGLISH_EXAM_QUESTIONS.length} preguntas reales estilo examen</strong> escritas
            en inglés, pero cada pregunta incluye un botón <strong>"👁️ Ver traducción al español"</strong>{' '}
            oculto por defecto para que entrenes tu lectura en inglés sin quedarte atascado.
          </p>

          <div className="exam-meta-grid">
            <div className="exam-meta-box">
              <strong>{ENGLISH_EXAM_QUESTIONS.length}</strong>
              <span>Escenarios reales</span>
            </div>
            <div className="exam-meta-box">
              <strong>68%</strong>
              <span>Nota para aprobar</span>
            </div>
            <div className="exam-meta-box">
              <strong>{bestScore !== null ? `${bestScore}%` : '—'}</strong>
              <span>Tu mejor puntaje</span>
            </div>
          </div>

          <div className="exam-start-actions">
            <button type="button" className="btn-secondary-action" onClick={() => startExam(15, false)}>
              <Languages size={18} aria-hidden="true" />
              <span>Práctica Rápida (15 preguntas)</span>
            </button>
            <button type="button" className="btn-primary-action" onClick={() => startExam(25, false)}>
              <Languages size={18} aria-hidden="true" />
              <span>Práctica Media (25 preguntas)</span>
            </button>
            <button type="button" className="btn-mock-exam" onClick={() => startExam(50, true)}>
              <Clock size={18} aria-hidden="true" />
              <span>Examen Oficial Completo (50 preguntas · 90 min)</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (mode === 'results') {
    const correctTotal = answers.filter((a) => a.isCorrect).length;
    const scorePercent = Math.round((correctTotal / questions.length) * 100);
    const passed = scorePercent >= 68;

    return (
      <section className="english-exam-section">
        <div className="exam-results-card">
          <div className="result-trophy" aria-hidden="true">
            {passed ? '🏆' : '💪'}
          </div>
          <h2>{passed ? '¡APROBASTE EL SIMULACRO EN INGLÉS!' : '¡Sigue practicando, vas genial!'}</h2>
          <p className="exam-final-score">
            Puntaje: <strong>{scorePercent}%</strong> ({correctTotal} de {questions.length}{' '}
            correctas · mínimo oficial: 68%)
          </p>

          <div className="result-actions">
            <button
              type="button"
              className="btn-primary-action"
              onClick={() => startExam(questions.length, timedMode)}
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Repetir simulacro mezclado</span>
            </button>
            <button type="button" className="btn-secondary-action" onClick={() => setMode('intro')}>
              <Trophy size={16} aria-hidden="true" />
              <span>Volver al inicio del simulador</span>
            </button>
          </div>

          <div className="exam-review-list">
            <h3>📋 Repaso de tus respuestas</h3>
            {answers.map((item, idx) => (
              <div
                key={item.question.id}
                className={`review-item ${item.isCorrect ? 'ok' : 'fail'}`}
              >
                <div className="review-item-head">
                  <span>
                    {item.isCorrect ? '✅' : '❌'} Q{idx + 1} · {item.question.domain}
                  </span>
                </div>
                <p className="review-q-en">{item.question.questionEn}</p>
                <p className="review-ans">
                  <strong>Correcta:</strong> {item.question.optionsEn[item.question.correctIndex]}
                </p>
                <p className="review-kid">{item.question.explanationEsKid}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const q = questions[currentIdx];
  const isAnswered = selectedIdx !== null;
  const isCorrect = isAnswered && selectedIdx === q.correctIndex;

  const handleSelect = (optIdx) => {
    if (isAnswered) return;
    setSelectedIdx(optIdx);
    const ok = optIdx === q.correctIndex;
    if (ok) fireMiniConfetti();
    setAnswers((prev) => [...prev, { question: q, selectedIdx: optIdx, isCorrect: ok }]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
      setShowTranslation(false);
    } else {
      const correctTotal = answers.filter((a) => a.isCorrect).length;
      const pct = Math.round((correctTotal / questions.length) * 100);
      if (pct >= 68) fireBigCelebration();
      onCompleteExam(pct);
      setMode('results');
    }
  };

  return (
    <section className="english-exam-section">
      <div className="exam-runner-card">
        <div className="exam-runner-topbar">
          <span className="exam-domain-pill">{q.domain}</span>
          <span className="exam-counter">
            Question <strong>{currentIdx + 1}</strong> / {questions.length}
          </span>
          {timedMode && (
            <span className="exam-timer-pill">
              <Clock size={15} aria-hidden="true" /> {formatTime(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            className={`btn-translate-toggle ${showTranslation ? 'active' : ''}`}
            onClick={() => setShowTranslation((prev) => !prev)}
            aria-pressed={showTranslation}
          >
            {showTranslation ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            <span>{showTranslation ? 'Ocultar traducción' : 'Ver traducción al español'}</span>
          </button>
        </div>

        <h3 className="exam-question-en">{q.questionEn}</h3>

        {showTranslation && (
          <div className="exam-translation-box">
            <strong>🇪🇸 Traducción oculta:</strong> {q.questionEs}
          </div>
        )}

        <div className="quiz-options">
          {q.optionsEn.map((optEn, idx) => {
            let stateClass = '';
            if (isAnswered) {
              if (idx === q.correctIndex) stateClass = 'correct';
              else if (idx === selectedIdx) stateClass = 'wrong';
            }

            return (
              <button
                key={optEn}
                type="button"
                className={`quiz-option-btn ${stateClass}`}
                onClick={() => handleSelect(idx)}
                disabled={isAnswered}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-label">
                  <span>{optEn}</span>
                  {showTranslation && (
                    <span className="option-translation-sub">🇪🇸 {q.optionsEs[idx]}</span>
                  )}
                </span>
                {isAnswered && idx === q.correctIndex && (
                  <CheckCircle2 size={20} className="option-icon" aria-hidden="true" />
                )}
                {isAnswered && idx === selectedIdx && idx !== q.correctIndex && (
                  <XCircle size={20} className="option-icon" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
            <p className="feedback-heading">
              {isCorrect ? '🎉 Correct! / ¡Correcto!' : '💡 Not quite — Review the explanation:'}
            </p>
            <p>
              <strong>🇬🇧 English:</strong> {q.explanationEn}
            </p>
            <p>
              <strong>🧒 Explicación fácil (ES):</strong> {q.explanationEsKid}
            </p>
            <button type="button" className="btn-primary-action" onClick={handleNext}>
              <span>
                {currentIdx + 1 < questions.length ? 'Next Question' : 'Finish & See Score'}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
