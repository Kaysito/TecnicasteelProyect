const pool = require('../config/database')

const Usuario = {
  async findAll() {
    const [rows] = await pool.query('SELECT id_usuario, nombre, email, rol, activo, created_at FROM usuarios')
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT id_usuario, nombre, email, rol, activo, created_at FROM usuarios WHERE id_usuario = ?', [id])
    return rows[0]
  },

  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email])
    return rows[0]
  },

  async create({ nombre, email, password_hash, rol }) {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?)',
      [nombre, email, password_hash, rol || 'encargado']
    )
    return result.insertId
  },

  async update(id, fields) {
    const keys = Object.keys(fields)
    if (keys.length === 0) return
    const sets = keys.map(k => `${k} = ?`)
    const values = keys.map(k => fields[k])
    await pool.query(`UPDATE usuarios SET ${sets.join(', ')} WHERE id_usuario = ?`, [...values, id])
  },

  async toggleActive(id) {
    await pool.query('UPDATE usuarios SET activo = NOT activo WHERE id_usuario = ?', [id])
  }
}

module.exports = Usuario
