import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import app from '../app.js';

vi.mock('../repositories/user.repositories.js', () => ({
    findByEmail: vi.fn().mockResolvedValue(null)
}));

describe('AUTH - Authentification', () => {

    it('devrait vérifier les routes Auth', async () => {
        const response = await request(app)
            .get('/api/auth/test');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });

    it('devrait refuser une inscription avec des données invalides', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: '',
                email: 'email-invalide',
                password: '123'
            });

        expect(response.status).toBe(400);
    });

    it('devrait refuser une connexion avec des identifiants incorrects', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'inconnu@example.com',
                password: 'WrongPassword123!'
            });

        expect([400, 401]).toContain(response.status);
    });

});