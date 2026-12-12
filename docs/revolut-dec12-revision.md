# Revisione del 12 dicembre — motion e palette

Riferimenti osservati: https://www.revolut.com/it-IT/business/ e https://www.raffaele.design/. La sezione Revolut con titolo/copy/CTA centrati e prodotto sotto cambia prodotto mantenendo la composizione durante lo scroll. Billding ricostruisce questa logica con componenti propri e copy esistenti, senza importare immagini o codice dei riferimenti.

## Risultato

- Business: onde CSS animate, sei superfici curve; nessuna foto o sostituzione visiva del telefono nella hero. Titolo e CTA centrati.
- Intro Business su desktop/mobile: logo originale senza payoff, nastro SVG che trasporta Luce, Gas, Internet, Assicurazioni, quindi reveal. Privati senza intro. Una volta per scheda; replay `?intro=1`; Skip/Escape; overflow e stato inert ripristinati; timeout 6,5 secondi, ridotto 300 ms.
- Metriche originali sempre presenti prima del moto, conteggio da 3,6 secondi all’ingresso. Mobile verticale, desktop separato dal telefono. Dati allineati all’ultimo elenco del cliente.
- Italia: mappa Canvas da confini Natural Earth, città luminose, luci pulsanti, prospettiva e archi. Il grande numero da attraversare è rimosso. Canvas limitato a DPR 2, fermo fuori schermo, su tab nascosta e con movimento ridotto.
- Desktop: scena dei tre passaggi, solo un capitolo attivo nel percorso animato. Progressione dallo scroll effettivo, nav click/frecce/Home/End. Nessuna cattura della rotellina. Mobile conserva il percorso verticale approvato.
- Tre piani a colori distinti, prezzi invariati. Garanzia compatta con condizioni originali espandibili anche desktop.
- Viola Privati #632C9B su accenti, metriche, CTA e stati. Seconda riga monitoraggio Business argento. CTA satellite con ombra e protezione centrale.
- Pulsanti: niente freccia in ingresso, label ferma, hover via cambio colore; aree attive e dimensioni approvate conservate.

## Verifica

CUA sul Vite locale: Business 1440 × 960 e Privati 1440 × 900; mobile 390 × 844; entrambe le route senza overflow orizzontale a 320 × 740. Visti marchio e nastro durante intro desktop, marchio e rilascio mobile, Privati aperto senza overlay; numeri finali visibili, CTA satellitare, mappa completa (Nord/Sicilia/Sardegna), transizione tra capitoli con un solo pannello accessibile, prezzi e garanzia.

Verificati nav dei passaggi e frecce da tastiera, cambio colore hover Privati (#632C9B → #47206F) con label ferma e nessuna freccia, conservazione dei testi delle condizioni. Il controllo finale comprende TypeScript, build Vite/prerender e formattazione dei file cambiati.

I fotogrammi osservati non certificano la fluidità a 60 fps su ogni dispositivo. Reduced motion e pausa dei loop controllati nel sorgente, senza modificare le preferenze OS dell’utente. I ritratti generati della revisione precedente e le loro diciture illustrative sono conservati. Nessun nuovo claim o prezzo inventato.

Il detector Impeccable è stato tentato una volta e non ha eseguito la scansione: il motore 0.1.35 non è installato nella cache accessibile. Non viene riportato un falso esito positivo. La verifica in questa revisione usa TypeScript, build/prerender, formattazione e browser reale.
