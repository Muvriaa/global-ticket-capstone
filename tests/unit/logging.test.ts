import { afterEach, describe, expect, it, vi } from 'vitest';
import { logRequest, safeRoute } from '../../src/logging';

afterEach(() => vi.restoreAllMocks());

describe('privacy-safe Worker observability', () => {
  it('uses a route template instead of logging a reservation identifier', () => {
    expect(safeRoute('/api/reservations/abc%40example.invalid/cancel'))
      .toBe('/api/reservations/:id/cancel');
    expect(safeRoute('/api/events/attendee%40example.invalid'))
      .toBe('/api/events/:id');
    expect(safeRoute('/api/unknown?token=secret')).toBe('/api/other');
    expect(safeRoute('/private/secret-token')).toBe('/other');
    expect(safeRoute('/api/health')).toBe('/api/health');
  });

  it('logs only safe fields and distinguishes capacity conflicts from server errors', () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    logRequest('server-generated-id', 'POST',
      '/api/reservations/customer%40example.invalid/cancel', 409, 12.6);
    logRequest('another-id', 'GET', '/api/events', 500, 7);
    const firstRaw = String(log.mock.calls[0][0]);
    const first = JSON.parse(firstRaw);
    const second = JSON.parse(String(log.mock.calls[1][0]));
    expect(first).toMatchObject({
      kind: 'http',
      requestId: 'server-generated-id',
      method: 'POST',
      route: '/api/reservations/:id/cancel',
      status: 409,
      errorCode: 'capacity_conflict',
      durationMs: 13,
    });
    expect(firstRaw).not.toContain('customer');
    expect(firstRaw).not.toContain('example.invalid');
    expect(second).toMatchObject({ status: 500, errorCode: 'server_error' });
  });
});
