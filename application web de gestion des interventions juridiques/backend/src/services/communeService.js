// src/services/communeService.js
const db = require('../models/db');

const getAllCommunes = async () => {
  const [rows] = await db.query('SELECT * FROM Commune');
  return rows;
};

const getCommuneById = async (id) => {
  const [rows] = await db.query('SELECT * FROM Commune WHERE id = ?', [id]);
  return rows[0];
};

const createCommune = async ({ nom, codePostal }) => {
  await db.query('INSERT INTO Commune (nom, codePostal) VALUES (?, ?)', [nom, codePostal]);
};

const updateCommune = async (id, { nom, codePostal }) => {
  await db.query('UPDATE Commune SET nom = ?, codePostal = ? WHERE id = ?', [nom, codePostal, id]);
};

const deleteCommune = async (id) => {
  await db.query('DELETE FROM Commune WHERE id = ?', [id]);
};

module.exports = { getAllCommunes, getCommuneById, createCommune, updateCommune, deleteCommune };
