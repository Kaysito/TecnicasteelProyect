const router = require('express').Router()
const incidenciaController = require('../controllers/incidenciaController')
const authenticate = require('../middleware/auth')
const authorize = require('../middleware/roles')

router.use(authenticate)

router.get('/', incidenciaController.listar)
router.get('/:id', incidenciaController.obtener)
router.post('/', authorize('administrador', 'encargado'), incidenciaController.crear)
router.put('/:id', authorize('administrador', 'encargado'), incidenciaController.actualizar)
router.patch('/:id/estado', authorize('administrador', 'encargado'), incidenciaController.cambiarEstado)

module.exports = router
