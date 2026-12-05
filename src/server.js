
import express from 'express';
import dotenv from 'dotenv';

import agencieRoutes from './routes/agencie.routes.js';
import vehicleRoutes from './routes/vehicle.routes.js';
import customerRoutes from './routes/customer.routes.js';
import reservationRoutes from './routes/reservation.routes.js';
import authRoutes from './routes/auth.routes.js';

dotenv.config({ path: new URL('./.env', import.meta.url) });

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// TEST BODY

app.post('/register', (req, res) => {
    console.log("BODY :", req.body);
   
     res.json({
        body: req.body
    });
});
app.post('/login', (req, res) => {
    console.log("BODY :", req.body);
   
     res.json({
        body: req.body
    });
});


// Routes
app.use('/api/agencies', agencieRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenue sur notre API' });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});