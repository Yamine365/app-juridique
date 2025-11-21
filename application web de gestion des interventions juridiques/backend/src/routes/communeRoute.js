const express = require('express');
const router = express.Router();

const communeController = require('../controllers/communeController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRole');

// Toutes les routes communes = ADMIN UNIQUEMENT

router.get('/', auth, checkRole(["admin"]), communeController.getAll);

router.get('/:id', auth, checkRole(["admin"]), communeController.getById);

router.post('/', auth, checkRole(["admin"]), communeController.create);

router.put('/:id', auth, checkRole(["admin"]), communeController.update);

router.delete('/:id', auth, checkRole(["admin"]), communeController.delete);

module.exports = router;
