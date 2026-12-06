import dotenv from 'dotenv';
import app from './app.js';

dotenv.config({
    path: new URL('./.env', import.meta.url)
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(`Swagger : http://localhost:${PORT}/api-docs`);
});