const router = require('express').Router()
const authController = require('../controllers/authController')
const authenticate = require('../middleware/auth')
const { validarLogin } = require('../middleware/validators')

router.post('/login', validarLogin, authController.login)
router.get('/perfil', authenticate, authController.perfil)

module.exports = router
