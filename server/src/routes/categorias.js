const router = require('express').Router()
const categoriaController = require('../controllers/categoriaController')
const authenticate = require('../middleware/auth')

router.use(authenticate)

router.get('/', categoriaController.listar)
router.post('/', categoriaController.crear)

module.exports = router
