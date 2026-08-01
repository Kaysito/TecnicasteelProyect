const pool = require('../config/database')

const Alerta = {
  async findAll(leida = false) {
    const [rows] = await pool.query(
      `SELECT a.*, p.id_herramienta, h.nombre AS herramienta_nombre, e.nombre AS empleado_nombre
       FROM alertas a
       JOIN prestamos p ON a.id_prestamo = p.id_prestamo
       JOIN herramientas h ON p.id_herramienta = h.id_herramienta
       JOIN empleados e ON p.id_empleado = e.id_empleado
       WHERE a.leida = ?
       ORDER BY a.created_at DESC`, [leida ? 1 : 0]
    )
    return rows
  },

  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO alertas (id_prestamo, tipo, mensaje) VALUES (?, ?, ?)',
      [data.id_prestamo, data.tipo, data.mensaje]
    )
    return result.insertId
  },

  async marcarLeida(id) {
    await pool.query('UPDATE alertas SET leida = true WHERE id_alerta = ?', [id])
  },

  async countNoLeidas() {
    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM alertas WHERE leida = false')
    return rows[0].total
  },

  async generarAlertasVencidas() {
    const [vencidos] = await pool.query(
      `SELECT p.id_prestamo, h.nombre AS herramienta, e.nombre AS empleado
       FROM prestamos p
       JOIN herramientas h ON p.id_herramienta = h.id_herramienta
       JOIN empleados e ON p.id_empleado = e.id_empleado
       WHERE p.estado = 'vencido'
       AND NOT EXISTS (SELECT 1 FROM alertas WHERE id_prestamo = p.id_prestamo AND tipo = 'vencido')`
    )
    for (const v of vencidos) {
      await Alerta.create({
        id_prestamo: v.id_prestamo,
        tipo: 'vencido',
        mensaje: `Préstamo vencido: ${v.herramienta} - ${v.empleado}`
      })
    }
    return vencidos.length
  }
}

module.exports = Alerta
