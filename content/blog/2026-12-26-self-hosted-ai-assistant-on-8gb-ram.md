---
title: "Running a Self-Hosted AI Assistant in Docker on 8 GB RAM (docklaw)"
date: 2026-12-26
summary: "How I turned a 2015 Intel MacBook Pro into a reliable self-hosted OpenClaw AI assistant with Rancher Desktop, OpenRouter, Telegram, and a patched entrypoint."
tags: [Open Source, Docker, Self-Hosted AI, DevOps]
---

Most self-hosted AI guides assume either a cloud VM with generous memory or a recent Apple Silicon machine with 32 GB+ RAM. I wanted to see if an older **MacBook Pro 2015 (Intel, 8 GB RAM, macOS 12)** sitting on a desk could reliably run **OpenClaw** (an open-source self-hosted AI assistant) complete with a web UI, Telegram bot, persistent workspace, and scheduled tasks, with zero GPU.

That experiment became [docklaw](https://github.com/prachurjyadutta/docklaw).

## Why the Default Setup Failed on Constrained Hardware

Out of the box, spinning up the default container stack on an 8 GB macOS host hit three predictable failure modes:

1. **Silent OOM kills during startup:** Running Docker inside a VM on an 8 GB host leaves tight headroom; unguarded startup routines spiked memory and crashed without actionable logs.
2. **nginx startup failures:** Missing runtime directories or race conditions against the gateway process caused nginx to exit immediately, leaving `localhost:8080` unreachable even when the container looked healthy.
3. **CLI and gateway state-directory mismatches:** Configuration written by the CLI landed in a different state path than the gateway daemon expected, forcing fragile manual JSON edits after every restart.

## Fixing It at the Entrypoint

Rather than maintaining a fragile checklist of manual post-start commands, I consolidated the fixes into a single patched `entrypoint.sh` paired with `docker-compose.yml` and `.env`-only configuration:

```bash
# Single source of truth: configure providers & bot token in .env
cp .env.example .env
docker compose up -d
```

With the container lifecycle stabilized inside Rancher Desktop and inference routed through **OpenRouter** (supporting five AI providers with zero local GPU demand), the full stack comes up cleanly from scratch in about 30 minutes:

- **Web chat UI** at `localhost:8080`
- **Telegram bot** connected to the same persistent assistant workspace
- **Scheduled tasks, web search, and reusable skills** surviving container restarts

## What’s Next

The full setup guide, patched entrypoint, and `docker-compose.yml` live in [github.com/prachurjyadutta/docklaw](https://github.com/prachurjyadutta/docklaw). I’ll be using this blog weekly to document more experiments across self-hosted agents, AI governance (evaluation and observability), and backend architecture patterns.
