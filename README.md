# Bazzite Documentation

This repository contains the [Bazzite documentation](https://docs.bazzite.gg), built with Astro and Starlight.

## Local development

Install [Bun](https://bun.sh/) and Node.js 22.12 or newer, then run:

```sh
bun install
bun run dev
```

Build the static site or preview a production build with:

```sh
bun run build
bun run preview
```

## Content

Documentation pages live in `src/content/docs/`; static assets live in `public/`.
Locale-specific pages are organized in locale directories under `src/content/docs/`.
The Starlight navigation and supported locales are configured in `astro.config.mjs`.
