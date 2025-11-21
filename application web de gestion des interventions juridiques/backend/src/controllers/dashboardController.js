// src/controllers/dashboardController.js
const dashboardService = require('../services/dashboardService');

const dashboardController = {};

// Route principale : tout le dashboard
dashboardController.getAll = async (req, res) => {
  try {
    const data = await dashboardService.getDashboard();
    res.json(data);
  } catch (err) {
    console.error('Erreur getAllDashboard:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

module.exports = dashboardController;
