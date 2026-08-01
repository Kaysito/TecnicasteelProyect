const Empleado = require('../models/Empleado')
const { success, error } = require('../utils/response')

exports.listar = async (req, res) => {
  try {
    const activo = req.query.activo !== 'false'
    const empleados = await Empleado.findAll(activo)
    success(res, empleados)
  } catch (err) {
    error(res, 'Error al listar empleados', 500, err.message)
  }
}

exports.obtener = async (req, res) => {
  try {
    const empleado = await Empleado.findById(req.params.id)
    if (!empleado) return error(res, 'Empleado no encontrado', 404)
    success(res, empleado)
  } catch (err) {
    error(res, 'Error al obtener empleado', 500, err.message)
  }
}

exports.crear = async (req, res) => {
  try {
    const { nombre, area, telefono, email } = req.body
    if (!nombre) return error(res, 'Nombre es requerido', 400)
    const id = await Empleado.create({ nombre, area, telefono, email })
    const empleado = await Empleado.findById(id)
    success(res, empleado, 'Empleado registrado exitosamente', 201)
  } catch (err) {
    error(res, 'Error al crear empleado', 500, err.message)
  }
}

exports.actualizar = async (req, res) => {
  try {
    const existe = await Empleado.findById(req.params.id)
    if (!existe) return error(res, 'Empleado no encontrado', 404)
    await Empleado.update(req.params.id, req.body)
    const empleado = await Empleado.findById(req.params.id)
    success(res, empleado, 'Empleado actualizado')
  } catch (err) {
    error(res, 'Error al actualizar empleado', 500, err.message)
  }
}

exports.toggleActivo = async (req, res) => {
  try {
    await Empleado.toggleActive(req.params.id)
    success(res, null, 'Estado del empleado actualizado')
  } catch (err) {
    error(res, 'Error al cambiar estado', 500, err.message)
  }
}
