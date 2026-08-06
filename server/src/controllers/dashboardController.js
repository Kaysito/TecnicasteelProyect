const pool = require('../config/database')
const Prestamo = require('../models/Prestamo')
const { success, error } = require('../utils/response')

exports.resumen = async (req, res) => {
  try {
    await Prestamo.marcarVencidos()

    const [resumen] = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM herramientas WHERE estado = 'disponible') AS disponibles,
        (SELECT COUNT(*) FROM prestamos WHERE estado = 'activo') AS prestadas,
        (SELECT COUNT(*) FROM herramientas WHERE estado = 'mantenimiento') AS mantenimiento,
        (SELECT COUNT(*) FROM prestamos WHERE estado = 'vencido') AS vencidas,
        (SELECT COUNT(*) FROM herramientas) AS total,
        (SELECT COUNT(*) FROM prestamos WHERE DATE(fecha_prestamo) = CURDATE()) AS prestamos_hoy
    `)

    const [categorias] = await pool.query(`
      SELECT c.nombre,
             COUNT(CASE WHEN p.estado = 'activo' THEN 1 END) AS en_uso,
             COUNT(h.id_herramienta) AS total
      FROM categorias c
      LEFT JOIN herramientas h ON c.id_categoria = h.id_categoria
      LEFT JOIN prestamos p ON h.id_herramienta = p.id_herramienta AND p.estado = 'activo'
      GROUP BY c.id_categoria, c.nombre
      ORDER BY c.nombre
    `)

    const [alertas] = await pool.query(`
      SELECT a.id_alerta, a.tipo, a.mensaje, a.leida, a.created_at,
             p.fecha_devolucion_esperada, h.nombre AS herramienta, e.nombre AS empleado
      FROM alertas a
      JOIN prestamos p ON a.id_prestamo = p.id_prestamo
      JOIN herramientas h ON p.id_herramienta = h.id_herramienta
      JOIN empleados e ON p.id_empleado = e.id_empleado
      WHERE a.leida = 0
      ORDER BY a.created_at DESC
      LIMIT 10
    `)

    const [topHerramientas] = await pool.query(`
      SELECT h.nombre, COUNT(p.id_prestamo) AS veces_prestada
      FROM herramientas h
      LEFT JOIN prestamos p ON h.id_herramienta = p.id_herramienta
      GROUP BY h.id_herramienta, h.nombre
      ORDER BY veces_prestada DESC
      LIMIT 5
    `)

    const [prestamosRecientes] = await pool.query(`
      SELECT p.id_prestamo, p.estado, p.fecha_prestamo, p.fecha_devolucion_esperada,
             h.nombre AS herramienta_nombre, e.nombre AS empleado_nombre
      FROM prestamos p
      JOIN herramientas h ON p.id_herramienta = h.id_herramienta
      JOIN empleados e ON p.id_empleado = e.id_empleado
      ORDER BY p.fecha_prestamo DESC
      LIMIT 8
    `)

    success(res, {
      resumen: resumen[0],
      categorias,
      alertas,
      top_herramientas: topHerramientas,
      prestamos_recientes: prestamosRecientes
    })
  } catch (err) {
    error(res, 'Error al obtener resumen del dashboard', 500, err.message)
  }
}
