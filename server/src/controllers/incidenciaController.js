const Incidencia = require('../models/Incidencia')
const Herramienta = require('../models/Herramienta')
const { success, error } = require('../utils/response')

exports.listar = async (req, res) => {
  try {
    const incidencias = await Incidencia.findAll(req.query)
    success(res, incidencias)
  } catch (err) {
    error(res, 'Error al listar incidencias', 500, err.message)
  }
}

exports.obtener = async (req, res) => {
  try {
    const incidencia = await Incidencia.findById(req.params.id)
    if (!incidencia) return error(res, 'Incidencia no encontrada', 404)
    success(res, incidencia)
  } catch (err) {
    error(res, 'Error al obtener incidencia', 500, err.message)
  }
}

exports.crear = async (req, res) => {
  try {
    const { id_herramienta, titulo, descripcion, tipo, reportado_por } = req.body
    if (!titulo || !descripcion) return error(res, 'Título y descripción son requeridos', 400)

    const id = await Incidencia.create({ id_herramienta, titulo, descripcion, tipo, reportado_por })

    if (id_herramienta && ['rotura', 'perdida'].includes(tipo)) {
      await Herramienta.update(id_herramienta, { estado: 'mantenimiento' })
    }

    const incidencia = await Incidencia.findById(id)
    success(res, incidencia, 'Incidencia reportada exitosamente', 201)
  } catch (err) {
    error(res, 'Error al crear incidencia', 500, err.message)
  }
}

exports.actualizar = async (req, res) => {
  try {
    const existe = await Incidencia.findById(req.params.id)
    if (!existe) return error(res, 'Incidencia no encontrada', 404)
    await Incidencia.update(req.params.id, req.body)
    const incidencia = await Incidencia.findById(req.params.id)
    success(res, incidencia, 'Incidencia actualizada')
  } catch (err) {
    error(res, 'Error al actualizar incidencia', 500, err.message)
  }
}

exports.cambiarEstado = async (req, res) => {
  try {
    const incidencia = await Incidencia.findById(req.params.id)
    if (!incidencia) return error(res, 'Incidencia no encontrada', 404)

    const { estado } = req.body
    if (!['reportado', 'en_revision', 'resuelto'].includes(estado)) {
      return error(res, 'Estado no válido', 400)
    }

    await Incidencia.update(req.params.id, { estado })

    if (estado === 'resuelto' && incidencia.id_herramienta) {
      await Herramienta.update(incidencia.id_herramienta, { estado: 'disponible' })
    }

    const actualizada = await Incidencia.findById(req.params.id)
    success(res, actualizada, 'Estado de incidencia actualizado')
  } catch (err) {
    error(res, 'Error al cambiar estado de la incidencia', 500, err.message)
  }
}
