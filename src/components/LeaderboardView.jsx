import { Trophy, RefreshCw, Users } from 'lucide-react';
import { RANKS } from '../data/ociCurriculum';

function getRankForPercent(percent) {
  let matched = RANKS[0];
  for (const r of RANKS) {
    if (percent >= r.minPercent) matched = r;
  }
  return matched;
}

export default function LeaderboardView({
  users,
  currentUsername,
  totalConcepts,
  totalQuizzes,
  onRefresh,
  evictedNotice
}) {
  return (
    <section className="leaderboard-section" aria-labelledby="leaderboard-heading">
      <div className="section-heading-row">
        <div>
          <h2 id="leaderboard-heading" className="section-title">
            🏆 Tabla de Progreso de Usuarios ({users.length}/10)
          </h2>
          <p className="section-desc">
            Se guardan máximo <strong>10 usuarios únicos</strong>. Si entra el usuario #11, el
            sistema elimina automáticamente al que tenga el <strong>menor progreso</strong>.
          </p>
        </div>

        <button type="button" className="btn-secondary-action" onClick={onRefresh}>
          <RefreshCw size={15} aria-hidden="true" />
          <span>Actualizar tabla</span>
        </button>
      </div>

      {evictedNotice && <div className="evicted-banner">ℹ️ {evictedNotice}</div>}

      <div className="leaderboard-card">
        {users.length === 0 ? (
          <div className="empty-state">
            <Users size={32} aria-hidden="true" />
            <p>Aún no hay usuarios registrados.</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Usuario</th>
                  <th>Rango</th>
                  <th>Progreso Global</th>
                  <th>Fichas</th>
                  <th>Quizzes</th>
                  <th>Examen EN</th>
                  <th>Arcade</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, idx) => {
                  const isMe =
                    currentUsername && u.username.toLowerCase() === currentUsername.toLowerCase();
                  const rank = getRankForPercent(u.globalPercent || 0);
                  const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}`;

                  return (
                    <tr key={u.key} className={isMe ? 'is-me-row' : ''}>
                      <td className="pos-cell">{medal}</td>
                      <td>
                        <strong>{u.username}</strong>
                        {isMe && <span className="me-badge">Tú</span>}
                      </td>
                      <td>
                        <span className="rank-mini" style={{ '--rank-color': rank.color }}>
                          {rank.emoji} {rank.title}
                        </span>
                      </td>
                      <td>
                        <div className="table-progress-cell">
                          <div className="table-progress-track">
                            <div
                              className="table-progress-fill"
                              style={{ width: `${u.globalPercent || 0}%` }}
                            />
                          </div>
                          <strong>{u.globalPercent || 0}%</strong>
                        </div>
                      </td>
                      <td>
                        {u.learnedConcepts?.length || 0}/{totalConcepts}
                      </td>
                      <td>
                        {u.passedQuizzes?.length || 0}/{totalQuizzes}
                      </td>
                      <td>
                        {u.englishBestScore !== null && u.englishBestScore !== undefined
                          ? `${u.englishBestScore}%`
                          : '—'}
                      </td>
                      <td>
                        <Trophy size={13} aria-hidden="true" /> {u.arcadeBestScore || 0}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
