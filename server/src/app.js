const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const herramientasRoutes = require('./routes/herramientas');
const prestamosRoutes = require('./routes/prestamos');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/herramientas', herramientasRoutes);
app.use('/api/prestamos', prestamosRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

module.exports = app;
