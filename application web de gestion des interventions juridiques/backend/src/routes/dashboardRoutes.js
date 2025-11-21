// src/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authMiddleware = require('../middlewares/authMiddleware');

// Route principale : tout le dashboard
router.get('/', authMiddleware, dashboardController.getAll);

// Routes spécifiques
router.get('/total-interventions', authMiddleware, async (req, res) => {
    try {
        const total = await dashboardController.getTotalInterventions();
        res.json({ totalInterventions: total });
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
});

router.get('/by-statut', authMiddleware, async (req, res) => {
    try {
        const data = await dashboardController.getByStatut();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
});

router.get('/top-themes', authMiddleware, async (req, res) => {
    try {
        const data = await dashboardController.getTopThemes();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
});

router.get('/top-communes', authMiddleware, async (req, res) => {
    try {
        const data = await dashboardController.getTopCommunes();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
});

module.exports = router;
