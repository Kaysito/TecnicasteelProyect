const router = require('express').Router()
const alertaController = require('../controllers/alertaController')
const authenticate = require('../middleware/auth')

router.use(authenticate)

router.get('/', alertaController.listar)
router.get('/contar', alertaController.contarNoLeidas)
router.patch('/:id/leer', alertaController.marcarLeida)

module.exports = router
