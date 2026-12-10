import { useState } from 'react';
import { UserCheck, Sparkles, Users } from 'lucide-react';

export default function UserGateModal({ existingUsers, onLogin, loading, errorMsg }) {
  const [usernameInput, setUsernameInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = usernameInput.trim();
    if (cleaned.length < 2) return;
    onLogin(cleaned);
  };

  return (
    <div className="user-gate-backdrop" role="region" aria-labelledby="user-gate-title">
      <div className="user-gate-card">
        <div className="user-gate-icon" aria-hidden="true">
          ☁️🚀
        </div>
        <span className="hero-chip">
          <Sparkles size={15} aria-hidden="true" /> OCI Cloud Quest 2026 · 1Z0-1084-26
        </span>
        <h1 id="user-gate-title">¡Hola, Explorador! ¿Cómo te llamas?</h1>
        <p className="user-gate-desc">
          Escribe tu <strong>nombre de usuario único</strong> (sin contraseñas) para guardar tu
          avance automáticamente y aparecer en la <strong>Tabla de Progreso</strong>. Si ya
          entraste antes, escribe el mismo nombre para cargar tu progreso.
        </p>

        <form onSubmit={handleSubmit} className="user-gate-form">
          <label htmlFor="username-input" className="sr-only">
            Nombre de usuario único
          </label>
          <input
            id="username-input"
            type="text"
            minLength={2}
            maxLength={24}
            required
            autoFocus
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            placeholder="Ej. pedroPascal, CloudNinja, AstroBot..."
            disabled={loading}
          />
          <button
            type="submit"
            className="btn-mock-exam"
            disabled={loading || usernameInput.trim().length < 2}
          >
            <UserCheck size={18} aria-hidden="true" />
            <span>{loading ? 'Cargando tu progreso...' : 'Entrar a la Aventura'}</span>
          </button>
        </form>

        {errorMsg && <p className="user-gate-error">{errorMsg}</p>}

        {existingUsers.length > 0 && (
          <div className="quick-users-block">
            <p className="quick-users-label">
              <Users size={15} aria-hidden="true" /> Usuarios actuales ({existingUsers.length}/10) —
              clic para continuar tu avance:
            </p>
            <div className="quick-users-chips">
              {existingUsers.map((u) => (
                <button
                  key={u.key}
                  type="button"
                  className="quick-user-chip"
                  onClick={() => onLogin(u.username)}
                  disabled={loading}
                >
                  <strong>{u.username}</strong>
                  <span>{u.globalPercent}%</span>
                </button>
              ))}
            </div>
            {existingUsers.length >= 10 && (
              <p className="user-gate-limit-note">
                ⚠️ Límite lleno (10/10): si entra un usuario nuevo, se reemplazará automáticamente
                al usuario con menor porcentaje de progreso.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
