const Herramienta = require('../models/Herramienta')
const QRCode = require('qrcode')
const { success, error } = require('../utils/response')

exports.listar = async (req, res) => {
  try {
    const herramientas = await Herramienta.findAll(req.query)
    success(res, herramientas)
  } catch (err) {
    error(res, 'Error al listar herramientas', 500, err.message)
  }
}

exports.obtener = async (req, res) => {
  try {
    const herramienta = await Herramienta.findById(req.params.id)
    if (!herramienta) return error(res, 'Herramienta no encontrada', 404)
    success(res, herramienta)
  } catch (err) {
    error(res, 'Error al obtener herramienta', 500, err.message)
  }
}

exports.crear = async (req, res) => {
  try {
    const { nombre, descripcion, id_categoria, num_serie, cantidad_total, ubicacion } = req.body
    if (!nombre || !id_categoria) return error(res, 'Nombre y categoría son requeridos', 400)

    const id = await Herramienta.create({ nombre, descripcion, id_categoria, num_serie, cantidad_total, ubicacion })

    const qrData = `${process.env.CLIENT_URL || 'http://localhost:5173'}/herramientas/${id}`
    const qrCodeUrl = await QRCode.toDataURL(qrData)
    await Herramienta.updateQr(id, qrCodeUrl)

    const herramienta = await Herramienta.findById(id)
    success(res, herramienta, 'Herramienta creada exitosamente', 201)
  } catch (err) {
    error(res, 'Error al crear herramienta', 500, err.message)
  }
}

exports.actualizar = async (req, res) => {
  try {
    const existe = await Herramienta.findById(req.params.id)
    if (!existe) return error(res, 'Herramienta no encontrada', 404)
    await Herramienta.update(req.params.id, req.body)
    const herramienta = await Herramienta.findById(req.params.id)
    success(res, herramienta, 'Herramienta actualizada')
  } catch (err) {
    error(res, 'Error al actualizar herramienta', 500, err.message)
  }
}

exports.eliminar = async (req, res) => {
  try {
    const existe = await Herramienta.findById(req.params.id)
    if (!existe) return error(res, 'Herramienta no encontrada', 404)
    await Herramienta.update(req.params.id, { estado: 'baja' })
    success(res, null, 'Herramienta dada de baja')
  } catch (err) {
    error(res, 'Error al eliminar herramienta', 500, err.message)
  }
}

exports.generarQR = async (req, res) => {
  try {
    const herramienta = await Herramienta.findById(req.params.id)
    if (!herramienta) return error(res, 'Herramienta no encontrada', 404)

    const qrData = `${process.env.CLIENT_URL || 'http://localhost:5173'}/herramientas/${herramienta.id_herramienta}`
    const qrCodeUrl = await QRCode.toDataURL(qrData)
    await Herramienta.updateQr(req.params.id, qrCodeUrl)

    success(res, { qr_code_url: qrCodeUrl }, 'Código QR generado')
  } catch (err) {
    error(res, 'Error al generar QR', 500, err.message)
  }
}

exports.dashboard = async (req, res) => {
  try {
    const data = await Herramienta.getDashboard()
    success(res, data)
  } catch (err) {
    error(res, 'Error al obtener dashboard', 500, err.message)
  }
}
