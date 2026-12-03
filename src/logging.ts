// Never record request bodies, credentials, emails, cancellation codes, or
// user-controlled URL segments. Only known route templates appear in logs.
export function safeRoute(pathname: string): string {
  if (pathname === '/api/health' || pathname === '/api/events' ||
      pathname === '/api/config' || pathname === '/api/admin/events' ||
      pathname === '/api/reservations') return pathname;
  if (/^\/api\/events\/[^/]+$/.test(pathname)) return '/api/events/:id';
  if (/^\/api\/reservations\/[^/]+\/cancel$/.test(pathname)) {
    return '/api/reservations/:id/cancel';
  }
  return pathname.startsWith('/api/') ? '/api/other' : '/other';
}

export function logRequest(
  requestId: string, method: string, pathname: string, status: number, durationMs: number,
): void {
  const errorCode = status >= 500 ? 'server_error' :
    status === 409 ? 'capacity_conflict' :
    status >= 400 ? 'client_error' : null;
  console.info(JSON.stringify({
    kind: 'http', requestId, method, route: safeRoute(pathname),
    status, durationMs: Math.round(durationMs), errorCode,
    timestamp: new Date().toISOString(),
  }));
}
