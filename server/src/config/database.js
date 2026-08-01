require('dotenv').config()
const mysql = require('mysql2/promise')
const fs = require('fs')
const path = require('path')

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    ca: fs.readFileSync(path.join(__dirname, 'ca.pem')),
    rejectUnauthorized: true
  }
})

// Verificar conexión al iniciar
pool.getConnection()
  .then(connection => {
    console.log('✓ Conectado a la base de datos Aiven correctamente')
    connection.release()
  })
  .catch(err => {
    console.error('✗ Error de conexión a la base de datos:', err.message)
  })

module.exports = pool
