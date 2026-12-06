import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('RESERVATIONS - Gestion des réservations', () => {

    it('devrait refuser l accès sans authentification', async () => {
        const response = await request(app)
            .get('/api/reservations');

        expect(response.status).toBe(401);
    });

    it('devrait refuser la création sans données', async () => {
        const response = await request(app)
            .post('/api/reservations')
            .send({});

        expect([400, 401, 422]).toContain(response.status);
    });

});