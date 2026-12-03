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
