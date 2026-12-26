# Sagasu Next.js starter

A minimal Next.js (App Router) site that loads the Sagasu probe, proxies it through a server route, and shows the live probabilities for the current visit.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in SAGASU_API_KEY and SAGASU_SITE_ID
npm run dev
```

Open <http://localhost:3000>. The scores appear a moment after the page loads. Open the second page and come back to see them update.

`SAGASU_SITE_ID` must be a domain you registered in the [console](https://console.sagasu.ai), and the key must be allowed to call it.

## Files that matter

| File | Purpose |
| --- | --- |
| `app/api/sagasu-proxy/route.ts` | Adds the API key on the server, rejects other origins, and forces your `site_id` |
| `app/layout.tsx` | Loads the probe on every page of this layout |
| `app/components/ExitOffer.tsx` | Listens for `sagasu:predict` and shows an example offer above a threshold |

## Adding it to an existing app

1. Copy `app/api/sagasu-proxy/route.ts`.
2. Add the `<Script>` tag from `app/layout.tsx` to the layout of your public pages. Keep it off login, account, checkout and admin layouts.
3. Set `SAGASU_API_KEY` and `SAGASU_SITE_ID` in your host's server environment. Never use a `NEXT_PUBLIC_` name for the key.

## Asking your own questions

The default probe asks three general questions. To ask your own, drop the `data-*` attributes and call `window.Sagasu.init({ siteId, endpoint, questions: [...] })` as shown in the [probe docs](https://sagasu.ai/docs/web-probe.md). Up to 16 questions per request.

## Recording outcomes

Call `window.Sagasu.trackEvent("your_event_name")` when something you care about happens. Sagasu compares its earlier predictions with these events; the results are in the Reports tab of the console.
