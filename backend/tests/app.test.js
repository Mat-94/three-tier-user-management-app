const request = require('supertest');
const app = require('../app');

describe('User API', () => {

    test('GET /api/users should return a list of users', async () => {
        const response = await request(app).get('/api/users');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

});
