const Mantenimiento = require('../models/Mantenimiento')
const Herramienta = require('../models/Herramienta')
const { success, error } = require('../utils/response')

exports.listar = async (req, res) => {
  try {
    const mantenimientos = await Mantenimiento.findAll(req.query)
    success(res, mantenimientos)
  } catch (err) {
    error(res, 'Error al listar mantenimientos', 500, err.message)
  }
}

exports.obtener = async (req, res) => {
  try {
    const mantenimiento = await Mantenimiento.findById(req.params.id)
    if (!mantenimiento) return error(res, 'Mantenimiento no encontrado', 404)
    success(res, mantenimiento)
  } catch (err) {
    error(res, 'Error al obtener mantenimiento', 500, err.message)
  }
}

exports.crear = async (req, res) => {
  try {
    const { id_herramienta, tipo, descripcion, fecha_programada, costo, responsable } = req.body
    if (!id_herramienta || !tipo) return error(res, 'Herramienta y tipo son requeridos', 400)

    const herramienta = await Herramienta.findById(id_herramienta)
    if (!herramienta) return error(res, 'Herramienta no encontrada', 404)

    const id = await Mantenimiento.create({ id_herramienta, tipo, descripcion, fecha_programada, costo, responsable })

    await Herramienta.update(id_herramienta, { estado: 'mantenimiento' })

    const mantenimiento = await Mantenimiento.findById(id)
    success(res, mantenimiento, 'Mantenimiento programado exitosamente', 201)
  } catch (err) {
    error(res, 'Error al crear mantenimiento', 500, err.message)
  }
}

exports.actualizar = async (req, res) => {
  try {
    const existe = await Mantenimiento.findById(req.params.id)
    if (!existe) return error(res, 'Mantenimiento no encontrado', 404)
    await Mantenimiento.update(req.params.id, req.body)
    const mantenimiento = await Mantenimiento.findById(req.params.id)
    success(res, mantenimiento, 'Mantenimiento actualizado')
  } catch (err) {
    error(res, 'Error al actualizar mantenimiento', 500, err.message)
  }
}

exports.cambiarEstado = async (req, res) => {
  try {
    const mantenimiento = await Mantenimiento.findById(req.params.id)
    if (!mantenimiento) return error(res, 'Mantenimiento no encontrado', 404)

    const { estado } = req.body
    if (!['pendiente', 'completado', 'cancelado'].includes(estado)) {
      return error(res, 'Estado no válido', 400)
    }

    await Mantenimiento.update(req.params.id, {
      estado,
      fecha_realizacion: estado === 'completado' ? new Date() : mantenimiento.fecha_realizacion
    })

    if (estado === 'completado') {
      await Herramienta.update(mantenimiento.id_herramienta, { estado: 'disponible' })
    }

    const actualizado = await Mantenimiento.findById(req.params.id)
    success(res, actualizado, 'Estado de mantenimiento actualizado')
  } catch (err) {
    error(res, 'Error al cambiar estado del mantenimiento', 500, err.message)
  }
}
