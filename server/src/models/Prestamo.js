const pool = require('../config/database');

class Prestamo {
  static async listar() {
    const [rows] = await pool.query('SELECT * FROM prestamos');
    return rows;
  }

  static async obtenerPorId(id) {
    const [rows] = await pool.query('SELECT * FROM prestamos WHERE id_prestamo = ?', [id]);
    return rows[0];
  }

  static async crear({ id_herramienta, id_empleado, fecha_prestamo, plazo_devolucion, observaciones }) {
    const [result] = await pool.query(
      `INSERT INTO prestamos (id_herramienta, id_empleado, fecha_prestamo, plazo_devolucion, observaciones)
       VALUES (?, ?, ?, ?, ?)`,
      [id_herramienta, id_empleado, fecha_prestamo, plazo_devolucion, observaciones || null]
    );
    return result.insertId;
  }

  static async devolver(id) {
    const [result] = await pool.query(
      `UPDATE prestamos
       SET estado = 'devuelto', fecha_devolucion_real = NOW()
       WHERE id_prestamo = ? AND estado = 'activo'`,
      [id]
    );
    return result.affectedRows > 0;
  }

  static async activos() {
    const [rows] = await pool.query(
      `SELECT p.*, e.nombre AS empleado_nombre, h.nombre AS herramienta_nombre
       FROM prestamos p
       JOIN empleados e ON e.id_empleado = p.id_empleado
       JOIN herramientas h ON h.id_herramienta = p.id_herramienta
       WHERE p.estado = 'activo'`
    );
    return rows;
  }

  static async marcarVencidos() {
    const [result] = await pool.query(
      `UPDATE prestamos
       SET estado = 'vencido'
       WHERE estado = 'activo' AND fecha_devolucion_esperada < NOW()`
    );
    return { actualizados: result.affectedRows };
  }
}

module.exports = Prestamo;
