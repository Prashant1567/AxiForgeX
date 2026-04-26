import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import test from 'node:test';

process.env.NODE_ENV = 'test';
const { default: app } = await import('../index.js');

function request(server, path, body) {
  const address = server.address();

  return new Promise((resolve, reject) => {
    const req = globalThis.fetch(`http://127.0.0.1:${address.port}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    req.then(resolve, reject);
  });
}

async function withServer(fn) {
  const server = createServer(app);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    return await fn(server);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

async function readSse(response) {
  const text = await response.text();
  return text
    .split('\n')
    .filter(line => line.startsWith('data: '))
    .map(line => line.slice(6).trim())
    .filter(line => line && line !== '[DONE]')
    .map(line => JSON.parse(line));
}

test('submit journey streams completed analysis stages', async () => {
  await withServer(async server => {
    const response = await request(server, '/api/analyze', {
      problem: 'We are losing 15% of users during onboarding and need to improve activation without weakening security.',
      domain: 'auto',
    });

    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type').includes('text/event-stream'), true);

    const events = await readSse(response);
    const completed = events.filter(event => event.status === 'completed');

    assert.equal(completed.at(-1).stage, 'synthesis');
    assert.match(completed.at(-1).content.analysis, /## Next steps/);
  });
});

test('empty input returns a clear validation error', async () => {
  await withServer(async server => {
    const response = await request(server, '/api/analyze', { problem: '', domain: 'auto' });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.match(body.error, /concrete issue/);
  });
});

test('weird invalid input returns a validation error', async () => {
  await withServer(async server => {
    const response = await request(server, '/api/analyze', { problem: '!!!!!!!!!!!!!!!!! ??????', domain: 'auto' });

    assert.equal(response.status, 400);
  });
});

test('long input is accepted when under the configured limit', async () => {
  await withServer(async server => {
    const response = await request(server, '/api/analyze', {
      problem: 'Our operational workflow keeps delaying customer handoffs and we need a robust improvement plan. '.repeat(60),
      domain: 'operational',
    });

    assert.equal(response.status, 200);
    const events = await readSse(response);
    assert.ok(events.some(event => event.stage === 'classification' && event.status === 'completed'));
  });
});
