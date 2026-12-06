import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('CUSTOMERS - Autorisations', () => {

    it('devrait refuser l accès sans token JWT', async () => {
        const response = await request(app)
            .get('/api/customers');

        expect(response.status).toBe(401);
    });

    it('devrait refuser l accès avec un token invalide', async () => {
        const response = await request(app)
            .get('/api/customers')
            .set('Authorization', 'Bearer token_invalide');

        expect(response.status).toBe(401);
    });

});