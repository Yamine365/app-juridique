// src/services/userService.js
const db = require('../models/db');
const bcrypt = require('bcrypt');

const getAllUsers = async () => {
  const [rows] = await db.query('SELECT id, nom, prenom, email, role FROM Utilisateur');
  return rows;
};

const getUserById = async (id) => {
  const [rows] = await db.query('SELECT id, nom, prenom, email, role FROM Utilisateur WHERE id = ?', [id]);
  return rows[0];
};

const createUser = async ({ nom, prenom, email, motDePasse, role }) => {
  const hash = await bcrypt.hash(motDePasse, 10);
  await db.query(
    'INSERT INTO Utilisateur (nom, prenom, email, motDePasseHash, role) VALUES (?, ?, ?, ?, ?)',
    [nom, prenom, email, hash, role]
  );
};

const updateUser = async (id, { nom, prenom, email, motDePasse, role }) => {
  let query = 'UPDATE Utilisateur SET nom = ?, prenom = ?, email = ?, role = ?';
  const params = [nom, prenom, email, role];

  if (motDePasse) {
    const hash = await bcrypt.hash(motDePasse, 10);
    query += ', motDePasseHash = ?';
    params.push(hash);
  }

  query += ' WHERE id = ?';
  params.push(id);

  await db.query(query, params);
};

const deleteUser = async (id) => {
  await db.query('DELETE FROM Utilisateur WHERE id = ?', [id]);
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
