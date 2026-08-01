const router = require('express').Router()
const prestamoController = require('../controllers/prestamoController')
const authenticate = require('../middleware/auth')
const authorize = require('../middleware/roles')
const { validarPrestamo } = require('../middleware/validators')

router.use(authenticate)

router.get('/', prestamoController.listar)
router.get('/activos', prestamoController.activos)
router.get('/:id', prestamoController.obtener)
router.post('/', authorize('encargado', 'administrador'), validarPrestamo, prestamoController.crear)
router.put('/:id/devolver', prestamoController.devolver)

module.exports = router
