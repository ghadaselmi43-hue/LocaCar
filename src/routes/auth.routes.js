import express from "express";

import {
    register,
    login,
    getMe,
    refresh,
    logout,
    logoutAll
} from "../controller/auth.controller.js";

import {
    authenticateToken,
    verifyToken
} from "../middleware/auth.middleware.js";

import { validate } from "../middleware/validate.js";

import {
    registerSchema,
    loginSchema
} from "../validators/auth.validator.js";

const router = express.Router();

// Test
router.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "AUTH ROUTES OK"
    });
});

// Register
router.post(
    "/register",
    (req, res, next) => {
        console.log("REGISTER ROUTE OK");
        console.log("BODY :", req.body);
        next();
    },
    validate(registerSchema, "body"),
    register
);

// Login
router.post(
    "/login",
    validate(loginSchema, "body"),
    login
);

// Profil
router.get("/me", verifyToken, getMe);

// Refresh
router.post("/refresh", refresh);

// Logout
router.post("/logout", logout);

// Logout All
router.post("/logout-all", authenticateToken, logoutAll);

export default router;
/**
 * @swagger
 * tags:
 *   name: Authentification
 *   description: Gestion de l'authentification des utilisateurs
 */

/**
 * @swagger
 * /api/auth/test:
 *   get:
 *     summary: Tester les routes d'authentification
 *     tags: [Authentification]
 *     responses:
 *       200:
 *         description: Les routes d'authentification fonctionnent
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Inscription d'un utilisateur
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Ahmed
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       201:
 *         description: Utilisateur créé avec succès
 *       400:
 *         description: Données invalides
 *       409:
 *         description: Email déjà utilisé
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Connexion d'un utilisateur
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       200:
 *         description: Connexion réussie
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Identifiants incorrects
 */

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Récupérer le profil de l'utilisateur connecté
 *     tags: [Authentification]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil utilisateur récupéré
 *       401:
 *         description: Token absent ou invalide
 */

/**
 * @swagger
 * /api/auth/refresh:
 *   post:
 *     summary: Renouveler le token d'authentification
 *     tags: [Authentification]
 *     responses:
 *       200:
 *         description: Token renouvelé
 *       401:
 *         description: Refresh token invalide ou expiré
 */

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Déconnexion de l'utilisateur
 *     tags: [Authentification]
 *     responses:
 *       200:
 *         description: Déconnexion réussie
 *       401:
 *         description: Token invalide
 */

/**
 * @swagger
 * /api/auth/logout-all:
 *   post:
 *     summary: Déconnecter l'utilisateur de toutes les sessions
 *     tags: [Authentification]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Toutes les sessions ont été déconnectées
 *       401:
 *         description: Authentification requise
 */