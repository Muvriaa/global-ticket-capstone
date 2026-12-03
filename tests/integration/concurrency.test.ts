import { describe, expect, it } from 'vitest';
import { api, newTestEvent, reservation } from '../helpers/http';
describe('local D1 concurrency', () => {
  it('never sells 2 seats when only 1 is available', async () => {
    const id = await newTestEvent(1);
    const [one, two] = await Promise.all([
      api('/api/reservations', reservation(id)),
      api('/api/reservations', reservation(id)),
    ]);
    expect([one.status, two.status].sort()).toEqual([201, 409]);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(0);
  });
  it('never oversells when two groups each request 3 of 5 seats', async () => {
    const id = await newTestEvent(5);
    const [one, two] = await Promise.all([
      api('/api/reservations', reservation(id, 3)),
      api('/api/reservations', reservation(id, 3)),
    ]);
    expect([one.status, two.status].sort()).toEqual([201, 409]);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(2);
  });
  it('restores group seats exactly once under concurrent cancellation', async () => {
    const id = await newTestEvent(7);
    const booked = await api('/api/reservations', reservation(id, 5));
    expect(booked.status).toBe(201);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(2);
    const endpoint = `/api/reservations/${booked.body.reservationId}/cancel`;
    const req = { method: 'POST', body: JSON.stringify({ cancelToken: booked.body.cancelToken }) };
    const [one, two] = await Promise.all([api(endpoint, req), api(endpoint, req)]);
    expect([one.status, two.status].sort()).toEqual([200, 404]);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(7);
  });

});
