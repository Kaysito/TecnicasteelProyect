const express = require('express');
const router = express.Router();
const prestamoController = require('../controllers/prestamoController');
const { authorize } = require('../middleware/auth');

router.get('/', prestamoController.listar);
router.get('/activos', prestamoController.activos);
router.get('/:id', prestamoController.obtener);

router.post('/', authorize('encargado', 'administrador'), prestamoController.crear);
router.post('/:id/devolver', authorize('encargado', 'administrador'), prestamoController.devolver);
router.post('/marcar-vencidos', authorize('administrador'), prestamoController.marcarVencidos);

module.exports = router;
