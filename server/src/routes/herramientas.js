const express = require('express');
const router = express.Router();
const herramientaController = require('../controllers/herramientaController');
const { authorize } = require('../middleware/auth');

router.get('/', herramientaController.listar);
router.get('/:id', herramientaController.obtener);
router.post('/', authorize('administrador'), herramientaController.crear);
router.put('/:id', authorize('administrador'), herramientaController.actualizar);
router.delete('/:id', authorize('administrador'), herramientaController.eliminar);

module.exports = router;
