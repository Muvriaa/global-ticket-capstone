import type { AppEnv } from '../types';

// v1.1: execute inventory change and reservation insert in one D1 batch.
// Every reservation stores its full 1–5-seat quantity; an old v1.0 row
// automatically has seat_count=1 from the additive D1 migration.
export async function reserveSeats(env: AppEnv, input: {
  id: string; eventId: string; email: string; cancelTokenHash: string; seatCount: number;
}): Promise<'created' | 'sold_out' | 'not_found'> {
  const [update, insert] = await env.DB.batch([
    env.DB.prepare(`UPDATE events SET remaining_seats = remaining_seats - ?2
      WHERE id = ?1 AND remaining_seats >= ?2`).bind(input.eventId, input.seatCount),
    env.DB.prepare(`INSERT INTO reservations
      (id, event_id, email, cancel_token_hash, status, seat_count)
      SELECT ?1, ?2, ?3, ?4, 'active', ?5 WHERE changes() = 1`)
      .bind(input.id, input.eventId, input.email, input.cancelTokenHash, input.seatCount),
  ]);
  if (update.meta.changes === 0) {
    const exists = await env.DB.prepare('SELECT 1 FROM events WHERE id = ?1')
      .bind(input.eventId).first();
    return exists ? 'sold_out' : 'not_found';
  }
  if (insert.meta.changes !== 1) throw new Error('Atomic reservation mismatch');
  return 'created';
}

export async function cancelSeats(env: AppEnv, id: string, hash: string): Promise<boolean> {
  // changes() in the second statement gates restoration on the *preceding*
  // active→cancelled status transition. The stored quantity is authoritative.
  const [update, restore] = await env.DB.batch([
    env.DB.prepare(`UPDATE reservations SET status = 'cancelled'
      WHERE id = ?1 AND cancel_token_hash = ?2 AND status = 'active'`).bind(id, hash),
    env.DB.prepare(`UPDATE events SET remaining_seats = remaining_seats +
      (SELECT seat_count FROM reservations WHERE id = ?1)
      WHERE id = (SELECT event_id FROM reservations WHERE id = ?1)
        AND changes() = 1`).bind(id),
  ]);
  if (update.meta.changes === 0) return false;
  if (restore.meta.changes !== 1) throw new Error('Atomic cancellation mismatch');
  return true;
}
