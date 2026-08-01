const pool = require('../config/database')
const { success, error } = require('../utils/response')

exports.prestamos = async (req, res) => {
  try {
    const { desde, hasta, empleado_id } = req.query
    let sql = `SELECT p.*, h.nombre AS herramienta_nombre, e.nombre AS empleado_nombre, u.nombre AS registrado_por
               FROM prestamos p
               JOIN herramientas h ON p.id_herramienta = h.id_herramienta
               JOIN empleados e ON p.id_empleado = e.id_empleado
               JOIN usuarios u ON p.id_usuario_registro = u.id_usuario
               WHERE 1=1`
    const params = []
    if (desde) { sql += ' AND p.fecha_prestamo >= ?'; params.push(desde) }
    if (hasta) { sql += ' AND p.fecha_prestamo <= ?'; params.push(hasta) }
    if (empleado_id) { sql += ' AND p.id_empleado = ?'; params.push(empleado_id) }
    sql += ' ORDER BY p.fecha_prestamo DESC'

    const [rows] = await pool.query(sql, params)
    success(res, rows)
  } catch (err) {
    error(res, 'Error al generar reporte de préstamos', 500, err.message)
  }
}

exports.herramientas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT h.*, c.nombre AS categoria_nombre,
              (SELECT COUNT(*) FROM prestamos WHERE id_herramienta = h.id_herramienta) AS total_prestamos
       FROM herramientas h
       JOIN categorias c ON h.id_categoria = c.id_categoria
       ORDER BY h.nombre`
    )
    success(res, rows)
  } catch (err) {
    error(res, 'Error al generar reporte de herramientas', 500, err.message)
  }
}

exports.perdidas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT i.*, h.nombre AS herramienta_nombre, e.nombre AS reportado_por_nombre
       FROM incidencias i
       LEFT JOIN herramientas h ON i.id_herramienta = h.id_herramienta
       LEFT JOIN empleados e ON i.reportado_por = e.id_empleado
       WHERE i.tipo = 'perdida'
       ORDER BY i.created_at DESC`
    )
    success(res, rows)
  } catch (err) {
    error(res, 'Error al generar reporte de pérdidas', 500, err.message)
  }
}
