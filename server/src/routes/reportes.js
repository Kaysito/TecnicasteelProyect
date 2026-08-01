const router = require('express').Router()
const reporteController = require('../controllers/reporteController')
const authenticate = require('../middleware/auth')
const authorize = require('../middleware/roles')

router.use(authenticate)
router.use(authorize('administrador', 'gerente'))

router.get('/prestamos', reporteController.prestamos)
router.get('/herramientas', reporteController.herramientas)
router.get('/perdidas', reporteController.perdidas)

module.exports = router
