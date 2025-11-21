const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const themeController = require('../controllers/themeController');

const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRole');

// Toutes les routes communes = ADMIN UNIQUEMENT

router.get('/', auth, checkRole(["admin"]), themeController.getAll);

router.get('/:id', auth, checkRole(["admin"]), themeController.getById);

router.post('/', auth, checkRole(["admin"]), themeController.create);

router.put('/:id', auth, checkRole(["admin"]), themeController.update);

router.delete('/:id', auth, checkRole(["admin"]), themeController.delete);

module.exports = router;
