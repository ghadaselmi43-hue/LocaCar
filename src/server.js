import express from 'express';
import dotenv from 'dotenv';
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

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

// ===============================
// CONFIGURATION SWAGGER
// ===============================

const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "LocaCar API",
            version: "1.0.0",
            description: "Documentation de l'API LocaCar - Gestion de location de véhicules"
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}`,
                description: "Serveur local"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },

    apis: ["./src/routes/*.js"]
};

// Générer la documentation Swagger
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Route Swagger
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// ===============================
// ROUTES API
// ===============================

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

// ===============================
// GESTION DES ERREURS
// ===============================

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

// ===============================
// DEMARRAGE SERVEUR
// ===============================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(`Documentation Swagger : http://localhost:${PORT}/api-docs`);
});