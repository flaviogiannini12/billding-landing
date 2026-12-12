# Revisione mobile — 12 dicembre 2026

## Analisi e riferimenti

L’interfaccia precedente aveva una scala troppo piccola (13 px nei testi principali), tre piani con prezzo e descrizioni compressi e illustrazioni che mostravano etichette più che risultati. Menu e recensioni non avevano abbastanza gerarchia. La nuova composizione conserva il linguaggio desktop e gli elementi approvati dal cliente.

- Onboarding reale: `https://app.billding.it/ext-onboard?category=private`. A viewport 390 px, il logo visibile misura 104,825 × 28 px. Landing allineata a 105 × 28 px.
- Revolut: `https://www.revolut.com/en-IT/`, letto e visto a 390 px. Testo di lettura 18/24 px e titolo 48/48 px: riferimento per gerarchia e semplicità, senza replicare la dimensione del titolo.
- Wise: `https://wise.com/gb/send-money/`, visto anche su mobile. Riferimento per capitoli con un visual funzionale e una sola azione comprensibile per volta.
- Apple: `https://www.apple.com/it/iphone/` e `https://developer.apple.com/design/human-interface-guidelines/typography`. Riferimento per separazione, leggibilità e gerarchia. I valori nativi in pt non sono stati trattati come equivalenti automatici ai CSS px.
- ChatGPT: `https://help.openai.com/en/articles/20001723-using-the-new-experience-in-the-chatgpt-mobile-app`. Sidebar dalla parte sinistra, accesso con due linee, voci semplici. La landing conserva i propri contenuti e colori.

## Interventi

Corpo di lettura da 16 px, titoli principali centrati, logo uguale all’onboarding, telefono ingrandito del 18% circa rispetto alla precedente scala mobile. CTA Italia dopo il telefono, pulsante da 210 px. Fondale testate Privati bianco. Conservato il conteggio progressivo verticale da 3,6 secondi.

I tre passaggi mostrano bolletta letta, confronto di offerte e avviso del monitoraggio. Numeri e check mantengono lo stato dei precedenti. Il movimento segue lo scroll naturale, senza pin e senza bloccare la lettura. I dati dei visual provengono dagli esempi già presenti nel sito e rimangono illustrativi; non si aggiungono dichiarazioni di risparmio reale.

Recensioni originali con citazione e autore, scorrimento orizzontale nativo, pulsanti e posizione corrente. FAQ con disclosure delle domande secondarie e blocco di assistenza dedicato. Menu laterale nativo con switch in basso, chiusura con Escape, gestione del focus e sblocco dello scroll prima dei link interni.

Business: selettore Basic/Pro/Premium e un piano per volta, con link su tutta la superficie. Pro parte da 29 €/mese, con 348 € addebitati annualmente; Premium mantiene “a partire da 99 €/mese”. Funzionalità e destinazioni dell’onboarding originali. Garanzia con meno testo visibile e condizioni originali espandibili. Sorgenti e layout delle card desktop conservati.

Glifi Instagram e TikTok da Simple Icons (CC0), ricavati da `https://github.com/simple-icons/simple-icons/tree/develop/icons`. Il profilo `https://www.tiktok.com/@billding.it` è stato fornito dal cliente.

## Verifiche

- TypeScript, build Vite e prerender delle due route: passati.
- Prettier su tutti i sorgenti: passato.
- Browser Chromium: entrambe le route a 390 × 844; sidebar Business anche a 320 × 740; vista orizzontale 844 × 390; ripristino desktop a 1536 × 960. Nessun overflow orizzontale rilevato.
- Logo 105 × 28 px, testi principali 16 px, prezzo piano 40 px, CTA Italia 210 px verificati dai valori calcolati nel browser.
- Menu: apertura, collegamento interno, Escape, scroll lock e switch Business → Privati da tastiera verificati. Dialog nativo e focus ripristinato alla chiusura.
- Piani: selezione via click, frecce e Home; contenuti Basic/Premium; disclosure condizioni verificati. Recensioni: avanzamento da 1/6 a 2/6; FAQ: apertura e richiusura delle domande aggiuntive; link contatto e social verificati.
- Desktop dopo il cambio di viewport: tre card originali, descrizioni originali, ordine originale, blocco di supporto originale e nessuna interfaccia piani mobile rimasta nel DOM.
- Console della route Business durante la verifica: nessun errore rilevato.
- Controllo pubblico: l’animazione desktop poteva ripristinare il vecchio titolo se si passava al formato mobile durante l’ingresso. La copia mobile viene riallineata al completamento dell’animazione, senza modificare il movimento desktop.
- Detector Impeccable eseguito una volta: due warning preesistenti su Inter e un vecchio testo con gradiente in `styles.css`, fuori dal perimetro di questa revisione. Il detector segnala che non risolve il vecchio URL del CSS motion; il suo controllo colori non è completo. Non si alterano per questo elementi desktop approvati.

Limiti: verifiche in viewport Chromium, senza un iPhone o Android fisico. Il comportamento `prefers-reduced-motion` è presente nel codice dei passaggi, contatori, recensioni e sidebar; la preferenza di sistema non è stata emulata in questa verifica. Non è stato misurato il frame rate su hardware mobile e non si dichiara una validazione temporale automatizzata delle animazioni.
