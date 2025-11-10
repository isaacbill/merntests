// server/__tests__/users.integration.test.js
jest.setTimeout(300000); // 5 minutes

const request = require('supertest');
const app = require('../app');

beforeEach(() => {
  app.resetUsers(); // clear in-memory users
});

test('POST /api/users creates user', async () => {
  const res = await request(app)
    .post('/api/users')
    .send({ name: 'A', email: 'a@x.com', password: 'pw' });

  expect(res.statusCode).toBe(201);
  expect(res.body).toHaveProperty('id');
  expect(res.body.name).toBe('A');
  expect(res.body.email).toBe('a@x.com');
});
