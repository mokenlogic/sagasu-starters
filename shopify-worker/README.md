# Sagasu proxy for Shopify (Cloudflare Worker)

A Shopify theme cannot keep a secret, so the API key lives in a Cloudflare Worker. The theme loads the probe, the probe posts to the Worker, and the Worker calls Sagasu.

You need a Cloudflare account (the free plan is enough for this Worker) and access to your theme code.

## 1. Deploy the Worker

```bash
npm install
# edit wrangler.toml: SITE_ID and ALLOWED_ORIGINS
npx wrangler secret put SAGASU_API_KEY
npm run deploy
```

- `SITE_ID` is the domain you registered in the [Sagasu console](https://console.sagasu.ai).
- `ALLOWED_ORIGINS` lists every origin your storefront is served from, for example `https://your-store.com,https://your-store.myshopify.com`. Requests from any other origin get HTTP 403.

Wrangler prints the Worker URL, for example `https://sagasu-proxy.<your-subdomain>.workers.dev`.

## 2. Add the probe to your theme

1. In the theme editor choose **Edit code**.
2. Create `snippets/sagasu-probe.liquid` with the contents of [`theme/sagasu-probe.liquid`](theme/sagasu-probe.liquid).
3. Replace `data-site-id` and `data-endpoint` (the Worker URL).
4. In `layout/theme.liquid`, add this line just before `</body>`:

```liquid
{% unless request.page_type contains 'customers' %}
  {% render 'sagasu-probe' %}
{% endunless %}
```

The guard keeps the probe off login, register and account pages, which classic customer accounts render through this layout. Checkout runs outside the theme, so the probe never loads there.

## 3. Check it

Open your storefront, then in the browser console run:

```js
window.Sagasu.getLastPrediction()
```

You should see `scores` with four entries from the Shopify preset: `will_continue_browsing`, `will_leave_immediately`, `will_visit_product`, `will_visit_cart_or_checkout`.

If you get nothing, look at the Network tab for the request to your Worker: 403 means the origin is missing from `ALLOWED_ORIGINS`, 503 means the secret or `SITE_ID` is not set.

## 4. Use the scores

The snippet ends with an empty `sagasu:predict` handler. Put your own rule there: open a popup, start a chat, or send an A/B test event. Nothing is shown to visitors until you add one.

Whether a coupon shown by such a rule actually pays for itself is something only a randomized test on your store can tell you. The scores rank visitors; they do not say who would have bought without the coupon.
