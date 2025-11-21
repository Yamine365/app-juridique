// src/services/themeService.js
const db = require('../models/db');

const getAllThemes = async () => {
  const [rows] = await db.query('SELECT * FROM Theme');
  return rows;
};

const getThemeById = async (id) => {
  const [rows] = await db.query('SELECT * FROM Theme WHERE id = ?', [id]);
  return rows[0];
};

const createTheme = async ({ nom }) => {
  await db.query('INSERT INTO Theme (nom) VALUES (?)', [nom]);
};

const updateTheme = async (id, { nom }) => {
  await db.query('UPDATE Theme SET nom = ? WHERE id = ?', [nom, id]);
};

const deleteTheme = async (id) => {
  await db.query('DELETE FROM Theme WHERE id = ?', [id]);
};

module.exports = { getAllThemes, getThemeById, createTheme, updateTheme, deleteTheme };
