import express from 'express';

import {
    getReservations,
    getReservationById,
    createReservation,
    cancelReservation,
    confirmReservation,
    completeReservation
} from '../controller/reservation.controller.js';

import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Authentification obligatoire
router.use(authenticateToken);

// Consultation
router.get('/', getReservations);
router.get('/:id', getReservationById);

// Création
router.post('/', createReservation);

// Gestion du statut
router.patch('/:id/cancel', cancelReservation);
router.patch('/:id/confirm', confirmReservation);
router.patch('/:id/complete', completeReservation);

export default router;

/**
 * @swagger
 * tags:
 *   name: Reservations
 *   description: Gestion des réservations
 */

/**
 * @swagger
 * /api/reservations:
 *   get:
 *     summary: Récupérer toutes les réservations
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des réservations récupérée avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/reservations/{id}:
 *   get:
 *     summary: Récupérer une réservation par son ID
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de la réservation
 *     responses:
 *       200:
 *         description: Réservation récupérée avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Réservation introuvable
 *       500:
 *         description: Erreur serveur
 *
 *   patch:
 *     summary: Modifier une réservation (non défini par cette route)
 *     tags: [Reservations]
 *     deprecated: true
 *     responses:
 *       405:
 *         description: Méthode non disponible
 */

/**
 * @swagger
 * /api/reservations:
 *   post:
 *     summary: Créer une nouvelle réservation
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               customerId: "65f123456789"
 *               agencyId: "65f987654321"
 *               date: "2026-12-10"
 *               status: pending
 *     responses:
 *       201:
 *         description: Réservation créée avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Authentification requise ou token invalide
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/reservations/{id}/cancel:
 *   patch:
 *     summary: Annuler une réservation
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de la réservation
 *     responses:
 *       200:
 *         description: Réservation annulée avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Réservation introuvable
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/reservations/{id}/confirm:
 *   patch:
 *     summary: Confirmer une réservation
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de la réservation
 *     responses:
 *       200:
 *         description: Réservation confirmée avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Réservation introuvable
 *       500:
 *         description: Erreur serveur
 */

/**
 * @swagger
 * /api/reservations/{id}/complete:
 *   patch:
 *     summary: Marquer une réservation comme terminée
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant de la réservation
 *     responses:
 *       200:
 *         description: Réservation terminée avec succès
 *       401:
 *         description: Authentification requise ou token invalide
 *       404:
 *         description: Réservation introuvable
 *       500:
 *         description: Erreur serveur
 */