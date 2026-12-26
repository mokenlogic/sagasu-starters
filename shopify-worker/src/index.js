// Cloudflare Worker proxy for a Shopify storefront.
// A Shopify theme has no server of its own, so this Worker holds SAGASU_API_KEY and forwards probe requests.
//
// Configure in wrangler.toml:  SITE_ID, ALLOWED_ORIGINS (comma-separated storefront origins)
// Configure as a secret:       SAGASU_API_KEY  (npx wrangler secret put SAGASU_API_KEY)

const API_URL = 'https://api.sagasu.ai'

function json(body, status, headers) {
  return new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json' } })
}

export default {
  async fetch(request, env) {
    const allowed = String(env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean)
    const origin = request.headers.get('Origin') || ''
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0] || '',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    }

    // Only your storefront may call this Worker.
    if (!allowed.includes(origin)) return json({ error: 'Forbidden origin' }, 403, cors)
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors)
    if (!env.SAGASU_API_KEY || !env.SITE_ID) return json({ error: 'Worker not configured' }, 503, cors)

    // The probe sends JSON, or text/plain when it uses sendBeacon on page leave.
    let body
    try {
      body = JSON.parse(await request.text())
    } catch {
      return json({ error: 'Invalid JSON body' }, 400, cors)
    }
    if (!body || typeof body.payload !== 'object' || body.payload === null) {
      return json({ error: 'Invalid probe envelope' }, 400, cors)
    }

    const isEvent = body.kind === 'event'
    const payload = isEvent
      ? { ...body.payload, site_id: env.SITE_ID }
      : { ...body.payload, site: { ...(body.payload.site || {}), site_id: env.SITE_ID } }

    try {
      const upstream = await fetch(`${env.SAGASU_API_URL || API_URL}${isEvent ? '/v1/shadow/event' : '/v1/predict'}`, {
        method: 'POST',
        headers: { 'X-API-Key': env.SAGASU_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      })
      return new Response(await upstream.text(), {
        status: upstream.status,
        headers: { ...cors, 'Content-Type': 'application/json' },
      })
    } catch {
      return json({ error: 'Upstream unavailable' }, 502, cors)
    }
  },
}
