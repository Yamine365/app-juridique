// src/services/dashboardService.js
const db = require('../models/db');

const getDashboard = async () => {
  // Total interventions
  const [[{ total }]] = await db.query('SELECT COUNT(*) as total FROM Intervention');

  // Interventions par statut
  const [interventionsByStatut] = await db.query(
    'SELECT statut, COUNT(*) as total FROM Intervention GROUP BY statut'
  );

  // Top 5 themes
  const [topThemes] = await db.query(
    `SELECT t.nom, COUNT(*) as total
     FROM Intervention i
     JOIN Theme t ON i.themeId = t.id
     GROUP BY t.nom
     ORDER BY total DESC
     LIMIT 5`
  );

  // Top 5 communes
  const [topCommunes] = await db.query(
    `SELECT c.nom, COUNT(*) as total
     FROM Intervention i
     JOIN Commune c ON i.communeId = c.id
     GROUP BY c.nom
     ORDER BY total DESC
     LIMIT 5`
  );

  return { totalInterventions: total, interventionsByStatut, topThemes, topCommunes };
};

module.exports = { getDashboard };
