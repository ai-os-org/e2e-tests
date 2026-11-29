import { test, expect } from '@playwright/test';

// svc-orders is reached directly on the Compose network; override with ORDERS_URL.
const ORDERS_URL = process.env.ORDERS_URL ?? 'http://svc-orders:8080';

test.describe('Toy ping endpoint', { tag: '@toy-1-ping-endpoint' }, () => {
  test('ping returns pong', { tag: '@toy-1-ping-endpoint/ping-returns-pong' }, async ({ request }) => {
    const res = await request.get(`${ORDERS_URL}/toy/ping`);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/json');
    expect(await res.json()).toEqual({ pong: true });
  });

  test('ping rejects other methods', { tag: '@toy-1-ping-endpoint/ping-rejects-other-methods' }, async ({ request }) => {
    const res = await request.post(`${ORDERS_URL}/toy/ping`);
    expect(res.status()).toBe(405);
    expect(res.headers()['allow']).toBe('GET');
  });
});
