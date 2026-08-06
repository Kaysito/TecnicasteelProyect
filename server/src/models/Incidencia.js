const pool = require('../config/database')

const Incidencia = {
  async findAll(filtros = {}) {
    let sql = `SELECT i.*, h.nombre AS herramienta_nombre, e.nombre AS reportado_por_nombre
               FROM incidencias i
               LEFT JOIN herramientas h ON i.id_herramienta = h.id_herramienta
               LEFT JOIN empleados e ON i.reportado_por = e.id_empleado
               WHERE 1=1`
    const params = []
    if (filtros.estado) { sql += ' AND i.estado = ?'; params.push(filtros.estado) }
    if (filtros.tipo) { sql += ' AND i.tipo = ?'; params.push(filtros.tipo) }
    sql += ' ORDER BY i.created_at DESC'
    const [rows] = await pool.query(sql, params)
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT i.*, h.nombre AS herramienta_nombre, e.nombre AS reportado_por_nombre
       FROM incidencias i
       LEFT JOIN herramientas h ON i.id_herramienta = h.id_herramienta
       LEFT JOIN empleados e ON i.reportado_por = e.id_empleado
       WHERE i.id_incidencia = ?`, [id]
    )
    return rows[0]
  },

  async create(data) {
    const [result] = await pool.query(
      `INSERT INTO incidencias (id_herramienta, titulo, descripcion, tipo, estado, reportado_por)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.id_herramienta || null, data.titulo, data.descripcion, data.tipo || 'otro',
       'reportado', data.reportado_por || null]
    )
    return result.insertId
  },

  async update(id, data) {
    const keys = Object.keys(data)
    if (keys.length === 0) return
    const sets = keys.map(k => `${k} = ?`)
    const values = keys.map(k => data[k])
    await pool.query(`UPDATE incidencias SET ${sets.join(', ')} WHERE id_incidencia = ?`, [...values, id])
  }
}

module.exports = Incidencia
