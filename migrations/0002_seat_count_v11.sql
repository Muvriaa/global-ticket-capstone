-- v1.1 additive schema migration: preserve all v1.0 reservations as one seat.
-- Do not edit 0001_initial_v1.sql or apply this migration remotely during local development.
ALTER TABLE reservations
ADD COLUMN seat_count INTEGER NOT NULL DEFAULT 1
CHECK (seat_count BETWEEN 1 AND 5);
