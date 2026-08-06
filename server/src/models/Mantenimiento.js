const pool = require('../config/database')

const Mantenimiento = {
  async findAll(filtros = {}) {
    let sql = `SELECT m.*, h.nombre AS herramienta_nombre, h.ubicacion
               FROM mantenimientos m
               JOIN herramientas h ON m.id_herramienta = h.id_herramienta
               WHERE 1=1`
    const params = []
    if (filtros.estado) { sql += ' AND m.estado = ?'; params.push(filtros.estado) }
    if (filtros.id_herramienta) { sql += ' AND m.id_herramienta = ?'; params.push(filtros.id_herramienta) }
    sql += ' ORDER BY m.created_at DESC'
    const [rows] = await pool.query(sql, params)
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT m.*, h.nombre AS herramienta_nombre, h.ubicacion
       FROM mantenimientos m
       JOIN herramientas h ON m.id_herramienta = h.id_herramienta
       WHERE m.id_mantenimiento = ?`, [id]
    )
    return rows[0]
  },

  async create(data) {
    const [result] = await pool.query(
      `INSERT INTO mantenimientos (id_herramienta, tipo, descripcion, fecha_programada, costo, responsable, estado)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [data.id_herramienta, data.tipo, data.descripcion, data.fecha_programada || null,
       data.costo || 0, data.responsable || null, 'pendiente']
    )
    return result.insertId
  },

  async update(id, data) {
    const keys = Object.keys(data)
    if (keys.length === 0) return
    const sets = keys.map(k => `${k} = ?`)
    const values = keys.map(k => data[k])
    await pool.query(`UPDATE mantenimientos SET ${sets.join(', ')} WHERE id_mantenimiento = ?`, [...values, id])
  }
}

module.exports = Mantenimiento
