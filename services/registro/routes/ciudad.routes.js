const express = require('express');
const router = express.Router();
const ciudadController = require('../controllers/ciudad.controller');

router.get('/', ciudadController.getAllCiudades);
router.get('/:id', ciudadController.getCiudadById);
router.get('/pais/:idpais', ciudadController.getCiudadesByPais);
router.post('/', ciudadController.createCiudad);
router.put('/:id', ciudadController.updateCiudad);
router.delete('/:id', ciudadController.deleteCiudad);

module.exports = router;