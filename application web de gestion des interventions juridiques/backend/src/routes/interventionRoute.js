const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware'); // Authentification JWT
const checkRole = require('../middlewares/checkRole');           // Vérification des rôles
const multer = require('multer');

const interventionController = require('../controllers/interventionController');
const pieceJointeController = require('../controllers/pieceJointeController');

// --- Config Multer pour upload fichiers ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// --- Routes Intervention ---
// Obtenir toutes les interventions
router.get('/', authMiddleware, interventionController.getInterventions);

// Obtenir une intervention par ID
router.get('/:id', authMiddleware, interventionController.getInterventionById);

// Ajouter une intervention
router.post('/', authMiddleware, interventionController.addIntervention);

// Modifier une intervention
router.put('/:id', authMiddleware, interventionController.updateIntervention);

// Supprimer une intervention
router.delete('/:id', authMiddleware, interventionController.deleteIntervention);

// Répondre à une intervention (accessible uniquement à admin ou agent)
router.put('/:id/repondre', authMiddleware, checkRole(['admin', 'agent']), interventionController.repondre);

// --- Routes Pièces Jointes ---
// Ajouter un fichier à une intervention
router.post('/:id/piecejointe', authMiddleware, upload.single('file'), pieceJointeController.createFile);

// Obtenir les fichiers d’une intervention
router.get('/:id/pieces', authMiddleware, pieceJointeController.getByIntervention);

// Supprimer une pièce jointe
router.delete('/piecejointe/:id', authMiddleware, pieceJointeController.delete);


// Changer le statut d'une intervention (admin ou agent)
router.put('/:id/statut', authMiddleware, checkRole(['admin', 'agent']), interventionController.changerStatut);


module.exports = router;
