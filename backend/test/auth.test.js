const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../src/middleware/authMiddleware');

test('auth middleware accepts a valid bearer token', async () => {
  const token = jwt.sign({ id: 1, username: 'admin', role: 'admin' }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '1h' });
  const req = {
    headers: {
      authorization: `Bearer ${token}`
    }
  };
  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
    }
  };

  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  authMiddleware(req, res, next);

  assert.equal(nextCalled, true);
  assert.equal(req.user.username, 'admin');
  assert.equal(res.statusCode, 200);
});

test('auth middleware accepts a token from the query string for local testing', () => {
  const token = jwt.sign({ id: 2, username: 'tester', role: 'user' }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '1h' });
  const req = {
    query: { token },
    headers: {}
  };
  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
    }
  };

  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  authMiddleware(req, res, next);

  assert.equal(nextCalled, true);
  assert.equal(req.user.username, 'tester');
});

test('auth middleware rejects missing credentials', () => {
  const req = { headers: {} };
  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
    }
  };

  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  authMiddleware(req, res, next);

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
  assert.equal(res.payload.success, false);
});
