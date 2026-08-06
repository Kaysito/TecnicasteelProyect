const pool = require('../config/database')
const Prestamo = require('../models/Prestamo')
const { success, error } = require('../utils/response')

function normalizarFechaMySQL(valor) {
  if (!valor) return null
  const fecha = new Date(valor)
  if (isNaN(fecha.getTime())) return valor

  const pad = n => String(n).padStart(2, '0')
  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())} ${pad(fecha.getHours())}:${pad(fecha.getMinutes())}:${pad(fecha.getSeconds())}`
}

exports.listar = async (req, res) => {
  try {
    await Prestamo.marcarVencidos()
    const prestamos = await Prestamo.findAll(req.query)
    success(res, prestamos)
  } catch (err) {
    error(res, 'Error al listar préstamos', 500, err.message)
  }
}

exports.obtener = async (req, res) => {
  try {
    const prestamo = await Prestamo.findById(req.params.id)
    if (!prestamo) return error(res, 'Préstamo no encontrado', 404)
    success(res, prestamo)
  } catch (err) {
    error(res, 'Error al obtener préstamo', 500, err.message)
  }
}

exports.crear = async (req, res) => {
  const { id_herramienta, id_empleado, fecha_prestamo, fecha_devolucion_esperada, notas } = req.body
  const id_usuario_registro = req.user.id

  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()

    const [herramientas] = await connection.query(
      'SELECT id_herramienta, nombre, cantidad_disponible FROM herramientas WHERE id_herramienta = ? AND estado <> ? FOR UPDATE',
      [id_herramienta, 'baja']
    )
    if (herramientas.length === 0) throw new Error('Herramienta no encontrada')
    if (herramientas[0].cantidad_disponible <= 0) throw new Error('No hay herramientas disponibles para préstamo')

    const [empleados] = await connection.query(
      'SELECT id_empleado, nombre FROM empleados WHERE id_empleado = ? AND activo = 1',
      [id_empleado]
    )
    if (empleados.length === 0) throw new Error('Empleado no encontrado o inactivo')

    const fechaDevolucion = normalizarFechaMySQL(fecha_devolucion_esperada)
    const fechaPrestamo = normalizarFechaMySQL(fecha_prestamo)

    const [result] = await connection.query(
      `INSERT INTO prestamos (id_herramienta, id_empleado, id_usuario_registro, fecha_prestamo, fecha_devolucion_esperada, notas)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id_herramienta, id_empleado, id_usuario_registro, fechaPrestamo, fechaDevolucion, notas || null]
    )

    const nuevoStock = herramientas[0].cantidad_disponible - 1
    await connection.query(
      'UPDATE herramientas SET cantidad_disponible = ?, estado = ? WHERE id_herramienta = ?',
      [nuevoStock, nuevoStock === 0 ? 'prestada' : 'disponible', id_herramienta]
    )

    await connection.query(
      `INSERT INTO auditoria (id_usuario, accion, tabla, id_registro, detalles)
       VALUES (?, 'CREATE', 'prestamos', ?, ?)`,
      [id_usuario_registro, result.insertId, `Préstamo herramienta ${herramientas[0].nombre}`]
    )

    await connection.commit()

    const prestamo = await Prestamo.findById(result.insertId)
    success(res, prestamo, 'Préstamo registrado exitosamente', 201)
  } catch (err) {
    await connection.rollback()
    error(res, err.message || 'Error al registrar préstamo', 400)
  } finally {
    connection.release()
  }
}

exports.devolver = async (req, res) => {
  const { id } = req.params
  const { notas } = req.body
  const id_usuario_registro = req.user.id

  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()

    const [prestamos] = await connection.query(
      'SELECT * FROM prestamos WHERE id_prestamo = ? AND estado = ? FOR UPDATE',
      [id, 'activo']
    )
    if (prestamos.length === 0) throw new Error('Préstamo no encontrado o ya fue devuelto')
    const prestamo = prestamos[0]

    await connection.query(
      `UPDATE prestamos SET estado = 'devuelto', fecha_devolucion_real = NOW(), notas = ? WHERE id_prestamo = ?`,
      [notas || prestamo.notas, id]
    )

    await connection.query(
      'UPDATE herramientas SET cantidad_disponible = cantidad_disponible + 1 WHERE id_herramienta = ?',
      [prestamo.id_herramienta]
    )

    const [otros] = await connection.query(
      'SELECT COUNT(*) AS total FROM prestamos WHERE id_herramienta = ? AND estado = ?',
      [prestamo.id_herramienta, 'activo']
    )
    if (otros[0].total === 0) {
      await connection.query(
        "UPDATE herramientas SET estado = 'disponible' WHERE id_herramienta = ?",
        [prestamo.id_herramienta]
      )
    }

    await connection.query(
      `INSERT INTO auditoria (id_usuario, accion, tabla, id_registro, detalles)
       VALUES (?, 'UPDATE', 'prestamos', ?, ?)`,
      [id_usuario_registro, id, `Devolución préstamo #${id}`]
    )

    await connection.commit()

    const actualizado = await Prestamo.findById(id)
    success(res, actualizado, 'Devolución registrada exitosamente')
  } catch (err) {
    await connection.rollback()
    error(res, err.message || 'Error al registrar devolución', 400)
  } finally {
    connection.release()
  }
}

exports.activos = async (req, res) => {
  try {
    const prestamos = await Prestamo.findActivos()
    success(res, prestamos)
  } catch (err) {
    error(res, 'Error al obtener préstamos activos', 500, err.message)
  }
}

exports.marcarVencidos = async (req, res) => {
  try {
    const total = await Prestamo.marcarVencidos()
    success(res, { vencidos_marcados: total }, 'Préstamos vencidos actualizados')
  } catch (err) {
    error(res, 'Error al marcar vencidos', 500, err.message)
  }
}
