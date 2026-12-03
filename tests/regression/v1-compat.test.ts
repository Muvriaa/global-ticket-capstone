import { describe, expect, it } from 'vitest';
import { api, newTestEvent, reservation } from '../helpers/http';
describe('v1.0 historical contract regression after v1.1 migration', () => {
  it('keeps seatCount=1 in v1.0 receipt and preserves GET event shape', async () => {
    const id = await newTestEvent(2);
    const result = await api('/api/reservations', reservation(id, 1));
    expect(result.status).toBe(201);
    expect(result.body).toHaveProperty('reservationId');
    expect(result.body).toHaveProperty('cancelToken');
    expect(result.body.seatCount).toBe(1);
    const event = await api(`/api/events/${id}`);
    expect(event.body).toMatchObject({ id, remainingSeats: 1 });
    expect(typeof event.body.title).toBe('string');
    expect(typeof event.body.startsAt).toBe('string');
  });
  it('preserves v1 one-seat cancellation semantics on the upgraded schema', async () => {
    const id = await newTestEvent(5);
    const booked = await api('/api/reservations', reservation(id, 1));
    expect(booked.status).toBe(201);
    expect(booked.body.seatCount).toBe(1);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(4);
    const cancelled = await api(`/api/reservations/${booked.body.reservationId}/cancel`, {
      method: 'POST', body: JSON.stringify({ cancelToken: booked.body.cancelToken }),
    });
    expect(cancelled.status).toBe(200);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(5);
  });

});
