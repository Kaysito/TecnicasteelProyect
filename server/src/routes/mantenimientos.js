const router = require('express').Router()
const mantenimientoController = require('../controllers/mantenimientoController')
const authenticate = require('../middleware/auth')
const authorize = require('../middleware/roles')

router.use(authenticate)

router.get('/', mantenimientoController.listar)
router.get('/:id', mantenimientoController.obtener)
router.post('/', authorize('administrador', 'encargado'), mantenimientoController.crear)
router.put('/:id', authorize('administrador', 'encargado'), mantenimientoController.actualizar)
router.patch('/:id/estado', authorize('administrador', 'encargado'), mantenimientoController.cambiarEstado)

module.exports = router
