
import express from "express";

import {
    getAll,
    getById,
    create,
    update,
    remove
} from "../controller/vehicle.controller.js";



export const router = express.Router();

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.patch("/:id", update);
router.delete("/:id", remove);


export default router;

/**
 * @swagger
 * tags:
 *   name: Vehicles
 *   description: Gestion des véhicules
 */

/**
 * @swagger
 * /api/vehicles:
 *   get:
 *     summary: Récupérer tous les véhicules
 *     tags: [Vehicles]
 *     responses:
 *       200:
 *         description: Liste des véhicules récupérée avec succès
 *       500:
 *         description: Erreur serveur
 *
 *   post:
 *     summary: Créer un nouveau véhicule
 *     tags: [Vehicles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               brand:
 *                 type: string
 *                 example: Toyota
 *               model:
 *                 type: string
 *                 example: Corolla
 *               registrationNumber:
 *                 type: string
 *                 example: 123 TU 4567
 *               year:
 *                 type: integer
 *                 example: 2024
 *               color:
 *                 type: string
 *                 example: White
 *     responses:
 *       201:
 *         description: Véhicule créé avec succès
 *       400:
 *         description: Données invalides
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/vehicles/{id}:
 *   get:
 *     summary: Récupérer un véhicule par son ID
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du véhicule
 *     responses:
 *       200:
 *         description: Véhicule récupéré avec succès
 *       404:
 *         description: Véhicule introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   put:
 *     summary: Modifier complètement un véhicule
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du véhicule
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               brand: Toyota
 *               model: Yaris
 *               registrationNumber: 123 TU 7890
 *               year: 2025
 *               color: Black
 *     responses:
 *       200:
 *         description: Véhicule modifié avec succès
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Véhicule introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   patch:
 *     summary: Modifier partiellement un véhicule
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du véhicule
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               color: Red
 *     responses:
 *       200:
 *         description: Véhicule mis à jour avec succès
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Véhicule introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   delete:
 *     summary: Supprimer un véhicule
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du véhicule
 *     responses:
 *       200:
 *         description: Véhicule supprimé avec succès
 *       404:
 *         description: Véhicule introuvable
 *       500:
 *         description: Erreur serveur
 */