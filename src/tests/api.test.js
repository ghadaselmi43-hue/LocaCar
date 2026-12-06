import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('API - Disponibilité', () => {

    it('devrait vérifier que l API fonctionne', async () => {
        const response = await request(app).get('/');

        expect(response.status).toBe(200);
        expect(response.body.message)
            .toBe('Bienvenue sur notre API');
    });

    it('devrait retourner 404 pour une route inexistante', async () => {
        const response = await request(app).get('/route-inexistante');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Route introuvable');
    });

    it('devrait afficher la documentation Swagger', async () => {
        const response = await request(app).get('/api-docs/');

        expect(response.status).toBe(200);
    });

});