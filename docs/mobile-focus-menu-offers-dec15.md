# Rifinitura mobile: nomi, Italia, offerte e menu — 15 dicembre 2026

- I nomi usano quasi tutta la larghezza utile: ogni coppia adatta il corpo alla propria lunghezza, senza ritagliare Assicurazioni. A 390 px i tre corpi misurati sono circa 82, 58 e 47 px. Il blocco passa da una scena sticky di 148svh a un contenuto nel normale flusso della pagina, di circa 353 px a 390×844, con 28 px di padding sopra e sotto. L’ingresso resta sequenziale, reversibile e smorzato di 110 ms.
- Italia Business: foto alzata dal 32% al 26%, con maschera che lascia più visibile il Nord e dissolve prima l’Africa. Il titolo diventa «30.000 imprese utilizzano Billding in Italia», più grande. Nella cornice iniziale è invisibile; compare durante l’apertura, resta nella fase piena e si dissolve nella richiusura. In risalita torna a scomparire. Le varianti statiche restano leggibili.
- Illustrazione offerte ripristinata con tre righe: 502, 438 e 371 euro di risparmio annuo illustrativo. Le altre due card e i loro testi non cambiano rispetto alla release precedente.
- Menu Privati con vetro chiaro, accenti viola, testo scuro e logo adatto alla superficie; Business conserva la palette scura e salvia. Sfocatura, dimensioni, focus e gesti sono conservati.

Verifiche locali: TypeScript, build Vite con base GitHub Pages e prerender delle due route; Prettier sui file modificati. UI a 320×740, 375×812, 390×844, 430×932 e 844×390: nessun overflow o ritaglio dei nomi osservato. Controllate le tre offerte, le due palette del menu, il logo su superficie chiara, il titolo Italia prima/durante lo zoom e dopo la risalita. Nessun errore console osservato durante i controlli locali.

Confronto a 1366×900 con il desktop pubblico precedente: nessuna differenza di geometria o stili principali in entrambe le versioni (header, logo, hero, titoli, pulsanti, metriche, telefono dove presente, servizi, Italia, prezzi e FAQ). I controlli impiegano viewport emulati.
