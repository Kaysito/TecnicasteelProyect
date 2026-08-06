require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const authRoutes = require('./routes/auth')
const herramientaRoutes = require('./routes/herramientas')
const prestamoRoutes = require('./routes/prestamos')
const empleadoRoutes = require('./routes/empleados')
const reporteRoutes = require('./routes/reportes')
const alertaRoutes = require('./routes/alertas')
const categoriaRoutes = require('./routes/categorias')
const dashboardRoutes = require('./routes/dashboard')
const mantenimientoRoutes = require('./routes/mantenimientos')
const incidenciaRoutes = require('./routes/incidencias')

const app = express()

app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }))

app.use(cors({
  origin: process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { mensaje: 'Demasiados intentos de inicio de sesión. Intente en 15 minutos.' },
  standardHeaders: true,
  legacyHeaders: false
})
app.use('/api/auth/login', loginLimiter)

app.use('/api/auth', authRoutes)
app.use('/api/herramientas', herramientaRoutes)
app.use('/api/prestamos', prestamoRoutes)
app.use('/api/empleados', empleadoRoutes)
app.use('/api/reportes', reporteRoutes)
app.use('/api/alertas', alertaRoutes)
app.use('/api/categorias', categoriaRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/mantenimientos', mantenimientoRoutes)
app.use('/api/incidencias', incidenciaRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', version: '1.0.0' })
})

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Endpoint no encontrado' })
})

app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(err.status || 500).json({
    mensaje: process.env.NODE_ENV === 'production' ? 'Error interno del servidor' : err.message
  })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})
