const pool = require('../models/db'); // Assure-toi que pool est bien configuré
const interventionService = require('../services/interventionService');

const interventionController = {};

// Obtenir toutes les interventions
interventionController.getInterventions = async (req, res) => {
  try {
    const { status } = req.query;
    const interventions = await interventionService.getAllInterventions(status);
    res.json(interventions);
  } catch (err) {
    console.error('Erreur getInterventions:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Obtenir une intervention par ID
interventionController.getInterventionById = async (req, res) => {
  try {
    const intervention = await interventionService.getInterventionById(req.params.id);
    if (!intervention) return res.status(404).json({ message: 'Intervention non trouvée' });
    res.json(intervention);
  } catch (err) {
    console.error('Erreur getInterventionById:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Ajouter une intervention
interventionController.addIntervention = async (req, res) => {
  try {
    const { communeId, themeId, utilisateurId, nomUsager, prenomUsager, question } = req.body;
    if (!communeId || !themeId || !utilisateurId || !nomUsager || !prenomUsager || !question) {
      return res.status(400).json({ message: 'Champs obligatoires manquants' });
    }

    const id = await interventionService.createIntervention(req.body);
    res.status(201).json({ message: 'Intervention ajoutée', id });
  } catch (err) {
    console.error('Erreur addIntervention:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Modifier une intervention
interventionController.updateIntervention = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (!data.communeId || !data.themeId || !data.utilisateurId || !data.nomUsager || !data.prenomUsager || !data.question) {
      return res.status(400).json({ message: 'Champs obligatoires manquants' });
    }
    await interventionService.updateIntervention(id, data);
    res.json({ message: 'Intervention mise à jour' });
  } catch (err) {
    console.error('Erreur updateIntervention:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Supprimer une intervention
interventionController.deleteIntervention = async (req, res) => {
  try {
    const id = req.params.id;
    // Ici tu dois utiliser ton pool ou service pour supprimer
    await interventionService.deleteIntervention(id); 
    res.json({ message: 'Intervention supprimée' });
  } catch (err) {
    console.error('Erreur deleteIntervention:', err);
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};


// Répondre à une intervention
interventionController.repondre = async (req, res) => {
  try {
    const id = req.params.id;
    const { reponse } = req.body;

    await pool.query(
      `UPDATE intervention 
       SET reponse = ?, dateReponse = NOW(), statut = 'TRAITEE' 
       WHERE id = ?`,
      [reponse, id]
    );

    res.json({ message: "Réponse envoyée avec succès" });
  } catch (error) {
    console.error('Erreur repondre:', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

interventionController.updateStatut = async (req, res) => {
  try {
    const { statut } = req.body;
    if (!statut) return res.status(400).json({ message: "Statut manquant" });

    await interventionService.updateIntervention(req.params.id, { statut });
    res.json({ message: "Statut mis à jour" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};


// Changer le statut d'une intervention
interventionController.changerStatut = async (req, res) => {
    try {
        const id = req.params.id;
        const { statut } = req.body;

        const statutsValides = ["EN_COURS", "TRAITEE", "ARCHIVEE"];
        if (!statutsValides.includes(statut)) {
            return res.status(400).json({ message: `Statut invalide. Valeurs possibles : ${statutsValides.join(', ')}` });
        }

        await interventionService.updateIntervention(id, { statut });

        res.json({ message: `Statut mis à jour en ${statut}` });
    } catch (err) {
        console.error('Erreur changerStatut:', err);
        res.status(500).json({ message: "Erreur serveur", error: err.message });
    }
};

module.exports = interventionController;
