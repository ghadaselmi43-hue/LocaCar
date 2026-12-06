import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

import agencieRoutes from './routes/agencie.routes.js';
import vehicleRoutes from './routes/vehicle.routes.js';
import customerRoutes from './routes/customer.routes.js';
import reservationRoutes from './routes/reservation.routes.js';
import authRoutes from './routes/auth.routes.js';
import statisticsRoutes from './routes/statisticsRoutes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'LocaCar API',
            version: '1.0.0',
            description: 'API de gestion de location de véhicules'
        },
        servers: [
            {
                url: 'http://localhost:3000'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        }
    },
    apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/agencies', agencieRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/statistics', statisticsRoutes);

// Accueil
app.get('/', (req, res) => {
    res.json({
        message: 'Bienvenue sur notre API'
    });
});

// 404
app.use((req, res) => {
    res.status(404).json({
        message: 'Route introuvable'
    });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.statusCode || err.status || 500).json({
        message: err.message || 'Erreur interne du serveur'
    });
});

export default app;