import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw, X } from 'lucide-react';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

export default function QuizModal({ world, onClose, onQuizPassed }) {
  const dialogRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (world && !dialog.open) {
      setCurrentIndex(0);
      setSelectedOption(null);
      setCorrectCount(0);
      setFinished(false);
      dialog.showModal();
    } else if (!world && dialog.open) {
      dialog.close();
    }
  }, [world]);

  // Fallback for browsers without native `closedby="any"` support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  if (!world) {
    return <dialog ref={dialogRef} className="quest-dialog" aria-label="Desafío del mundo" />;
  }

  const questions = world.quiz;
  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;
  const passingNeeded = Math.ceil(questions.length * 0.67);

  const handleSelect = (optionIdx) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setCorrectCount((prev) => prev + 1);
      fireMiniConfetti();
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      if (correctCount >= passingNeeded) {
        onQuizPassed(world.id);
        fireBigCelebration();
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleNativeClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="quest-dialog"
      aria-labelledby="quiz-dialog-title"
      closedby="any"
      onClose={handleNativeClose}
    >
      <div className="quiz-shell" style={{ '--world-accent': world.accent }}>
        <div className="quiz-header" style={{ background: world.gradient }}>
          <div>
            <span className="quiz-kicker">
              🎯 Desafío del Mundo {world.number} · {world.weight}% del examen
            </span>
            <h1 id="quiz-dialog-title" className="quiz-title">
              {world.emoji} {world.worldTitle}
            </h1>
          </div>
          <button
            type="button"
            className="dialog-close-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar desafío"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="quiz-body">
          {!finished ? (
            <>
              <div className="quiz-step-bar">
                <span>
                  Pregunta <strong>{currentIndex + 1}</strong> de {questions.length}
                </span>
                <div className="quiz-dots" aria-hidden="true">
                  {questions.map((q, idx) => (
                    <span
                      key={q.id}
                      className={`quiz-dot ${
                        idx < currentIndex ? 'done' : idx === currentIndex ? 'active' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h2 className="quiz-question-text">{currentQuestion.question}</h2>

              <div className="quiz-options">
                {currentQuestion.options.map((opt, idx) => {
                  let stateClass = '';
                  if (isAnswered) {
                    if (idx === currentQuestion.correctIndex) stateClass = 'correct';
                    else if (idx === selectedOption) stateClass = 'wrong';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option-btn ${stateClass}`}
                      onClick={() => handleSelect(idx)}
                      disabled={isAnswered}
                      autoFocus={idx === 0 && !isAnswered}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="option-label">{opt}</span>
                      {isAnswered && idx === currentQuestion.correctIndex && (
                        <CheckCircle2 size={20} className="option-icon" aria-hidden="true" />
                      )}
                      {isAnswered &&
                        idx === selectedOption &&
                        idx !== currentQuestion.correctIndex && (
                          <XCircle size={20} className="option-icon" aria-hidden="true" />
                        )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                  <p className="feedback-heading">
                    {isCorrect ? '🎉 ¡Respuesta súper correcta!' : '💡 ¡Casi! Mira el truco:'}
                  </p>
                  <p>{currentQuestion.explanation}</p>
                  <button type="button" className="btn-primary-action" onClick={handleNext}>
                    <span>
                      {currentIndex + 1 < questions.length
                        ? 'Siguiente pregunta'
                        : 'Ver mi resultado'}
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <div className="result-trophy" aria-hidden="true">
                {correctCount >= passingNeeded ? '🏆' : '🌟'}
              </div>
              <h2 className="result-heading">
                {correctCount >= passingNeeded
                  ? '¡Reto Superado, Campeón!'
                  : '¡Buen intento, Explorador!'}
              </h2>
              <p className="result-score">
                Acertaste <strong>{correctCount}</strong> de <strong>{questions.length}</strong>{' '}
                preguntas.
              </p>
              <p className="result-note">
                {correctCount >= passingNeeded
                  ? `¡Has dominado el desafío de ${world.domainName}! Tu barra de progreso global ha subido.`
                  : `Necesitas al menos ${passingNeeded} respuestas correctas para superar el reto. ¡Repasa las fichas e inténtalo de nuevo!`}
              </p>
              <div className="result-actions">
                <button type="button" className="btn-secondary-action" onClick={handleRestart}>
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Intentar de nuevo</span>
                </button>
                <button
                  type="button"
                  className="btn-primary-action"
                  onClick={() => dialogRef.current?.close()}
                >
                  <Trophy size={16} aria-hidden="true" />
                  <span>Volver a la aventura</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
