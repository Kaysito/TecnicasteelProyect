const pool = require('../config/database');

exports.resumen = async (req, res) => {
  try {
    const [herramientas] = await pool.query(
      'SELECT COUNT(*) AS total FROM herramientas WHERE activo = 1'
    );
    const [prestamosActivos] = await pool.query(
      "SELECT COUNT(*) AS total FROM prestamos WHERE estado = 'activo'"
    );
    const [empleados] = await pool.query(
      'SELECT COUNT(*) AS total FROM empleados WHERE activo = 1'
    );
    res.json({
      data: {
        herramientas: herramientas[0].total,
        prestamosActivos: prestamosActivos[0].total,
        empleados: empleados[0].total,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el resumen', error: error.message });
  }
};

exports.categorias = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.nombre, COUNT(h.id_herramienta) AS total
       FROM categorias c
       LEFT JOIN herramientas h ON h.id_categoria = c.id_categoria
       GROUP BY c.id_categoria, c.nombre`
    );
    res.json({ data: rows });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las categorías', error: error.message });
  }
};

exports.alertas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.*, e.nombre AS empleado_nombre, h.nombre AS herramienta_nombre
       FROM alertas a
       LEFT JOIN prestamos p ON p.id_prestamo = a.id_prestamo
       LEFT JOIN empleados e ON e.id_empleado = p.id_empleado
       LEFT JOIN herramientas h ON h.id_herramienta = p.id_herramienta
       WHERE a.leida = 0
       ORDER BY a.fecha_creacion DESC`
    );
    res.json({ data: rows });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las alertas', error: error.message });
  }
};

exports.top_herramientas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT h.nombre, COUNT(p.id_prestamo) AS prestamos
       FROM herramientas h
       LEFT JOIN prestamos p ON p.id_herramienta = h.id_herramienta
       GROUP BY h.id_herramienta, h.nombre
       ORDER BY prestamos DESC
       LIMIT 5`
    );
    res.json({ data: rows });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las herramientas más usadas', error: error.message });
  }
};
