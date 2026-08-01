const { body, validationResult } = require('express-validator')

function validar(resultados) {
  return (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ mensaje: 'Datos inválidos', errores: errors.array() })
    }
    next()
  }
}

const validarLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  validar()
]

const validarPrestamo = [
  body('id_herramienta').isInt({ min: 1 }).withMessage('ID de herramienta inválido'),
  body('id_empleado').isInt({ min: 1 }).withMessage('ID de empleado inválido'),
  body('fecha_devolucion_esperada').isISO8601().withMessage('Fecha de devolución inválida'),
  validar()
]

const validarHerramienta = [
  body('nombre').trim().isLength({ min: 3, max: 150 }).withMessage('El nombre debe tener entre 3 y 150 caracteres'),
  body('cantidad_total').optional({ nullable: true }).isInt({ min: 1 }).withMessage('La cantidad debe ser mayor a 0'),
  body('id_categoria').isInt({ min: 1 }).withMessage('Categoría inválida'),
  validar()
]

module.exports = { validarLogin, validarPrestamo, validarHerramienta }
