// src/controllers/themeController.js
const themeService = require('../services/themeService');

const themeController = {};

// Obtenir tous les thèmes
themeController.getAll = async (req, res) => {
  try {
    const themes = await themeService.getAllThemes();
    res.json(themes);
  } catch (err) {
    console.error('Erreur getAllThemes:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Obtenir un thème par id
themeController.getById = async (req, res) => {
  try {
    const theme = await themeService.getThemeById(req.params.id);
    if (!theme) return res.status(404).json({ message: 'Thème non trouvé' });
    res.json(theme);
  } catch (err) {
    console.error('Erreur getThemeById:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Créer un thème
themeController.create = async (req, res) => {
  try {
    const { nom } = req.body;
    if (!nom) return res.status(400).json({ message: 'Le nom est obligatoire' });
    
    await themeService.createTheme({ nom });
    res.status(201).json({ message: 'Thème créé' });
  } catch (err) {
    console.error('Erreur createTheme:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Mettre à jour un thème
themeController.update = async (req, res) => {
  try {
    const { nom } = req.body;
    if (!nom) return res.status(400).json({ message: 'Le nom est obligatoire' });

    await themeService.updateTheme(req.params.id, { nom });
    res.json({ message: 'Thème mis à jour' });
  } catch (err) {
    console.error('Erreur updateTheme:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Supprimer un thème
themeController.delete = async (req, res) => {
  try {
    await themeService.deleteTheme(req.params.id);
    res.json({ message: 'Thème supprimé' });
  } catch (err) {
    console.error('Erreur deleteTheme:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

module.exports = themeController;
