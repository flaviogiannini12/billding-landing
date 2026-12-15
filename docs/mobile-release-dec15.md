# Prima release mobile — 15 dicembre 2026

Richiesta: mantenere il desktop approvato e modificare solo il percorso mobile.

- Hero di almeno un viewport, con spazio finale per evitare l’anteprima della sezione successiva. Dimensioni del telefono conservate.
- Switch Privati/Business chiaro identico nelle due home, nella stessa posizione sotto l’header.
- Menu laterale chiaro con icone, sfocatura progressiva del contenuto, chiusura animata con tap esterno, Escape e swipe a sinistra. Focus modale nativo e ripristino dello scroll.
- Nuova sequenza: home → Luce, Gas, Internet, Wi-Fi, Assicurazioni, TV → tre contatori → CTA → testate e sezioni esistenti.
- Le parole si aggiungono con la prima discesa, restano visibili e al termine il capitolo torna a un’altezza normale. Nessuna ripetizione nella risalita. Movimento ridotto e viewport bassi mostrano il contenuto statico.
- Sezione Italia nascosta solo nel mobile. Versione desktop conservata, compreso il trattamento delle mappe e dei pulsanti.

Verifiche locali: build TypeScript/Vite e prerender di entrambe le route; UI a 390×844, 375×812, 320×740 e 430×932; orientamento 844×390; regressione desktop a 1366×900. Nessun overflow orizzontale osservato. Verificati cambio audience, focus nel menu, Escape, tap esterno, swipe, navigazione alle sezioni e ritorno allo scroll salvato. Reveal osservato alle soglie di una, due, quattro, cinque e sei voci, con riduzione finale a 680px e risalita statica. Nessun errore console osservato nelle due route. Questi controlli usano viewport emulati; non certificano la resa su ogni dispositivo fisico.
