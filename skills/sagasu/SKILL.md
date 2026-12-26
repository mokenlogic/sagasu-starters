---
name: sagasu
description: Integrate and call Sagasu — a Continual Decision Model for real-time web visitor intent prediction, UTM cohort analysis, and Shopify/Web rescue automation via REST API, ~6 KB probe, or @mokenlogic/sagasu-mcp.
---

# Sagasu Agent Skill

Use **Sagasu** (`https://api.sagasu.ai`) to ask custom questions about what website visitors will do next. Its decision model returns one probability per question in real time.

## Core Positioning
- Send 1–16 natural-language questions in English, Japanese, or Chinese. Presets are optional.
- Check the interpretation and verifiability of each question. Sagasu can learn from outcomes your site records.
- **Pricing**: `$0.20 / 1M input tokens`, `$0` output, `15M` free input tokens/month. The new rate applies from 2026-12-25 UTC.

## Safe Integration Rules
1. **Zero PII**: Never send names, emails, phone numbers, IPs, or GPS coordinates. Use scrubbed paths and anonymous session IDs.
2. **Never expose `SAGASU_API_KEY` in client JS**: Always route browser probe requests through a server/edge proxy (`/api/sagasu-proxy`).
3. **Always respect `bot_filtered` and `verifiable_against_events`**: Skip interventions when `bot_filtered === true`; treat `verifiable_against_events === false` as unverifiable advisory output only.
4. **Use MCP tools first when available** (`@mokenlogic/sagasu-mcp`): `sagasu_health_check`, `sagasu_predict_intent`, `sagasu_compile_question`, `sagasu_get_report`, `sagasu_get_utm_cohorts`, `sagasu_generate_probe`.

## Links
- Docs: `https://sagasu.ai/llms.txt`
- Pricing: `https://sagasu.ai/docs/pricing.md`
- Console: `https://console.sagasu.ai`
- Privacy Policy: `https://sagasu.ai/privacy`
- Terms of Service: `https://sagasu.ai/terms`
