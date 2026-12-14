const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../server');

describe('Sprint Notes App', () => {
  it('GET /health returns 200 ok', async () => {
    const server = app.listen(0);
    try {
      const { port } = server.address();
      const res = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/health`, (r) => {
          let body = '';
          r.on('data', (c) => (body += c));
          r.on('end', () => resolve({ status: r.statusCode, body }));
        }).on('error', reject);
      });
      assert.equal(res.status, 200);
      const json = JSON.parse(res.body);
      assert.equal(json.status, 'ok');
    } finally {
      server.close();
    }
  });
});
