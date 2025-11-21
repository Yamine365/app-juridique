const PieceJointe = require('../models/piecejointe');
const fs = require('fs');
const path = require('path');

const pieceJointeController = {};

// Ajouter une pièce jointe via fichier uploadé
pieceJointeController.createFile = async (req, res) => {
  try {
    const interventionId = req.params.id;
    const file = req.file;
    if (!file) return res.status(400).json({ message: "Fichier manquant" });

    const url = `/uploads/${file.filename}`;
    const type = file.mimetype;

    await PieceJointe.create({ interventionId, url, type });

    res.status(201).json({ message: "Pièce jointe ajoutée", url });
  } catch (err) {
    console.error('Erreur createFile:', err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Récupérer toutes les pièces jointes pour une intervention
pieceJointeController.getByIntervention = async (req, res) => {
  try {
    const pieces = await PieceJointe.getByIntervention(req.params.id); // id = interventionId
    res.json(pieces);
  } catch (err) {
    console.error('Erreur getPiecesByIntervention:', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Supprimer une pièce jointe et son fichier
pieceJointeController.delete = async (req, res) => {
  try {
    const piece = await PieceJointe.getById(req.params.id);
    if (!piece) return res.status(404).json({ message: 'Pièce jointe non trouvée' });

    const filePath = path.join(__dirname, '../', piece.url);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await PieceJointe.delete(req.params.id);

    res.json({ message: 'Pièce jointe supprimée' });
  } catch (err) {
    console.error('Erreur deletePieceJointe:', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = pieceJointeController;
