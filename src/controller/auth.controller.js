import * as authService
    from "../services/auth.services.js";

export async function register(req, res, next) {
    try {
        console.log("REQ BODY :", req.body);

        const data = req.body;

        // Vérifier si le body est vide
        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Aucune donnée reçue. Vérifiez le Body JSON."
            });
        }

        // Appeler le service
        const user = await authService.register(data);

        return res.status(201).json({
            success: true,
            message: "Inscription réussie",
            user: {
                id: user.id,
                nom: user.nom,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                message: "Email et mot de passe obligatoires"
            });
        }

        const result = await authService.login(
            email,
            password
        );

        res.status(200).json(result);

    } catch (error) {
        next(error);
    }
}

export async function getMe(req, res, next) {
    try {
        const user = await authService.getMe(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        next(error);
    }
}

export async function refresh(req, res, next) {
    try {
        const { refreshToken } = req.body || {};

        if (typeof refreshToken !== "string" || !refreshToken) {
            return res.status(400).json({
                message: "Refresh token obligatoire"
            });
        }

        const result = await authService.refresh(refreshToken);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
}

export async function logout(req, res, next) {
    try {
        const { refreshToken } = req.body || {};

        if (typeof refreshToken !== "string" || !refreshToken) {
            return res.status(400).json({
                message: "Refresh token obligatoire"
            });
        }

        await authService.logout(refreshToken);
        res.status(200).json({
            message: "Déconnexion réussie"
        });
    } catch (error) {
        next(error);
    }
}

export async function logoutAll(req, res, next) {
    try {
        const revokedSessions = await authService.logoutAll(req.user.id);
        res.status(200).json({
            message: "Toutes les sessions ont été révoquées",
            revokedSessions
        });
    } catch (error) {
        next(error);
    }
}