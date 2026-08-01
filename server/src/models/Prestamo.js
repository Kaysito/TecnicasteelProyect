const pool = require('../config/database')

const Prestamo = {
  async findAll(filtros = {}) {
    let sql = `SELECT p.*, h.nombre AS herramienta_nombre, h.num_serie, e.nombre AS empleado_nombre, u.nombre AS registrado_por
               FROM prestamos p
               JOIN herramientas h ON p.id_herramienta = h.id_herramienta
               JOIN empleados e ON p.id_empleado = e.id_empleado
               JOIN usuarios u ON p.id_usuario_registro = u.id_usuario
               WHERE 1=1`
    const params = []
    if (filtros.estado) { sql += ' AND p.estado = ?'; params.push(filtros.estado) }
    if (filtros.id_herramienta) { sql += ' AND p.id_herramienta = ?'; params.push(filtros.id_herramienta) }
    if (filtros.id_empleado) { sql += ' AND p.id_empleado = ?'; params.push(filtros.id_empleado) }
    sql += ' ORDER BY p.fecha_prestamo DESC'
    const [rows] = await pool.query(sql, params)
    return rows
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT p.*, h.nombre AS herramienta_nombre, h.num_serie, e.nombre AS empleado_nombre, u.nombre AS registrado_por
       FROM prestamos p
       JOIN herramientas h ON p.id_herramienta = h.id_herramienta
       JOIN empleados e ON p.id_empleado = e.id_empleado
       JOIN usuarios u ON p.id_usuario_registro = u.id_usuario
       WHERE p.id_prestamo = ?`, [id]
    )
    return rows[0]
  },

  async findActivos() {
    const [rows] = await pool.query(
      `SELECT p.*, h.nombre AS herramienta_nombre, e.nombre AS empleado_nombre
       FROM prestamos p
       JOIN herramientas h ON p.id_herramienta = h.id_herramienta
       JOIN empleados e ON p.id_empleado = e.id_empleado
       WHERE p.estado = 'activo'`
    )
    return rows
  },

  async create(data) {
    const [result] = await pool.query(
      `INSERT INTO prestamos (id_herramienta, id_empleado, id_usuario_registro, fecha_devolucion_esperada, notas)
       VALUES (?, ?, ?, ?, ?)`,
      [data.id_herramienta, data.id_empleado, data.id_usuario_registro, data.fecha_devolucion_esperada, data.notas]
    )
    return result.insertId
  },

  async registrarDevolucion(id) {
    await pool.query(
      `UPDATE prestamos SET estado = 'devuelto', fecha_devolucion_real = NOW() WHERE id_prestamo = ?`,
      [id]
    )
  },

  async marcarVencidos() {
    const [rows] = await pool.query(
      `UPDATE prestamos SET estado = 'vencido'
       WHERE estado = 'activo' AND fecha_devolucion_esperada < NOW()`
    )
    return rows.affectedRows
  },

  async marcarVencidos() {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query(
        `UPDATE prestamos SET estado = 'vencido'
         WHERE estado = 'activo' AND fecha_devolucion_esperada < NOW()`
      )
      if (result.affectedRows > 0) {
        await connection.query(
          `INSERT INTO alertas (id_prestamo, tipo, mensaje)
           SELECT p.id_prestamo, 'vencido', CONCAT('Préstamo vencido: ', h.nombre, ' - ', e.nombre)
           FROM prestamos p
           JOIN herramientas h ON p.id_herramienta = h.id_herramienta
           JOIN empleados e ON p.id_empleado = e.id_empleado
           WHERE p.estado = 'vencido'
             AND NOT EXISTS (
               SELECT 1 FROM alertas a
               WHERE a.id_prestamo = p.id_prestamo AND a.tipo = 'vencido'
             )`
        )
      }
      return result.affectedRows
    } finally {
      connection.release()
    }
  },

  async getRecent(limit = 10) {
    const [rows] = await pool.query(
      `SELECT p.*, h.nombre AS herramienta_nombre, e.nombre AS empleado_nombre
       FROM prestamos p
       JOIN herramientas h ON p.id_herramienta = h.id_herramienta
       JOIN empleados e ON p.id_empleado = e.id_empleado
       ORDER BY p.fecha_prestamo DESC LIMIT ?`, [limit]
    )
    return rows
  }
}

module.exports = Prestamo
