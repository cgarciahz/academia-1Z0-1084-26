import {
  CheckCircle2,
  Circle,
  Lightbulb,
  Sparkles,
  Compass,
  BookOpenCheck,
  AlertTriangle
} from 'lucide-react';
import GlossaryText from './GlossaryText';

export default function ConceptCard({
  concept,
  world,
  isLearned,
  onToggleLearned,
  expandDeepDive,
  onOpenGlossaryTerm
}) {
  return (
    <article
      className={`concept-card ${isLearned ? 'is-learned' : ''}`}
      style={{ '--world-accent': world.accent, '--world-soft': world.accentSoft }}
    >
      <div className="concept-card-header">
        <div className="concept-title-group">
          <span className="concept-emoji" aria-hidden="true">
            {concept.emoji}
          </span>
          <div>
            <span className="concept-domain-tag">
              Mundo {world.number} · {world.domainName} ({world.weight}%)
            </span>
            <h3 className="concept-official-name">{concept.officialName}</h3>
          </div>
        </div>

        <button
          type="button"
          className={`btn-learn ${isLearned ? 'learned' : ''}`}
          onClick={() => onToggleLearned(concept.id)}
          aria-pressed={isLearned}
        >
          {isLearned ? (
            <>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>¡Aprendido! ⭐</span>
            </>
          ) : (
            <>
              <Circle size={18} aria-hidden="true" />
              <span>Marcar aprendido</span>
            </>
          )}
        </button>
      </div>

      <div className="concept-sections">
        <div className="concept-box box-kid">
          <div className="box-label">
            <Sparkles size={16} aria-hidden="true" />
            <span>Explicación súper fácil (nivel 8 años · clic en siglas subrayadas)</span>
          </div>
          <p>
            <GlossaryText text={concept.kidExplanation} onOpenTerm={onOpenGlossaryTerm} />
          </p>
        </div>

        <div className="concept-box box-analogy">
          <div className="box-label">
            <Compass size={16} aria-hidden="true" />
            <span>Analogía del mundo real</span>
          </div>
          <p>
            <GlossaryText text={concept.analogy} onOpenTerm={onOpenGlossaryTerm} />
          </p>
        </div>

        <div className="concept-box box-trick">
          <div className="box-label">
            <Lightbulb size={16} aria-hidden="true" />
            <span>Truco secreto de memoria para el examen</span>
          </div>
          <p>
            <GlossaryText text={concept.memoryTrick} onOpenTerm={onOpenGlossaryTerm} />
          </p>
        </div>

        <details
          key={`${concept.id}-${expandDeepDive ? 'open' : 'closed'}`}
          className="deep-dive-details"
          open={expandDeepDive}
        >
          <summary className="deep-dive-summary">
            <BookOpenCheck size={16} aria-hidden="true" />
            <span>Modo Pro: Detalle Técnico + Trampa del Examen</span>
          </summary>

          <div className="deep-dive-content">
            <div className="concept-box box-deep">
              <div className="box-label">
                <BookOpenCheck size={15} aria-hidden="true" />
                <span>Lo que debes dominar a fondo (comandos, límites y arquitectura)</span>
              </div>
              <p>
                <GlossaryText text={concept.deepDive} onOpenTerm={onOpenGlossaryTerm} />
              </p>
            </div>

            <div className="concept-box box-trap">
              <div className="box-label">
                <AlertTriangle size={15} aria-hidden="true" />
                <span>⚠️ Trampa típica del examen 1Z0-1084-26</span>
              </div>
              <p>
                <GlossaryText text={concept.examTrap} onOpenTerm={onOpenGlossaryTerm} />
              </p>
            </div>
          </div>
        </details>
      </div>

      <div className="concept-tags" aria-label="Palabras clave">
        {concept.tags.map((tag) => (
          <span key={tag} className="tag-chip">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}
