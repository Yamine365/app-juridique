// src/models/User.js
const pool = require('./db'); 
const bcrypt = require('bcrypt');

const User = {};

// Créer un utilisateur
User.create = async ({ nom, prenom, email, motDePasse, role }) => {
  const hash = await bcrypt.hash(motDePasse, 10);
  const [result] = await pool.query(
    'INSERT INTO utilisateur (nom, prenom, email, password, role) VALUES (?, ?, ?, ?, ?)',
    [nom, prenom, email, hash, role]
  );
  return result.insertId;
};

// Trouver un utilisateur par email
User.findByEmail = async (email) => {
  const [rows] = await pool.query('SELECT * FROM utilisateur WHERE email = ?', [email]);
  return rows[0];
};

// Trouver un utilisateur par id
User.findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM utilisateur WHERE id = ?', [id]);
  return rows[0];
};

module.exports = User;
