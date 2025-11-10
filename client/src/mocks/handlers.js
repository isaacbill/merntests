import { rest } from 'msw';


export const handlers = [
rest.post('/api/login', (req, res, ctx) => {
const { email } = req.body;
if (!email) return res(ctx.status(400), ctx.json({ message: 'missing email' }));
return res(ctx.status(200), ctx.json({ token: 'fake-jwt-token', user: { id: '1', email } }));
}),
// add handlers for /api/users, /api/posts etc.
];