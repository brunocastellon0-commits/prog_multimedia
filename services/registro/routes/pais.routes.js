const express = require('express');
const router = express.Router();
const paisController = require('../controllers/pais.controller');

router.get('/', paisController.getAllPaises);
router.get('/:id', paisController.getPaisById);
router.post('/', paisController.createPais);
router.put('/:id', paisController.updatePais);
router.delete('/:id', paisController.deletePais);

module.exports = router;