const pool = require('../config/database');
const Prestamo = require('../models/Prestamo');

exports.listar = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM prestamos');
    res.json({ data: rows });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los préstamos', error: error.message });
  }
};

exports.obtener = async (req, res) => {
  try {
    const prestamo = await Prestamo.obtenerPorId(req.params.id);
    if (!prestamo) return res.status(404).json({ message: 'Préstamo no encontrado' });
    res.json({ data: prestamo });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el préstamo', error: error.message });
  }
};

exports.crear = async (req, res) => {
  const { id_herramienta, id_empleado, fecha_prestamo, plazo_devolucion, observaciones } = req.body;
  try {
    const id = await Prestamo.crear({
      id_herramienta,
      id_empleado,
      fecha_prestamo,
      plazo_devolucion,
      observaciones,
    });
    res.status(201).json({ data: { id }, message: 'Préstamo registrado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar el préstamo', error: error.message });
  }
};

exports.devolver = async (req, res) => {
  try {
    const resultado = await Prestamo.devolver(req.params.id);
    if (!resultado) return res.status(404).json({ message: 'Préstamo no encontrado o ya devuelto' });
    res.json({ message: 'Herramienta devuelta correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar la devolución', error: error.message });
  }
};

exports.activos = async (req, res) => {
  try {
    const prestamos = await Prestamo.activos();
    res.json({ data: prestamos });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los préstamos activos', error: error.message });
  }
};

exports.marcarVencidos = async (req, res) => {
  try {
    const resultado = await Prestamo.marcarVencidos();
    res.json({ data: resultado, message: 'Préstamos vencidos actualizados' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar préstamos vencidos', error: error.message });
  }
};
