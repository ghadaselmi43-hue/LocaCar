import express from 'express';

import {
    getCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    patchCustomer,
    deleteCustomer
} from '../controller/customer.controller.js';

import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Authentification obligatoire
router.use(authenticateToken);

router.get('/', getCustomers);
router.get('/:id', getCustomerById);

router.post('/', createCustomer);

router.put('/:id', updateCustomer);
router.patch('/:id', patchCustomer);

router.delete('/:id', deleteCustomer);

export default router;
/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Gestion des clients
 */

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Récupérer la liste des clients
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des clients récupérée avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Récupérer un client par son ID
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du client
 *     responses:
 *       200:
 *         description: Client récupéré avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Client introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   put:
 *     summary: Modifier complètement un client
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du client
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               name: Ahmed
 *               email: ahmed@gmail.com
 *               phone: "+216 12345678"
 *     responses:
 *       200:
 *         description: Client modifié avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Client introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   patch:
 *     summary: Modifier partiellement un client
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du client
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               phone: "+216 98765432"
 *     responses:
 *       200:
 *         description: Client mis à jour avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Client introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   delete:
 *     summary: Supprimer un client
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du client
 *     responses:
 *       200:
 *         description: Client supprimé avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Client introuvable
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Créer un nouveau client
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               name: Ahmed
 *               email: ahmed@gmail.com
 *               phone: "+216 12345678"
 *     responses:
 *       201:
 *         description: Client créé avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Authentification requise ou token invalide
 *       500:
 *         description: Erreur serveur
 */