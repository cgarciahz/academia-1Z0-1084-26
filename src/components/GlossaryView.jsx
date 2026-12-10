import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, BookMarked } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { BalloonPopGame, RocketSpellerGame } from './DictionaryGames';

const CATEGORIES = ['Todas', 'Bases OCI', 'Contenedores', 'Serverless', 'Seguridad', 'Observabilidad'];

export function GlossaryModal({ entry, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (entry && !dialog.open) {
      dialog.showModal();
    } else if (!entry && dialog.open) {
      dialog.close();
    }
  }, [entry]);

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
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) dialogRef.current.returnValue = '';
    onClose();
  };

  if (!entry) {
    return <dialog ref={dialogRef} className="quest-dialog glossary-dialog" aria-label="Diccionario rápido" />;
  }

  return (
    <dialog
      ref={dialogRef}
      className="quest-dialog glossary-dialog"
      aria-labelledby="glossary-modal-title"
      closedby="any"
      onClose={handleClose}
    >
      <div className="glossary-modal-shell">
        <div className="glossary-modal-header">
          <div className="glossary-modal-title-row">
            <span className="glossary-modal-emoji" aria-hidden="true">
              {entry.emoji}
            </span>
            <div>
              <span className="glossary-cat-pill">{entry.category}</span>
              <h1 id="glossary-modal-title">{entry.term}</h1>
              <p className="glossary-fullname">{entry.fullName}</p>
            </div>
          </div>
          <button
            type="button"
            className="dialog-close-btn dark-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar diccionario"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="glossary-modal-body">
          <div className="concept-box box-kid">
            <div className="box-label">🧒 ¿Qué significa en palabras fáciles?</div>
            <p>{entry.kidMeaning}</p>
          </div>
          <div className="concept-box box-analogy">
            <div className="box-label">🧸 Comparación de la vida real</div>
            <p>{entry.analogy}</p>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function GlossaryView({ onScoreEarned }) {
  const [subMode, setSubMode] = useState('dictionary'); // dictionary | balloons | rocket
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todas');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (category !== 'Todas' && item.category !== category) return false;
      if (!q) return true;
      return `${item.term} ${item.fullName} ${item.kidMeaning} ${item.analogy}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  return (
    <section className="glossary-view" aria-labelledby="glossary-view-heading">
      <div className="section-heading-row">
        <div>
          <h2 id="glossary-view-heading" className="section-title">
            📖 Diccionario Mágico + Juegos de Siglas
          </h2>
          <p className="section-desc">
            Lee las <strong>{GLOSSARY_TERMS.length} siglas clave</strong> en lenguaje fácil o
            practícalas jugando a <strong>🎈 Explotar Globos</strong> y{' '}
            <strong>🚀 Armar la Sigla</strong> para que nunca se te olviden.
          </p>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Modo del diccionario">
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'dictionary'}
            className={`filter-pill ${subMode === 'dictionary' ? 'active' : ''}`}
            onClick={() => setSubMode('dictionary')}
          >
            📖 Ver Diccionario
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'balloons'}
            className={`filter-pill ${subMode === 'balloons' ? 'active' : ''}`}
            onClick={() => setSubMode('balloons')}
          >
            🎈 Explota el Globo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'rocket'}
            className={`filter-pill ${subMode === 'rocket' ? 'active' : ''}`}
            onClick={() => setSubMode('rocket')}
          >
            🚀 Arma la Sigla
          </button>
        </div>
      </div>

      {subMode === 'balloons' && <BalloonPopGame onScoreEarned={onScoreEarned} />}
      {subMode === 'rocket' && <RocketSpellerGame onScoreEarned={onScoreEarned} />}

      {subMode === 'dictionary' && (
        <>
          <div className="study-toolbar">
            <div className="search-box">
              <Search size={20} className="search-icon" aria-hidden="true" />
              <label htmlFor="glossary-search" className="sr-only">
                Buscar sigla o término
              </label>
              <input
                id="glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Escribe cualquier sigla que no entiendas: OCI, OKE, Pod, JWT, MQL, KMS..."
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda del diccionario"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="filter-pills" role="group" aria-label="Categorías del diccionario">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="glossary-grid">
            {filtered.map((item) => (
              <article key={item.term} className="glossary-card">
                <div className="glossary-card-top">
                  <span className="glossary-card-emoji" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <div>
                    <div className="glossary-term-row">
                      <h3>{item.term}</h3>
                      <span className="glossary-cat-pill">{item.category}</span>
                    </div>
                    <p className="glossary-fullname">{item.fullName}</p>
                  </div>
                </div>
                <p className="glossary-meaning">{item.kidMeaning}</p>
                <p className="glossary-analogy">
                  <BookMarked size={14} aria-hidden="true" /> <strong>Como en la vida real:</strong>{' '}
                  {item.analogy}
                </p>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
