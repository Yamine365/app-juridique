// src/services/authService.js
const db = require('../models/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async (email, motDePasse) => {
  const [rows] = await db.query('SELECT * FROM Utilisateur WHERE email = ?', [email]);
  const user = rows[0];
  if (!user) throw new Error('Utilisateur non trouvé');

  const validPassword = await bcrypt.compare(motDePasse, user.motDePasseHash);
  if (!validPassword) throw new Error('Mot de passe incorrect');

  const token = jwt.sign(
    { id: user.id, nom: user.nom, prenom: user.prenom, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return { token, user };
};

module.exports = { login };
