// src/controllers/userController.js
const userService = require('../services/userService');

const userController = {};

// --- Obtenir l'utilisateur connecté ---
userController.getMe = async (req, res) => {
  try {
    const userId = req.user.id; // injecté par authMiddleware
    const user = await userService.getUserById(userId);

    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    console.error('Erreur getMe:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// --- Obtenir tous les utilisateurs ---
userController.getAll = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    console.error('Erreur getAllUsers:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// --- Obtenir un utilisateur par ID ---
userController.getById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    console.error('Erreur getUserById:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// --- Créer un utilisateur ---
userController.create = async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse, role } = req.body;
    if (!nom || !prenom || !email || !motDePasse || !role) {
      return res.status(400).json({ message: 'Champs obligatoires manquants' });
    }

    await userService.createUser({ nom, prenom, email, motDePasse, role });
    res.status(201).json({ message: 'Utilisateur créé' });
  } catch (err) {
    console.error('Erreur createUser:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// --- Mettre à jour un utilisateur ---
userController.update = async (req, res) => {
  try {
    const id = req.params.id;
    const { nom, prenom, email, motDePasse, role } = req.body;

    if (!nom && !prenom && !email && !motDePasse && !role) {
      return res.status(400).json({ message: 'Aucun champ à mettre à jour' });
    }

    await userService.updateUser(id, { nom, prenom, email, motDePasse, role });
    res.json({ message: 'Utilisateur mis à jour' });
  } catch (err) {
    console.error('Erreur updateUser:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// --- Supprimer un utilisateur ---
userController.delete = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    console.error('Erreur deleteUser:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

module.exports = userController;
