const pool = require('../config/database')

const Herramienta = {
  async findAll(filtros = {}) {
    let sql = `SELECT h.*, c.nombre AS categoria_nombre, c.plazo_devolucion AS plazo_devolucion
               FROM herramientas h
               JOIN categorias c ON h.id_categoria = c.id_categoria
               WHERE 1=1`
    const params = []
    if (filtros.estado) { sql += ' AND h.estado = ?'; params.push(filtros.estado) }
    if (filtros.id_categoria) { sql += ' AND h.id_categoria = ?'; params.push(filtros.id_categoria) }
    if (filtros.busqueda) { sql += ' AND (h.nombre LIKE ? OR h.num_serie LIKE ?)'; params.push(`%${filtros.busqueda}%`, `%${filtros.busqueda}%`) }
    sql += ' ORDER BY h.nombre'
    const [rows] = await pool.query(sql, params)
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT h.*, c.nombre AS categoria_nombre, c.plazo_devolucion AS plazo_devolucion
       FROM herramientas h
       JOIN categorias c ON h.id_categoria = c.id_categoria
       WHERE h.id_herramienta = ?`, [id]
    )
    return rows[0]
  },

  async create(data) {
    const [result] = await pool.query(
      `INSERT INTO herramientas (nombre, descripcion, id_categoria, num_serie, cantidad_total, cantidad_disponible, ubicacion, estado)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.nombre, data.descripcion, data.id_categoria, data.num_serie,
       data.cantidad_total, data.cantidad_total, data.ubicacion, 'disponible']
    )
    return result.insertId
  },

  async update(id, data) {
    const keys = Object.keys(data)
    if (keys.length === 0) return
    const sets = keys.map(k => `${k} = ?`)
    const values = keys.map(k => data[k])
    await pool.query(`UPDATE herramientas SET ${sets.join(', ')} WHERE id_herramienta = ?`, [...values, id])
  },

  async updateQr(id, qrUrl) {
    await pool.query('UPDATE herramientas SET qr_code_url = ? WHERE id_herramienta = ?', [qrUrl, id])
  },

  async updateDisponibilidad(id, cantidad) {
    await pool.query('UPDATE herramientas SET cantidad_disponible = ? WHERE id_herramienta = ?', [cantidad, id])
  },

  async getDashboard() {
    const [total] = await pool.query('SELECT COUNT(*) AS total FROM herramientas')
    const [disponibles] = await pool.query("SELECT COUNT(*) AS total FROM herramientas WHERE estado = 'disponible'")
    const [prestadas] = await pool.query("SELECT COUNT(*) AS total FROM herramientas WHERE estado = 'prestada'")
    const [mantenimiento] = await pool.query("SELECT COUNT(*) AS total FROM herramientas WHERE estado = 'mantenimiento'")
    return {
      total: total[0].total,
      disponibles: disponibles[0].total,
      prestadas: prestadas[0].total,
      mantenimiento: mantenimiento[0].total
    }
  }
}

module.exports = Herramienta
