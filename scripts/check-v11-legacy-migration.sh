#!/usr/bin/env bash
set -euo pipefail

# Isolated LOCAL D1 test. Never pass --remote here: production retains its v1.0 row.
cd "$(dirname "$0")/.."
state="$(mktemp -d)"
trap 'rm -rf "$state"' EXIT

npx wrangler d1 execute ticket-db --local --persist-to "$state" --file migrations/0001_initial_v1.sql >/dev/null
cat > "$state/legacy.sql" <<'SQL'
INSERT INTO events (id, title, starts_at, capacity, remaining_seats)
VALUES ('legacy-event', 'Legacy local test', '2027-03-01T09:00:00Z', 5, 4);
INSERT INTO reservations (id, event_id, email, cancel_token_hash, status)
VALUES ('legacy-reservation', 'legacy-event', 'synthetic@example.invalid', 'local-hash-only', 'active');
SQL
npx wrangler d1 execute ticket-db --local --persist-to "$state" --file "$state/legacy.sql" >/dev/null
npx wrangler d1 execute ticket-db --local --persist-to "$state" --file migrations/0002_seat_count_v11.sql >/dev/null

cat > "$state/verify.sql" <<'SQL'
CREATE TABLE legacy_compatibility_check (ok INTEGER NOT NULL CHECK(ok = 1));
INSERT INTO legacy_compatibility_check (ok)
SELECT CASE WHEN
  (SELECT count(*) FROM reservations WHERE id = 'legacy-reservation' AND event_id = 'legacy-event' AND status = 'active' AND seat_count = 1) = 1
  AND
  (SELECT remaining_seats FROM events WHERE id = 'legacy-event') = 4
THEN 1 ELSE 0 END;
SQL
npx wrangler d1 execute ticket-db --local --persist-to "$state" --file "$state/verify.sql" >/dev/null
echo "PASS: isolated v1.0 row survives local 0002 migration with seat_count=1 and inventory=4"
