import express from 'express';
import {
    getGeneralStatistics,
    getReservationStatistics,
        getRecentReservations
} from '../controllers/statisticsController.js';

const router = express.Router();

router.get('/general', getGeneralStatistics);
router.get('/reservations', getReservationStatistics);
router.get('/recent', getRecentReservations);

export default router;