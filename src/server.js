import express from 'express';
import dotenv from 'dotenv';

import agencieRoutes from './routes/agencie.routes.js';
import vehicleRoutes from './routes/vehicle.routes.js';
import customerRoutes from './routes/customer.routes.js';
import reservationRoutes from './routes/reservation.routes.js';
import authRoutes from './routes/auth.routes.js';

dotenv.config({
    path: new URL('./.env', import.meta.url)
});

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/agencies', agencieRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/auth', authRoutes);

// Route d'accueil
app.get('/', (req, res) => {
    res.json({
        message: 'Bienvenue sur notre API'
    });
});

// Gestion des routes inexistantes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route introuvable'
    });
});

// Gestion globale des erreurs
app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        message: err.message || 'Erreur interne du serveur'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});