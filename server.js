const express = require('express');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const session = require('express-session');

const app = express();
const PORT = 3000;
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

// Credenciales de acceso al sistema (hardcodeadas para este proyecto de práctica)
const SYSTEM_CREDENTIALS = {
  username: 'admin',
  password: '1234'
};

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'mi-secreto-docker-practica',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

// Middleware de autenticación para rutas protegidas
function requireAuth(req, res, next) {
  if (req.session && req.session.loggedIn) {
    return next();
  }
  res.status(401).json({ error: 'No autorizado' });
}

// ─── Rutas de autenticación ───────────────────────────────────────────────────

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  if (username === SYSTEM_CREDENTIALS.username && password === SYSTEM_CREDENTIALS.password) {
    req.session.loggedIn = true;
    req.session.username = username;
    return res.json({ success: true });
  }

  res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

app.get('/api/session', (req, res) => {
  res.json({ loggedIn: !!req.session.loggedIn });
});

// ─── Rutas de usuarios ────────────────────────────────────────────────────────

app.get('/api/users', requireAuth, (req, res) => {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Error al leer usuarios' });
  }
});

app.get('/api/users/:id', requireAuth, (req, res) => {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    const users = JSON.parse(data);
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Error al leer usuario' });
  }
});

app.put('/api/users/:id', requireAuth, async (req, res) => {
  try {
    const { nombre, username, email, rol, activo, password } = req.body;

    if (!nombre || !username || !email || !rol) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    const data = fs.readFileSync(USERS_FILE, 'utf8');
    let users = JSON.parse(data);

    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));

    if (userIndex === -1) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const usernameNormalized = username.trim().toLowerCase();
    const existingUsername = users.find(u => u.id !== parseInt(req.params.id) && u.username.toLowerCase() === usernameNormalized);

    if (existingUsername) {
      return res.status(400).json({ error: 'El username ya existe' });
    }

    const updatedUser = {
      ...users[userIndex],
      nombre: nombre.trim(),
      username: usernameNormalized,
      email: email.trim(),
      rol,
      activo: typeof activo === 'boolean' ? activo : true
    };

    if (password && password.trim()) {
      updatedUser.password = await bcrypt.hash(password.trim(), 10);
    }

    users[userIndex] = updatedUser;
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    res.json(users[userIndex]);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
});

// ─── Rutas de páginas HTML ────────────────────────────────────────────────────

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/users', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'users.html'));
});

app.get('/edit-user', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'edit-user.html'));
});

// ─── Inicio del servidor ──────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
