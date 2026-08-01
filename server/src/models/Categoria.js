const pool = require('../config/database')

const Categoria = {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM categorias WHERE activo = true ORDER BY nombre')
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM categorias WHERE id_categoria = ?', [id])
    return rows[0]
  },

  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO categorias (nombre, descripcion, plazo_devolucion) VALUES (?, ?, ?)',
      [data.nombre, data.descripcion, data.plazo_devolucion || 1]
    )
    return result.insertId
  }
}

module.exports = Categoria
