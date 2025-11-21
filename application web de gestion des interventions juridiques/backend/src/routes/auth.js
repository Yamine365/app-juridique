const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController'); // ou authController.js selon ton fichier

// Utiliser la vraie fonction login
router.post('/login', login);

module.exports = router;
