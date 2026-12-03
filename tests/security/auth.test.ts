import { describe, expect, it } from 'vitest';
import { api, newTestEvent, reservation } from '../helpers/http';
describe('local security: admin and cancellation credentials', () => {
  it('rejects missing/wrong administrator token', async () => {
    const input = JSON.stringify({ title: 'Private Event', startsAt: '2027-03-01T09:00:00Z', capacity: 1 });
    const unauthorized = await api('/api/admin/events', { method: 'POST', body: input });
    expect(unauthorized.status).toBe(401);
    expect(unauthorized.requestId).toMatch(/^[0-9a-f-]{36}$/);
    expect((await api('/api/admin/events', {
      method: 'POST', headers: { Authorization: 'Bearer totally-wrong' }, body: input,
    })).status).toBe(401);
  });
  it('wrong or reused cancellation code returns 404 and never restores twice', async () => {
    const id = await newTestEvent(1);
    const booked = await api('/api/reservations', reservation(id));
    expect(booked.status).toBe(201);
    const path = `/api/reservations/${booked.body.reservationId}/cancel`;
    const bad = await api(path, { method: 'POST', body: JSON.stringify({ cancelToken: '0'.repeat(32) }) });
    expect(bad.status).toBe(404);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(0);
    const good = { method: 'POST', body: JSON.stringify({ cancelToken: booked.body.cancelToken }) };
    expect((await api(path, good)).status).toBe(200);
    expect((await api(path, good)).status).toBe(404);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(1);
  });
  it('rejects wrong and reused codes for group reservations without restoring twice', async () => {
    const id = await newTestEvent(8);
    const booked = await api('/api/reservations', reservation(id, 4));
    expect(booked.status).toBe(201);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(4);
    const endpoint = `/api/reservations/${booked.body.reservationId}/cancel`;
    const wrong = await api(endpoint, {
      method: 'POST', body: JSON.stringify({ cancelToken: '0'.repeat(32) }),
    });
    expect(wrong.status).toBe(404);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(4);
    const req = { method: 'POST', body: JSON.stringify({ cancelToken: booked.body.cancelToken }) };
    expect((await api(endpoint, req)).status).toBe(200);
    expect((await api(endpoint, req)).status).toBe(404);
    expect((await api(`/api/events/${id}`)).body.remainingSeats).toBe(8);
  });

});
