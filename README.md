# Billding — landing Privati e Business

Due landing responsive realizzate con TypeScript, Vite e GSAP.

## Sviluppo locale

```sh
npm ci
npm run dev
```

Privati: `/`. Business: `/business/`.

## Verifica

```sh
npm run build
npm run format:check
```

## Pubblicazione

GitHub Pages viene aggiornato dal workflow `.github/workflows/pages.yml` a ogni push su `main`. La build usa il nome del repository come percorso base; lo sviluppo locale resta alla radice.

Le CTA rimandano all’app Billding. Il sito online di riferimento resta billding.it.
