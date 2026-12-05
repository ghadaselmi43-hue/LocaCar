import jwt from 'jsonwebtoken';

export function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token d’authentification requis' });
    }

    const token = authHeader.slice(7);

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        if (!payload.id || !payload.role) {
            return res.status(401).json({ message: 'Token invalide' });
        }

        req.user = {
            id: Number(payload.id),
            role: String(payload.role).toUpperCase()
        };

        next();
    } catch {
        return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
}

export function verifyToken(req, res, next) {
    try {
        // Récupérer le token
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Token manquant"
            });
        }

        const token = authHeader.split(" ")[1];

        // Vérifier le token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Ajouter les informations utilisateur à req
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token invalide ou expiré"
        });
    }
}
