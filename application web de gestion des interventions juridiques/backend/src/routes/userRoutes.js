// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const userController = require('../controllers/userController');

// Middleware pour vérifier que l'utilisateur est admin
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accès refusé : Admin seulement' });
  }
  next();
};

// --- Nouvelle route pour récupérer l'utilisateur connecté ---
router.get('/me', authMiddleware, userController.getMe);

// Routes protégées admin
router.get('/', authMiddleware, adminOnly, userController.getAll);
router.get('/:id', authMiddleware, adminOnly, userController.getById);
router.post('/', authMiddleware, adminOnly, userController.create);
router.put('/:id', authMiddleware, adminOnly, userController.update);
router.delete('/:id', authMiddleware, adminOnly, userController.delete);

module.exports = router;
