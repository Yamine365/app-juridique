// src/services/interventionService.js
const db = require('../models/db');

const getAllInterventions = async (status) => {
  let query = 'SELECT * FROM Intervention';
  const params = [];
  if (status) {
    query += ' WHERE statut = ?';
    params.push(status);
  }
  const [rows] = await db.query(query, params);
  return rows;
};

const getInterventionById = async (id) => {
  const [rows] = await db.query('SELECT * FROM Intervention WHERE id = ?', [id]);
  return rows[0];
};

const createIntervention = async (data) => {
  const { communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction } = data;
  const [result] = await db.query(
    `INSERT INTO Intervention 
     (communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction]
  );
  return result.insertId; // renvoyer l'ID créé pour faciliter l'upload de fichiers
};

const updateIntervention = async (id, data) => {
  const fields = [];
  const values = [];

  for (const key in data) {
    fields.push(`${key} = ?`);
    values.push(data[key]);
  }
  values.push(id);

  await db.query(`UPDATE Intervention SET ${fields.join(', ')} WHERE id = ?`, values);
};

const deleteIntervention = async (id) => {
  // Supprimer d'abord les pièces jointes liées
  await db.query('DELETE FROM PieceJointe WHERE interventionId = ?', [id]);
  
  // Puis supprimer l'intervention
  await db.query('DELETE FROM Intervention WHERE id = ?', [id]);
};

module.exports = {
  getAllInterventions,
  getInterventionById,
  createIntervention,
  updateIntervention,
  deleteIntervention
};
