# Sagasu starters

Working examples for [Sagasu](https://sagasu.ai/?utm_source=github&utm_medium=readme&utm_campaign=sagasu_starters&utm_content=top_link): ask your own questions about what a website visitor will do next, and get a probability for each one while the visit is still in progress.

| Folder | What it is |
| --- | --- |
| [`nextjs/`](nextjs) | Next.js App Router site with the probe, a server-side proxy route, and a small exit-offer example |
| [`shopify-worker/`](shopify-worker) | Cloudflare Worker proxy plus a theme snippet for Shopify stores |
| [`skills/sagasu/`](skills/sagasu) | Agent Skill (`SKILL.md`) for Claude Code, Cursor and other assistants that load skills |

Try it first: the [demo store](https://sagasu.ai/demo?utm_source=github&utm_medium=readme&utm_campaign=sagasu_starters&utm_content=demo_link) shows live probabilities as you browse, with no sign-up.

## How the pieces fit

```
Browser probe (sagasu.ai/sdk/probe.js)  →  your proxy (holds the API key)  →  api.sagasu.ai
```

The probe never sees your API key. It posts page paths, dwell time, scroll depth and clicks to a proxy you host, and the proxy adds the key. No cookies are set. Do not send names, emails, phone numbers or order details.

## Before you start

1. Create a free workspace at [console.sagasu.ai](https://console.sagasu.ai/?utm_source=github&utm_medium=readme&utm_campaign=sagasu_starters&utm_content=console_link). Each workspace gets 15M free input tokens per UTC calendar month; see [pricing](https://sagasu.ai/docs/pricing.md).
2. Register your site domain and issue an API key limited to that domain.
3. Pick a folder above and follow its README.

Prefer to let an AI coding assistant do it? After you create a key, the console gives you a ready-made setup prompt to paste into Claude Code, Cursor or Codex.

## What to expect from the numbers

- A probability is an estimate, not a decision. The examples only show where your own rule would go.
- Check `verifiable_against_events` on each answer. If it is `false`, Sagasu cannot check that question against recorded events, so treat the number as advisory.
- Skip any action when `bot_filtered` is `true`.
- Accuracy depends on the site, the question and traffic volume. The public [8-day study](https://sagasu.ai/?utm_source=github&utm_medium=readme&utm_campaign=sagasu_starters&utm_content=study_link#evolution) describes one store.

## Related

- MCP server: [`@mokenlogic/sagasu-mcp`](https://github.com/mokenlogic/sagasu-mcp)
- Docs index for agents: <https://sagasu.ai/llms.txt>

## License

MIT for the code in this repository. Use of the hosted Sagasu API is subject to the [Sagasu Terms of Service](https://sagasu.ai/terms).
