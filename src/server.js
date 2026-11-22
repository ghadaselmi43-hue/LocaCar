
import express from 'express';
import dotenv from 'dotenv';
import agencieRoutes from './routes/agencie.routes.js';
import vehicleRoutes from './routes/vehicle.routes.js';

dotenv.config({ path: new URL('./.env', import.meta.url) });

const app = express();

app.use(express.json());

// Routes
app.use('/api/agencies', agencieRoutes);
app.use('/api/vehicles', vehicleRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenue sur notre API' });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});