const express = require('express');
const router = express.Router();
const statsController = require('../controllers/stats.controller');

// Definición de Rutas: Mapeamos el endpoint POST a su controlador respectivo
router.post('/statistics', statsController.calculate);

module.exports = router;
