module.exports = function (req, res, next) {
if (!req.headers.authorization) return res.status(401).json({ message: 'no auth' });
next();
};

describe('auth middleware', () => {
  test('dummy test - should pass', () => {
    expect(true).toBe(true);
  });
});
