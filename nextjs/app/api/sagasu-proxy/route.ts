// Server-side proxy: the browser probe posts here, and only this route knows SAGASU_API_KEY.
const API_URL = (process.env.SAGASU_API_URL || 'https://api.sagasu.ai').replace(/\/+$/, '')

export async function POST(req: Request) {
  const apiKey = process.env.SAGASU_API_KEY
  const siteId = process.env.SAGASU_SITE_ID
  if (!apiKey || !siteId) {
    return Response.json({ error: 'Set SAGASU_API_KEY and SAGASU_SITE_ID on the server' }, { status: 503 })
  }

  // Same-origin only: a browser on another site cannot spend your quota.
  const origin = req.headers.get('origin')
  if (origin && origin !== `https://${req.headers.get('host')}` && origin !== `http://${req.headers.get('host')}`) {
    return Response.json({ error: 'Forbidden origin' }, { status: 403 })
  }

  // The probe sends JSON, or text/plain when it uses sendBeacon on page leave.
  let body: { kind?: string; payload?: Record<string, unknown> }
  try {
    body = JSON.parse(await req.text())
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }
  if (!body.payload || typeof body.payload !== 'object') {
    return Response.json({ error: 'Invalid probe envelope' }, { status: 400 })
  }

  const isEvent = body.kind === 'event'
  const payload = isEvent
    ? { ...body.payload, site_id: siteId }
    : { ...body.payload, site: { ...((body.payload.site as object) || {}), site_id: siteId } }

  try {
    const upstream = await fetch(`${API_URL}${isEvent ? '/v1/shadow/event' : '/v1/predict'}`, {
      method: 'POST',
      headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    })
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    return Response.json({ error: 'Upstream unavailable' }, { status: 502 })
  }
}
