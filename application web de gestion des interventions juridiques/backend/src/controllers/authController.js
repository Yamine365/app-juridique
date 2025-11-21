// src/controllers/authController.js
const { login: loginService } = require('../services/authService');

const login = async (req, res) => {
    const { email, motDePasse } = req.body;

    if (!email || !motDePasse) {
        return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    try {
        // Appel du service
        const result = await loginService(email, motDePasse);

        // Renvoi de la réponse
        res.json({
            token: result.token,
            user: {
                id: result.user.id,
                nom: result.user.nom,
                prenom: result.user.prenom,
                email: result.user.email,
                role: result.user.role
            }
        });
    } catch (err) {
        // Gestion des erreurs renvoyées par le service
        if (err.message === 'Utilisateur non trouvé' || err.message === 'Mot de passe incorrect') {
            return res.status(401).json({ message: err.message });
        }
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

module.exports = { login };
