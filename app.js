// PRIMERO: Cargar dotenv AL PRINCIPIO
require('dotenv').config();

// AHORA sí, el resto
// require('newrelic'); // Comentado temporalmente

const express = require('express');
const session = require('express-session');
const passport = require('./middleware/passport');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// Inicializar Passport
app.use(passport.initialize());
app.use(passport.session());

// Rutas
app.use('/auth', require('./routes/auth'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: 'Bienvenido a Node OAuth Boilerplate',
    status: 'online',
    environment: process.env.NODE_ENV
  });
});

app.get('/dashboard', (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: 'No autenticado' });
  }
  res.json({ 
    user: req.user,
    message: 'Bienvenido a tu dashboard'
  });
});

module.exports = app;