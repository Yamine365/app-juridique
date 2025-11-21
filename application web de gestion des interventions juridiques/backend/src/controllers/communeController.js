// src/controllers/communeController.js
const communeService = require('../services/communeService');

const communeController = {};

// Récupérer toutes les communes
communeController.getAll = async (req, res) => {
  try {
    const communes = await communeService.getAllCommunes();
    res.json(communes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Récupérer une commune par ID
communeController.getById = async (req, res) => {
  try {
    const commune = await communeService.getCommuneById(req.params.id);
    if (!commune) return res.status(404).json({ message: 'Commune non trouvée' });
    res.json(commune);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Créer une nouvelle commune
communeController.create = async (req, res) => {
  try {
    const { nom, codePostal } = req.body;
    if (!nom || !codePostal) {
      return res.status(400).json({ message: 'Champs obligatoires manquants' });
    }
    await communeService.createCommune({ nom, codePostal });
    res.status(201).json({ message: 'Commune créée avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Mettre à jour une commune
communeController.update = async (req, res) => {
  try {
    const { nom, codePostal } = req.body;
    if (!nom || !codePostal) {
      return res.status(400).json({ message: 'Champs obligatoires manquants' });
    }
    await communeService.updateCommune(req.params.id, { nom, codePostal });
    res.json({ message: 'Commune mise à jour avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Supprimer une commune
communeController.delete = async (req, res) => {
  try {
    await communeService.deleteCommune(req.params.id);
    res.json({ message: 'Commune supprimée avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

module.exports = communeController;
