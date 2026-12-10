import { useMemo, useState } from 'react';
import { Lightbulb, RotateCcw, Sparkles, Trophy, Zap, Rocket } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { fireBigCelebration, fireMiniConfetti } from '../utils/confetti';

const BALLOON_COLORS = [
  'linear-gradient(145deg, #fb7185 0%, #e11d48 100%)',
  'linear-gradient(145deg, #38bdf8 0%, #0284c7 100%)',
  'linear-gradient(145deg, #fbbf24 0%, #d97706 100%)',
  'linear-gradient(145deg, #34d399 0%, #059669 100%)'
];

const SPELLABLE_TERMS = GLOSSARY_TERMS.filter((t) => /^[A-Za-z]{3,6}$/.test(t.term));

function pickBalloonRound() {
  const pool = [...GLOSSARY_TERMS].sort(() => Math.random() - 0.5);
  const target = pool[0];
  const distractors = pool.slice(1, 4);
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

function buildLetterBank(term) {
  const upper = term.toUpperCase();
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const extras = [];
  while (extras.length < Math.max(4, 10 - upper.length)) {
    const ch = alphabet[Math.floor(Math.random() * alphabet.length)];
    if (!upper.includes(ch) && !extras.includes(ch)) extras.push(ch);
  }
  return [...upper.split(''), ...extras]
    .map((letter, idx) => ({ id: `${letter}-${idx}`, letter }))
    .sort(() => Math.random() - 0.5);
}

export function BalloonPopGame({ onScoreEarned }) {
  const [roundNum, setRoundNum] = useState(1);
  const [totalRounds] = useState(8);
  const [roundData, setRoundData] = useState(pickBalloonRound);
  const [poppedWrong, setPoppedWrong] = useState([]);
  const [solved, setSolved] = useState(false);
  const [wrongHint, setWrongHint] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleRestart = () => {
    setRoundNum(1);
    setRoundData(pickBalloonRound());
    setPoppedWrong([]);
    setSolved(false);
    setWrongHint('');
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  const handlePop = (option) => {
    if (solved || poppedWrong.includes(option.term)) return;

    if (option.term === roundData.target.term) {
      const nextStreak = streak + 1;
      const gained = poppedWrong.length === 0 ? 25 + nextStreak * 5 : 15;
      const nextScore = score + gained;
      setSolved(true);
      setStreak(nextStreak);
      setScore(nextScore);
      setWrongHint('');
      fireMiniConfetti();
    } else {
      setStreak(0);
      setPoppedWrong((prev) => [...prev, option.term]);
      setWrongHint(
        `🎈 ¡Ups! Ese globo era ${option.term} (${option.fullName}): ${option.kidMeaning}`
      );
    }
  };

  const handleNext = () => {
    if (roundNum >= totalRounds) {
      setFinished(true);
      onScoreEarned?.(score);
      if (score >= 140) fireBigCelebration();
      return;
    }
    setRoundNum((r) => r + 1);
    setRoundData(pickBalloonRound());
    setPoppedWrong([]);
    setSolved(false);
    setWrongHint('');
  };

  if (finished) {
    return (
      <div className="arcade-board-card">
        <div className="quiz-result">
          <div className="result-trophy" aria-hidden="true">
            🎈🏆
          </div>
          <h3>¡Misión Atrapaglobos Completada!</h3>
          <p className="result-score">
            Puntaje total: <strong>{score} puntos</strong>
          </p>
          <p className="result-note">
            ¡Cada globo explotado entrenó tu cerebro para reconocer las siglas reales del examen
            1Z0-1084-26 al instante!
          </p>
          <button type="button" className="btn-primary-action" onClick={handleRestart}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Jugar otra ronda de globos</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="arcade-board-card">
      <div className="arcade-stats-bar">
        <span>
          Globo <strong>{roundNum}</strong> / {totalRounds}
        </span>
        <span>
          Puntos: <strong>{score}</strong>
        </span>
        <span className="streak-pill">
          <Zap size={15} aria-hidden="true" /> Racha: {streak}x
        </span>
      </div>

      <div className="balloon-clue-box">
        <span className="glossary-cat-pill">{roundData.target.category}</span>
        <h3>¿Qué globo corresponde a esta pista?</h3>
        <p className="balloon-clue-main">
          <span aria-hidden="true">{roundData.target.emoji}</span> {roundData.target.kidMeaning}
        </p>
        <p className="balloon-clue-analogy">
          <strong>🧸 Pista de la vida real:</strong> {roundData.target.analogy}
        </p>
      </div>

      <div className="balloons-stage">
        {roundData.options.map((opt, idx) => {
          const isDeflated = poppedWrong.includes(opt.term);
          const isWinner = solved && opt.term === roundData.target.term;
          return (
            <button
              key={opt.term}
              type="button"
              className={`balloon-btn ${isDeflated ? 'deflated' : ''} ${isWinner ? 'popped-win' : ''}`}
              style={{
                '--balloon-bg': BALLOON_COLORS[idx % BALLOON_COLORS.length],
                '--bob-delay': `${idx * 0.35}s`
              }}
              onClick={() => handlePop(opt)}
              disabled={isDeflated || solved}
            >
              <span className="balloon-emoji" aria-hidden="true">
                {isWinner ? '💥' : isDeflated ? '💨' : opt.emoji}
              </span>
              <span className="balloon-term">{opt.term}</span>
            </button>
          );
        })}
      </div>

      {wrongHint && <div className="balloon-wrong-hint">{wrongHint}</div>}

      {solved && (
        <div className="arcade-win-banner balloon-win-box">
          <div>
            <strong>
              🎉 ¡PUM! ¡Exacto! {roundData.target.term} = {roundData.target.fullName}
            </strong>
          </div>
          <button type="button" className="btn-primary-action" onClick={handleNext}>
            <Sparkles size={16} aria-hidden="true" />
            <span>{roundNum >= totalRounds ? 'Ver mi premio' : 'Siguiente globo'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function RocketSpellerGame({ onScoreEarned }) {
  const [deck, setDeck] = useState(() =>
    [...SPELLABLE_TERMS].sort(() => Math.random() - 0.5).slice(0, 7)
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedTiles, setPickedTiles] = useState([]);
  const [hintUsed, setHintUsed] = useState(false);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('playing'); // playing | right | wrong | finished

  const currentItem = deck[roundIdx];
  const targetWord = currentItem ? currentItem.term.toUpperCase() : '';

  const letterBank = useMemo(() => buildLetterBank(targetWord), [targetWord, roundIdx]);

  const handleRestart = () => {
    setDeck([...SPELLABLE_TERMS].sort(() => Math.random() - 0.5).slice(0, 7));
    setRoundIdx(0);
    setPickedTiles([]);
    setHintUsed(false);
    setScore(0);
    setStatus('playing');
  };

  const handlePickTile = (tile) => {
    if (status !== 'playing' || pickedTiles.some((t) => t.id === tile.id)) return;
    const nextPicked = [...pickedTiles, tile];
    setPickedTiles(nextPicked);

    if (nextPicked.length === targetWord.length) {
      const attempt = nextPicked.map((t) => t.letter).join('');
      if (attempt === targetWord) {
        const gained = hintUsed ? 20 : 35;
        setScore((s) => s + gained);
        setStatus('right');
        fireMiniConfetti();
      } else {
        setStatus('wrong');
      }
    }
  };

  const handleRemoveLast = () => {
    if (status === 'right') return;
    setStatus('playing');
    setPickedTiles((prev) => prev.slice(0, -1));
  };

  const handleHint = () => {
    if (status !== 'playing') return;
    setHintUsed(true);
    const nextPos = pickedTiles.length;
    const neededLetter = targetWord[nextPos];
    const tile = letterBank.find(
      (t) => t.letter === neededLetter && !pickedTiles.some((p) => p.id === t.id)
    );
    if (tile) handlePickTile(tile);
  };

  const handleNext = () => {
    if (roundIdx + 1 >= deck.length) {
      setStatus('finished');
      onScoreEarned?.(score);
      if (score >= 140) fireBigCelebration();
      return;
    }
    setRoundIdx((i) => i + 1);
    setPickedTiles([]);
    setHintUsed(false);
    setStatus('playing');
  };

  if (status === 'finished') {
    return (
      <div className="arcade-board-card">
        <div className="quiz-result">
          <div className="result-trophy" aria-hidden="true">
            🚀🌟
          </div>
          <h3>¡Cohete Lanzado al Espacio OCI!</h3>
          <p className="result-score">
            Puntaje: <strong>{score} puntos</strong>
          </p>
          <p className="result-note">
            ¡Armaste todas las siglas clave letra por letra! Ahora nunca las olvidarás en el examen.
          </p>
          <button type="button" className="btn-primary-action" onClick={handleRestart}>
            <Trophy size={16} aria-hidden="true" />
            <span>Armar otro cohete</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="arcade-board-card">
      <div className="arcade-stats-bar">
        <span>
          <Rocket size={16} aria-hidden="true" /> Sigla <strong>{roundIdx + 1}</strong> /{' '}
          {deck.length}
        </span>
        <span>
          Combustible: <strong>{score} pts</strong>
        </span>
        <button
          type="button"
          className="btn-secondary-action"
          onClick={handleHint}
          disabled={status !== 'playing'}
        >
          <Lightbulb size={15} aria-hidden="true" />
          <span>Pista mágica</span>
        </button>
      </div>

      <div className="balloon-clue-box">
        <span className="glossary-cat-pill">
          {currentItem.category} · {targetWord.length} letras
        </span>
        <h3>🧩 Arma la sigla secreta para cargar el cohete</h3>
        <p className="balloon-clue-main">
          <span aria-hidden="true">{currentItem.emoji}</span> {currentItem.kidMeaning}
        </p>
        <p className="balloon-clue-analogy">
          <strong>🧸 Analogía:</strong> {currentItem.analogy}
        </p>
      </div>

      <div className="speller-slots" aria-label="Letras seleccionadas">
        {Array.from({ length: targetWord.length }).map((_, i) => (
          <div
            key={i}
            className={`speller-slot ${
              status === 'right' ? 'ok' : status === 'wrong' ? 'bad' : ''
            }`}
          >
            {pickedTiles[i]?.letter || ''}
          </div>
        ))}
      </div>

      <div className="speller-bank">
        {letterBank.map((tile) => {
          const used = pickedTiles.some((p) => p.id === tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              className={`letter-tile ${used ? 'used' : ''}`}
              onClick={() => handlePickTile(tile)}
              disabled={used || status !== 'playing'}
            >
              {tile.letter}
            </button>
          );
        })}
      </div>

      <div className="speller-controls">
        {pickedTiles.length > 0 && status !== 'right' && (
          <button type="button" className="btn-secondary-action" onClick={handleRemoveLast}>
            ⌫ Borrar última letra
          </button>
        )}
        {status === 'wrong' && (
          <button
            type="button"
            className="btn-secondary-action"
            onClick={() => {
              setPickedTiles([]);
              setStatus('playing');
            }}
          >
            🔄 Intentar de nuevo
          </button>
        )}
      </div>

      {status === 'wrong' && (
        <div className="balloon-wrong-hint">
          💡 ¡Casi! Revisa la pista y vuelve a acomodar las letras (puedes usar "Pista mágica").
        </div>
      )}

      {status === 'right' && (
        <div className="arcade-win-banner balloon-win-box">
          <strong>
            🚀 ¡DESPEGUE! {currentItem.term} = {currentItem.fullName}
          </strong>
          <button type="button" className="btn-primary-action" onClick={handleNext}>
            <span>{roundIdx + 1 >= deck.length ? 'Lanzar cohete' : 'Siguiente sigla'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
