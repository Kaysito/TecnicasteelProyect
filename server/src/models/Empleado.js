const pool = require('../config/database')

const Empleado = {
  async findAll(activo = true) {
    const [rows] = await pool.query(
      'SELECT * FROM empleados WHERE activo = ? ORDER BY nombre', [activo ? 1 : 0]
    )
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM empleados WHERE id_empleado = ?', [id])
    return rows[0]
  },

  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO empleados (nombre, area, telefono, email) VALUES (?, ?, ?, ?)',
      [data.nombre, data.area, data.telefono, data.email]
    )
    return result.insertId
  },

  async update(id, data) {
    const keys = Object.keys(data)
    if (keys.length === 0) return
    const sets = keys.map(k => `${k} = ?`)
    const values = keys.map(k => data[k])
    await pool.query(`UPDATE empleados SET ${sets.join(', ')} WHERE id_empleado = ?`, [...values, id])
  },

  async toggleActive(id) {
    await pool.query('UPDATE empleados SET activo = NOT activo WHERE id_empleado = ?', [id])
  }
}

module.exports = Empleado
