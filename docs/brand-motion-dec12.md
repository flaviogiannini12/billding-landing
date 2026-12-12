# Ingresso, identità e zoom — 12 dicembre 2026

Richiesta: sequenza di ingresso con logo Billding, onda e Luce/Gas/Internet/Assicurazioni; differenziazione più forte delle due route; viola premium nei Privati; Business senza telefono, con fondale non piatto; desktop con zoom sul dato 3 milioni di euro e passaggio a una sezione successiva. Le dimensioni approvate rimangono il riferimento.

Riferimenti osservati nel browser: [Raffaele Design](https://www.raffaele.design/) (logo d’ingresso, onda, tipografia trascinata, lettura progressiva e passaggio di capitolo); [Revolut Business](https://www.revolut.com/en-IT/business/) (architettura scura e luce materica, composizione centrale); [WINDTRE Business](https://www.windtrebusiness.it/) (percorso Business distinto da quello personale). Iliad Business non risultava accessibile dal tool di consultazione, quindi non viene dichiarato come riferimento studiato visivamente.

L’ingresso è costruito in SVG e GSAP, con marchio originale e testi Billding. Durata circa 4,1 secondi, una volta per scheda/sessione; `?intro=1` permette di rivederlo. “Vai al sito” ed Escape saltano l’ingresso; timeout di sicurezza e mancato caricamento del motore rilasciano comunque la landing. Il sito rimane disponibile senza JavaScript. Con movimento ridotto l’ingresso diventa una breve presenza statica del marchio.

La hero Business usa il copy validato da `pages.ts`, un fondale fotografico originale e un pannello largo con l’esempio già presente nel sito (1.080 → 600 euro, risparmio stimato 480 euro). Nessun telefono nella hero Business. Il telefono Privati, le dimensioni della lettura mobile e gli hover approvati restano conservati. Accento Privati #632C9B, senza testo con gradiente.

Il capitolo d’impatto desktop usa il dato 3 milioni di euro fornito dal cliente: la cifra si ingrandisce e diventa una maschera che rivela la vera sezione delle testate, conservandone collegamenti e contenuti. Scroll naturale, CSS sticky e GSAP ScrollTrigger; nessun controllo della rotellina. Sotto 1024 px rimangono i numeri verticali mobile. Preferenza di movimento ridotto: cifra statica e testate nel normale flusso. Il valore della statistica desktop è allineato da 30 a 3 milioni, coerentemente con la richiesta più recente.

Tre ritratti generati, ottimizzati in JPEG, sono usati come immagini illustrative nelle recensioni e nel blocco di contatto. Le attribuzioni delle recensioni non sono cambiate. Asset e prompt in `generated-assets-dec12.md`.

## Controlli

TypeScript, build Vite/prerender e formattazione. Verifiche Chromium a 390 px e 1440 × 960: hero senza telefono Business, fondale caricato, ingresso completato e salto con Escape, accento Privati e lettura16px; zoom fino alle testate, ripristino delle testate sotto `main` al formato mobile e ordine delle sezioni conservato, ritratti nel contatto. Nessun overflow orizzontale osservato. Controllo sorgente indipendente di interruzione, focus e DOM restoration; non è una certificazione del frame rate o dell’identità temporale con il riferimento. Preferenza di movimento ridotto presente nel codice; verifica su hardware fisico e campionamento temporale automatico non eseguiti.

## Revisione finale delle interazioni

La revisione indipendente del codice ha individuato tre casi: focus durante lo spostamento delle testate, clic sui link coperti dalla maschera, scroll da tastiera durante l’ingresso. La seconda lettura ha confermato risolti focus e blocco dello scroll; ha chiesto di collegare la disponibilità dei link al progresso reale dell’animazione, anziché allo scroll grezzo. Quest’ultima correzione è stata applicata: il gate segue `timeline.progress()`, quindi rispetta anche il ritardo dello scrub e lo scroll inverso. Non viene attribuito al reviewer un giudizio di approvazione visiva o temporale.

Controlli aggiuntivi nel browser: durante l’ingresso PageDown non cambia scrollY; Escape ripristina overflow e inert. Nel capitolo attivo i link hanno pointer-events none; da tastiera il focus rivela la destinazione. Un link TGCOM24 focalizzato rimane lo stesso dopo il passaggio 1440 → 800 px e il ritorno delle testate a `main`. Business a 320 px conserva corpo16px e nessun overflow (305 px di area utile con scrollbar). Console senza errori durante il controllo.

Detector eseguito una volta: due avvisi preesistenti (Inter e vecchio testo con gradiente), nessuna nuova modifica imposta su font o hover approvati. Nessuna dichiarazione di identità fotogramma per fotogramma con il sito di riferimento.
