const router = require('express').Router()
const herramientaController = require('../controllers/herramientaController')
const authenticate = require('../middleware/auth')
const authorize = require('../middleware/roles')
const { validarHerramienta } = require('../middleware/validators')

router.use(authenticate)

router.get('/', herramientaController.listar)
router.get('/dashboard', herramientaController.dashboard)
router.get('/:id', herramientaController.obtener)
router.post('/', authorize('administrador', 'encargado'), validarHerramienta, herramientaController.crear)
router.put('/:id', authorize('administrador', 'encargado'), herramientaController.actualizar)
router.delete('/:id', authorize('administrador'), herramientaController.eliminar)
router.post('/:id/qr', authorize('administrador', 'encargado'), herramientaController.generarQR)

module.exports = router
