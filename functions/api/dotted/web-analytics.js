const sources = new Set([
  'direct', 'tanabytes', 'instagram', 'tiktok', 'facebook', 'google', 'youtube',
  'reddit', 'linkedin', 'x', 'bing', 'duckduckgo', 'newsletter', 'other_campaign',
  'other_referral',
]);
const hosts = new Set(['tanabytes.it', 'www.tanabytes.it', 'localhost', '127.0.0.1']);
const dayFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Rome',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function reply(status, headers) {
  return new Response(null, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

async function readEvent(request) {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const decoder = new TextDecoder();
  let length = 0;
  let event = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return event + decoder.decode();
      length += value.byteLength;
      if (length > 32) {
        await reader.cancel();
        return '';
      }
      event += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (!hosts.has(url.hostname)) return reply(404);
  if (request.method !== 'POST') return reply(405, { Allow: 'POST' });
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (request.headers.get('Origin') !== url.origin || (fetchSite && fetchSite !== 'same-origin')) {
    return reply(403);
  }
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'text/plain') return reply(415);
  const today = dayFormat.format(new Date());
  const event = await readEvent(request).catch(() => '');
  const source = event.startsWith('view:') ? event.slice(5) : '';
  const kind = source ? 'view' : event;
  if (kind === 'view' ? !sources.has(source) : !['app_store', 'google_play'].includes(kind)) {
    return reply(400);
  }
  if (!env.WEB_ANALYTICS_DB) return reply(503);

  try {
    await env.WEB_ANALYTICS_DB.prepare(
      'INSERT INTO dotted_web_daily (day, kind, source, total) VALUES (?, ?, ?, 1) ' +
      'ON CONFLICT(day, kind, source) DO UPDATE SET total = total + 1',
    ).bind(today, kind, source).run();
    return reply(204);
  } catch {
    return reply(503);
  }
}
