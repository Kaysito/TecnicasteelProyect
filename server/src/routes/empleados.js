const router = require('express').Router()
const empleadoController = require('../controllers/empleadoController')
const authenticate = require('../middleware/auth')
const authorize = require('../middleware/roles')

router.use(authenticate)

router.get('/', empleadoController.listar)
router.get('/:id', empleadoController.obtener)
router.post('/', authorize('administrador', 'encargado'), empleadoController.crear)
router.put('/:id', authorize('administrador', 'encargado'), empleadoController.actualizar)
router.patch('/:id/toggle', authorize('administrador'), empleadoController.toggleActivo)

module.exports = router
