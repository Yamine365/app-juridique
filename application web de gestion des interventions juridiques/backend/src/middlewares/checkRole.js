// middlewares/checkRole.js
module.exports = function checkRole(roles = []) {
    return (req, res, next) => {
        try {
            // req.user doit exister (injecté par authMiddleware)
            if (!req.user) return res.status(401).json({ message: "Utilisateur non authentifié" });

            // Vérifier si le rôle de l'utilisateur est autorisé
            if (!roles.includes(req.user.role)) {
                return res.status(403).json({ message: `Accès refusé : rôle non autorisé` });
            }
            next();
        } catch (err) {
            return res.status(500).json({ message: "Erreur serveur" });
        }
    };
};
