const Categoria = require('../models/Categoria')
const { success, error } = require('../utils/response')

exports.listar = async (req, res) => {
  try {
    const categorias = await Categoria.findAll()
    success(res, categorias)
  } catch (err) {
    error(res, 'Error al listar categorías', 500, err.message)
  }
}

exports.crear = async (req, res) => {
  try {
    const { nombre, descripcion, plazo_devolucion } = req.body
    if (!nombre) return error(res, 'Nombre es requerido', 400)
    const id = await Categoria.create({ nombre, descripcion, plazo_devolucion })
    const categoria = await Categoria.findById(id)
    success(res, categoria, 'Categoría creada', 201)
  } catch (err) {
    error(res, 'Error al crear categoría', 500, err.message)
  }
}
