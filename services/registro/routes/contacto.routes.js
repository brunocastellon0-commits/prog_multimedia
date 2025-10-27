const express = require('express');
const router = express.Router();
const contactosController = require('../controllers/contacto.controller');

router.get('/', contactosController.getAllContactos);
router.get('/:id', contactosController.getContactoById);
router.get('/search/:term', contactosController.searchContactos);
router.post('/', contactosController.createContacto);
router.put('/:id', contactosController.updateContacto);
router.delete('/:id', contactosController.deleteContacto);

module.exports = router;