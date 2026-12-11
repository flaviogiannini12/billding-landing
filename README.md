# Billding — landing Privati e Business

Due landing responsive realizzate con TypeScript, Vite e GSAP.

- [Privati](https://flaviogiannini12.github.io/billding-landing/)
- [Business](https://flaviogiannini12.github.io/billding-landing/business/)

## Sviluppo locale

Al primo clone, ripristinare la cartella `public` dai due archivi delle risorse. Su macOS/Linux:

```sh
unzip -nq bootstrap-01.zip 'public/*'
unzip -nq bootstrap-02.zip 'public/*'
npm ci
npm run dev
```

Su Windows, estrarre da entrambi gli archivi solo la cartella `public` nella radice del progetto, quindi eseguire i comandi npm. I file sorgenti consultabili in `src` e `scripts` sono quelli usati dalla build; le copie negli archivi non vengono estratte dal workflow.

Privati: `/`. Business: `/business/`.

## Verifica

```sh
npm run build
npm run format:check
```

## Pubblicazione

Il workflow `.github/workflows/pages.yml` ripristina le risorse grafiche, costruisce entrambe le pagine e aggiorna GitHub Pages a ogni push su `main`. Il workflow ha accesso in sola lettura ai sorgenti. La build usa il nome del repository come percorso base; lo sviluppo locale resta alla radice.

Le CTA rimandano all’app Billding. La pubblicazione su GitHub Pages è separata dal sito billding.it.
