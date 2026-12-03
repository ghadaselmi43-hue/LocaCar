import * as authService
    from "../services/auth.services.js";

export async function register(req, res, next) {
    try {
        console.log("REQ BODY :", req.body);

        const data = req.body;

        if (!data) {
            return res.status(400).json({
                message: "Aucune donnée reçue. Vérifiez le Body JSON."
            });
        }

        const user = await authService.register(data);

        res.status(201).json({
            id: user.id,
            nom: user.nom,
            email: user.email,
            role: user.role
        });

    } catch (error) {
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body || {};

        const result = await authService.login(email, password);

        res.status(200).json(result);

    } catch (error) {
        next(error);
    }
}