import { describe, expect, it } from 'vitest';
import { api, newTestEvent } from '../helpers/http';

describe('CHG-002 — invalid reservation request envelope does not change D1 inventory', () => {
  it('rejects malformed JSON without consuming seats', async () => {
    const eventId = await newTestEvent(4);
    const result = await api('/api/reservations', {
      method: 'POST',
      body: '{"eventId":',
    });
    expect(result.status).toBe(400);
    expect((await api(`/api/events/${eventId}`)).body.remainingSeats).toBe(4);
  });

  it('rejects text/plain requests without consuming seats', async () => {
    const eventId = await newTestEvent(4);
    const result = await api('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ eventId, email: 'test.student@example.invalid', seatCount: 2 }),
    });
    expect(result.status).toBe(400);
    expect((await api(`/api/events/${eventId}`)).body.remainingSeats).toBe(4);
  });

  it('rejects a top-level JSON array without consuming seats', async () => {
    const eventId = await newTestEvent(4);
    const result = await api('/api/reservations', {
      method: 'POST',
      body: JSON.stringify([{ eventId, email: 'test.student@example.invalid', seatCount: 2 }]),
    });
    expect(result.status).toBe(400);
    expect((await api(`/api/events/${eventId}`)).body.remainingSeats).toBe(4);
  });
});
