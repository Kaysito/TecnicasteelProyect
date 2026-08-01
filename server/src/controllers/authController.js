const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')
const { success, error } = require('../utils/response')

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return error(res, 'Correo y contraseña requeridos', 400)

    const usuario = await Usuario.findByEmail(email)
    if (!usuario) return error(res, 'Credenciales inválidas', 401)
    if (!usuario.activo) return error(res, 'Usuario desactivado', 401)

    const valido = await bcrypt.compare(password, usuario.password_hash)
    if (!valido) return error(res, 'Credenciales inválidas', 401)

    const token = jwt.sign(
      { id: usuario.id_usuario, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    )

    success(res, {
      token,
      usuario: { id: usuario.id_usuario, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    }, 'Inicio de sesión exitoso')
  } catch (err) {
    error(res, 'Error al iniciar sesión', 500, err.message)
  }
}

exports.perfil = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.user.id)
    if (!usuario) return error(res, 'Usuario no encontrado', 404)
    success(res, usuario)
  } catch (err) {
    error(res, 'Error al obtener perfil', 500, err.message)
  }
}
