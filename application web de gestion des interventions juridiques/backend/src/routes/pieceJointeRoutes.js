const express = require('express');
const router = express.Router();
const multer = require('multer');
const authMiddleware = require('../middlewares/authMiddleware');
const pieceJointeController = require('../controllers/pieceJointeController');

// Config Multer pour upload des fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // dossier pour stocker les fichiers
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Routes
router.post('/upload/:id', authMiddleware, upload.single('file'), pieceJointeController.createFile);
router.get('/intervention/:interventionId', authMiddleware, pieceJointeController.getByIntervention);
router.delete('/:id', authMiddleware, pieceJointeController.delete);

module.exports = router;
