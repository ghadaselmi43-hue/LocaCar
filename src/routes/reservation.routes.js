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