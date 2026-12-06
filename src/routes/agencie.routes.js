
import express from 'express';
import * as agencieController from '../controller/agencie.controller.js';

const router = express.Router();

router.get('/', agencieController.getAllAgencies);
router.get('/:id', agencieController.getAgencyById);
router.post('/', agencieController.createAgency);
router.put('/:id', agencieController.updateAgency);
router.patch('/:id', agencieController.patchAgency);
router.delete('/:id', agencieController.deleteAgency);

export default router;
/**
 * @swagger
 * tags:
 *   name: Agencies
 *   description: Gestion des agences
 */

/**
 * @swagger
 * /api/agencies:
 *   get:
 *     summary: Récupérer toutes les agences
 *     tags: [Agencies]
 *     responses:
 *       200:
 *         description: Liste des agences récupérée avec succès
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/agencies/{id}:
 *   get:
 *     summary: Récupérer une agence par son ID
 *     tags: [Agencies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de l'agence
 *     responses:
 *       200:
 *         description: Agence récupérée avec succès
 *       404:
 *         description: Agence introuvable
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/agencies:
 *   post:
 *     summary: Créer une nouvelle agence
 *     tags: [Agencies]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Agence Tunis
 *               address:
 *                 type: string
 *                 example: Avenue Habib Bourguiba, Tunis
 *               phone:
 *                 type: string
 *                 example: "+216 71 123 456"
 *               email:
 *                 type: string
 *                 example: agence@gmail.com
 *     responses:
 *       201:
 *         description: Agence créée avec succès
 *       400:
 *         description: Données invalides
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/agencies/{id}:
 *   put:
 *     summary: Modifier complètement une agence
 *     tags: [Agencies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de l'agence
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Agence Sousse
 *               address:
 *                 type: string
 *                 example: Centre-ville, Sousse
 *               phone:
 *                 type: string
 *                 example: "+216 73 123 456"
 *               email:
 *                 type: string
 *                 example: sousse@gmail.com
 *     responses:
 *       200:
 *         description: Agence modifiée avec succès
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Agence introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   patch:
 *     summary: Modifier partiellement une agence
 *     tags: [Agencies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de l'agence
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Nouvelle agence
 *               address:
 *                 type: string
 *                 example: Tunis
 *               phone:
 *                 type: string
 *                 example: "+216 71 555 555"
 *               email:
 *                 type: string
 *                 example: nouvelle@gmail.com
 *     responses:
 *       200:
 *         description: Agence mise à jour avec succès
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Agence introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   delete:
 *     summary: Supprimer une agence
 *     tags: [Agencies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de l'agence
 *     responses:
 *       200:
 *         description: Agence supprimée avec succès
 *       404:
 *         description: Agence introuvable
 *       500:
 *         description: Erreur serveur
 */