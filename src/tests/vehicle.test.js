import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import app from '../app.js';

vi.mock('../repositories/vehicle.repositories.js', () => ({
    findAll: vi.fn().mockResolvedValue([])
}));

describe('VEHICLES - Gestion des véhicules', () => {

    it('devrait récupérer la liste des véhicules', async () => {
        const response = await request(app)
            .get('/api/vehicles');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    it('devrait refuser un véhicule avec des données invalides', async () => {
        const response = await request(app)
            .post('/api/vehicles')
            .send({});

        expect([400, 422]).toContain(response.status);
    });

});