import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const distPath = path.join(__dirname, 'dist');
const dataDir = path.join(__dirname, 'data');
const usersFile = path.join(dataDir, 'users.json');
const MAX_USERS = 10;

app.disable('x-powered-by');
app.use(express.json({ limit: '256kb' }));

let writeQueue = Promise.resolve();

function sanitizeUsername(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/\s+/g, ' ').slice(0, 24);
}

function normalizeKey(username) {
  return username.toLowerCase();
}

async function readUsers() {
  try {
    const raw = await fs.readFile(usersFile, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeUsers(users) {
  await fs.mkdir(dataDir, { recursive: true });
  const tmpFile = `${usersFile}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(users, null, 2), 'utf8');
  await fs.rename(tmpFile, usersFile);
}

function withUserLock(fn) {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => {});
  return next;
}

function createEmptyUser(username) {
  const now = new Date().toISOString();
  return {
    key: normalizeKey(username),
    username,
    learnedConcepts: [],
    passedQuizzes: [],
    globalPercent: 0,
    englishBestScore: null,
    arcadeBestScore: 0,
    createdAt: now,
    updatedAt: now
  };
}

function sortLeaderboard(users) {
  return [...users].sort((a, b) => {
    if ((b.globalPercent || 0) !== (a.globalPercent || 0)) {
      return (b.globalPercent || 0) - (a.globalPercent || 0);
    }
    if ((b.learnedConcepts?.length || 0) !== (a.learnedConcepts?.length || 0)) {
      return (b.learnedConcepts?.length || 0) - (a.learnedConcepts?.length || 0);
    }
    return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime();
  });
}

function enforceMaxUsers(users, protectedKey) {
  let list = [...users];
  let evictedUser = null;

  while (list.length > MAX_USERS) {
    const candidates = list.filter((u) => u.key !== protectedKey);
    if (candidates.length === 0) break;

    candidates.sort((a, b) => {
      if ((a.globalPercent || 0) !== (b.globalPercent || 0)) {
        return (a.globalPercent || 0) - (b.globalPercent || 0);
      }
      if ((a.learnedConcepts?.length || 0) !== (b.learnedConcepts?.length || 0)) {
        return (a.learnedConcepts?.length || 0) - (b.learnedConcepts?.length || 0);
      }
      return new Date(a.updatedAt || 0).getTime() - new Date(b.updatedAt || 0).getTime();
    });

    const lowest = candidates[0];
    evictedUser = lowest.username;
    list = list.filter((u) => u.key !== lowest.key);
  }

  return { list, evictedUser };
}

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', app: 'oci-developer-quest-2026' });
});

// List all users (max 10) sorted by progress
app.get('/api/users', async (_req, res) => {
  try {
    const users = await readUsers();
    res.json({ users: sortLeaderboard(users), maxUsers: MAX_USERS });
  } catch {
    res.status(500).json({ error: 'No se pudo cargar la tabla de usuarios.' });
  }
});

// Login or create user by unique username (no password)
app.post('/api/users/login', async (req, res) => {
  const username = sanitizeUsername(req.body?.username);
  if (username.length < 2) {
    return res.status(400).json({ error: 'El nombre de usuario debe tener al menos 2 caracteres.' });
  }

  try {
    const result = await withUserLock(async () => {
      const users = await readUsers();
      const key = normalizeKey(username);
      const existing = users.find((u) => u.key === key);

      if (existing) {
        existing.updatedAt = new Date().toISOString();
        await writeUsers(users);
        return { user: existing, isNew: false, evictedUser: null, users: sortLeaderboard(users) };
      }

      const newUser = createEmptyUser(username);
      const { list, evictedUser } = enforceMaxUsers([...users, newUser], key);
      await writeUsers(list);
      return { user: newUser, isNew: true, evictedUser, users: sortLeaderboard(list) };
    });

    res.json(result);
  } catch {
    res.status(500).json({ error: 'No se pudo iniciar sesión con ese usuario.' });
  }
});

// Save progress for an active user
app.put('/api/users/:username/progress', async (req, res) => {
  const username = sanitizeUsername(req.params.username);
  if (!username) {
    return res.status(400).json({ error: 'Usuario inválido.' });
  }

  try {
    const result = await withUserLock(async () => {
      const users = await readUsers();
      const key = normalizeKey(username);
      let user = users.find((u) => u.key === key);

      if (!user) {
        user = createEmptyUser(username);
        users.push(user);
      }

      const {
        learnedConcepts,
        passedQuizzes,
        globalPercent,
        englishBestScore,
        arcadeBestScore
      } = req.body || {};

      if (Array.isArray(learnedConcepts)) {
        user.learnedConcepts = [...new Set(learnedConcepts.filter((x) => typeof x === 'string'))];
      }
      if (Array.isArray(passedQuizzes)) {
        user.passedQuizzes = [...new Set(passedQuizzes.filter((x) => typeof x === 'string'))];
      }
      if (typeof globalPercent === 'number' && Number.isFinite(globalPercent)) {
        user.globalPercent = Math.max(0, Math.min(100, Math.round(globalPercent)));
      }
      if (typeof englishBestScore === 'number' && Number.isFinite(englishBestScore)) {
        user.englishBestScore =
          user.englishBestScore === null
            ? Math.round(englishBestScore)
            : Math.max(user.englishBestScore, Math.round(englishBestScore));
      } else if (englishBestScore === null) {
        user.englishBestScore = null;
      }
      if (typeof arcadeBestScore === 'number' && Number.isFinite(arcadeBestScore)) {
        user.arcadeBestScore = Math.max(user.arcadeBestScore || 0, Math.round(arcadeBestScore));
      }

      user.updatedAt = new Date().toISOString();

      const { list } = enforceMaxUsers(users, key);
      await writeUsers(list);
      return { user, users: sortLeaderboard(list) };
    });

    res.json(result);
  } catch {
    res.status(500).json({ error: 'No se pudo guardar el progreso del usuario.' });
  }
});

app.use(
  express.static(distPath, {
    maxAge: '1h',
    etag: true
  })
);

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const server = app.listen(PORT, HOST, () => {
  console.log(`OCI Cloud Quest 2026 listo en http://${HOST}:${PORT}`);
});

process.on('SIGTERM', () => {
  server.close(() => {
    process.exit(0);
  });
});
