# Billding: direzione approvata

## Prima visita, scala tipografica e switch — ultima indicazione del 13 dicembre

I servizi restano in due righe, ma occupano ora quasi tutta la larghezza utile: prima riga fino a164px, seconda fino a130px, contenitore massimo1480px. L'emersione a soglie dello scroll è solo alla prima lettura completata. `billding-service-reading-complete-v1` in localStorage è condiviso dalle due landing e persiste tra visite. Al completamento il trigger viene distrutto e l'area da220svh diventa una sezione ordinaria da78svh, massimo800px. La posizione sullo schermo delle parole viene conservata durante la rimozione dello spazio consumato; se la scena è stata saltata, si conserva la posizione della sezione successiva. Niente replay risalendo né nuovo percorso interattivo dopo refresh o switch. Movimento ridotto e assenza di JS lasciano contenuto statico leggibile.

Eliminati i banner incrociati dal rendering di entrambe le landing e rimossa la funzione che li generava. Nessuna linea sopra o sotto le testate. L'hover di Come funziona nell'hero Privati usa#632c9b, identico a500 euro. Business conserva il materiale del pulsante, con riflesso più evidente e incremento di luminosità moderato; il fondale hero usa un gradiente ampio antracite/melanzana senza fotografie, griglie o linee.

I piani desktop/tablet hanno contenitore1080px, padding24px, intervalli ridotti e superfici Basic trasparente a contorno, Pro viola, Premium argento blu. Prezzi, condizioni, voci e CTA sono conservati. Il banner app resta una fascia orizzontale: sostituite le icone disegnate con i badge ufficiali italiani locali, non alterati. Provenienza in `public/assets/store-badges/SOURCES.md`.

Solo dopo l'attivazione volontaria dello switch, a partire da768px, il logo appare centrato sul fondo della destinazione e si riduce fino alle coordinate reali del marchio nell'header. Privati bianco, Business con lo stesso gradiente dell'hero. La transizione non parte da link esterni, ricaricamenti o normali accessi; Privati conserva il suo ingresso desktop preesistente. Nessuna nuova intro su telefono. Escape, cambio preferenza movimento, resize e timeout rilasciano visibilità, scroll e inert. Gutter stabile durante il viaggio del logo.

QA locale1440×960: servizi2112→749px, posizione delle parole mantenuta entro1px, refresh statico con tutte le voci visibili; tre piani349×518px; nessun banner, bordo testate0px; badge caricati; hover Come funziona e500 euro entrambi rgb(99,44,155). Switch osservato in entrambi i temi e su820×1180; accesso Business diretto senza overlay; su390×844 anche lo switch non crea intro e nessun overflow. Nessun errore console osservato. Controlli finali: TypeScript, formattazione e build/prerender.

## Composizione tipografica compatta — direzione corrente del 13 dicembre

Il cliente ha rifiutato il marchio tridimensionale e ha chiarito che non vuole una moodboard fotografica o illustrata. Il capitolo desktop è solo tipografico: Luce, Gas, Internet, Wi-Fi, Assicurazioni e TV sono sei voci distinte. Nessun accorpamento Luce/Gas o Internet/TV, nessun logo, fotografia, icona, riquadro o nuovo claim nel capitolo. Il foglio fotografico generato durante l'esplorazione è stato scartato: non è salvato negli asset del progetto e non deve essere pubblicato.

La composizione aperta precedente è stata rifiutata perché sembrava un insieme di parole sparse. La versione corrente è un blocco centrale su due righe ravvicinate: Luce · Gas · Internet / Wi-Fi · Assicurazioni · TV. Le due righe hanno misura ottica quasi identica, margine sinistro comune e separatori puntiformi che si rivelano insieme alla voce successiva. Niente posizionamenti liberi o colonne larghe. Il titolo centrato è26px; prima riga fino a88px, seconda fino a68px, peso550. Sono sei voci semanticamente indipendenti in un'unica lista accessibile, con wrapper di riga presentazionali.

I colori restano quelli della landing: inchiostro scuro con Internet e Assicurazioni in viola su Privati; avorio e viola chiaro su Business. Una maschera orizzontale rivela ogni voce accompagnata da12px di assestamento verticale. La lettura procede a soglie dello scroll, una voce alla volta, poi si ferma; nessuna anticipazione sbiadita. Le voci restano nella composizione durante lo scroll inverso. Il reset osserva il contenuto effettivo: tornando all'hero la scena si prepara a ripartire. La sezione occupa220svh per la lettura, con il blocco compatto al centro del frame. Con movimento ridotto o senza JS le parole restano statiche e leggibili.

L'ordine desktop resta hero → Risparmia su → foto Italia → testate. Mobile e assistenza senza nomi conservano la versione precedente. Verifiche browser: Privati1440×960, righe larghe691/690px e coordinate verticali comuni per tutte le parole di ogni riga; Business1024×768, righe505/510px interamente leggibili. Sei elementi lista, nessuna immagine nel capitolo, nessun testo tagliato. Scroll inverso conserva le sei maschere aperte, ritorno all'hero le chiude per il replay. Mobile390×844 mantiene il capitolo escluso e nessun overflow. Nessun errore console osservato. Build TypeScript/Vite/prerender e formattazione come verifica finale.

## Archivio: scena marchio scartata, assistenza conservata — 13 dicembre

Desktop: ordine richiesto ora hero → Risparmia su → foto Italia → testate. Mobile conserva hero → foto Italia → numeri → testate; il capitolo servizi resta escluso dal percorso compatto.

Rimossa la fascia curva chiara rifiutata. Il capitolo servizi usa il marchio originale Billding come oggetto con profondità, bordi e luce viola, accanto alle tre righe tipografiche. L’asset nativo `public/assets/billding-sculpture.svg` (circa3KB) deriva dal tracciato originale, con estrusione vettoriale e materiali, senza una nuova interpretazione del logo né immagini raster. Il movimento accompagna l’emersione delle parole e si ferma dopo il completamento. Sono conservati i massimi di avanzamento durante lo scroll inverso e il reset solo quando l’intera sezione esce dal viewport. Nessun nuovo claim o valore numerico.

La sezione esperto diventa un blocco di assistenza: messaggio a sinistra, piccoli volti sovrapposti vicino alla CTA a destra. Nessuna griglia di persone, nome, ruolo o dicitura che presenti un organico completo. Le foto sono decorative e non nominative; copy e collegamento di contatto restano quelli originali. Modifiche comuni anche Business. Il resto della landing e gli hover approvati restano invariati.

Verificati nel browser Privati1440×960 e Business1024×768: asset caricato, tutte le parole leggibili, margini laterali, ordine corretto prima dell’Italia, blocco di assistenza senza nomi. Mobile390×844 mantiene ordine, metriche e assenza di overflow. TypeScript, formattazione e build/prerender sono i controlli finali. Le osservazioni non certificano un frame rate su ogni dispositivo.

## Revisione del 13 dicembre — indicazione corrente

Intro: mantenere intatto lo zoom Privati approvato su desktop; nessuna intro sotto1024px e nessuna intro Business su qualsiasi formato, anche usando il parametro replay.

Pulsanti: mantenere il riflesso radiale che segue il puntatore. Rimossa la freccia in entrata e il conseguente spostamento della label. Privati usa fondo viola scurissimo #2B1243, testo bianco e luce viola #8147C6 localizzata sotto al cursore, senza cambiare tutto il pulsante in una tinta chiara. Business conserva il suo materiale.

Servizi desktop: tre righe grandi e asimmetriche, con un segno curvo viola discreto dietro alla tipografia, ispirate alla composizione dello screenshot del cliente. Le righe entrano in ordine e si aggiungono; nessuna sparisce mentre si risale nella sezione. La sequenza si azzera solo quando tutta la sezione è fuori dal viewport e riparte a una nuova visita. Ingresso a soglie dello scroll con completamento del singolo movimento, nessun rewind mentre si sta leggendo. Mobile resta invariato.

Testate desktop: impaginazione editoriale, titolo a sinistra e sei marchi piccoli in un’unica riga tra due regole sottili; link e copy originali. Consulenti desktop: quattro foto reali circolari affiancate e sulla stessa linea, nomi sotto, copy e CTA a sinistra. Modifiche comuni anche Business.

Verifiche locali Chromium1440×960/390×844: desktop Privati mostra il logo, mobile Privati e Business su entrambi i formati non mostrano overlay; CTA viola con gradiente radiale nel punto hover e nessuna freccia; scroll inverso interno conserva opacity1 delle righe, uscita completa porta tutte a0 e rientro riparte; testate in riga e foto allineate. Nessun errore console o overflow mobile osservato. Nessuna certificazione di frame rate; reduced motion letto nel sorgente, contenuti statici mantenuti. Build TypeScript/Vite/prerender e formattazione come controllo finale.

## Rifinitura desktop — una voce alla volta

L’ultimo feedback elimina tutte le anticipazioni sbiadite: nessuna copia fantasma nel markup. Su desktop animato un solo spazio tipografico mostra Luce e gas, poi Internet e TV, poi Assicurazioni. Ogni voce entra dal basso con inclinazione prospettica lieve, rimane leggibile ed esce prima dell’ingresso successivo. Lo scroll controlla la sequenza con scrub da 0,65 s, senza autoplay o cattura della rotellina. Il titolo si ritira insieme all’ultima voce, mentre la sezione delle testate entra nel frame per raccordare i due momenti senza stacco di fondale.

Le sei testate tornano piccole e su un’unica riga desktop: massimo140 ×34px, sei colonne, contenuti e link originali. Ingresso compatto dal basso, focus tastiera rende tutti i link visibili. Su mobile non si applicano animazioni né modifiche alle testate. Ridotto/schermi bassi mantengono le tre voci statiche nel flusso.

Verifiche locali a1440×960: prima voce visibile con le altre a opacity0, seconda con prima/terza a0, terza con prima/seconda a0, sei loghi in linea, continuità con le chip sotto. A390×844 nuovi stili desktop rimossi, tre metriche mobile conservate e nessun overflow orizzontale. Non è una certificazione di frame rate o identità temporale con il riferimento.

## Servizi e testate con scroll — ultima indicazione desktop

La sezione numerica duplicata tra CTA Italia e testate è sostituita da «Risparmia su», con tre gruppi: Luce e gas, Internet e TV, Assicurazioni. I numeri restano nella hero; mobile conserva i contatori e tutta la disposizione corrente. Le chip utenze restano sotto le testate.

Riferimento osservato nel browser: raffaele.design, sia la tipografia grande dei servizi della hero sia il paragrafo «Chi sono» che passa progressivamente dal colore attenuato al testo pieno con lo scroll. Implementazione Billding: tre righe grandi, rivelate in ordine e mantenute visibili, in una scena sticky su scroll nativo. Seguono immediatamente titolo e sei testate originali, con comparsa progressiva dei loghi; nessun numero aggiunto tra le due sezioni.

Solo desktop >=1024px; animazione sticky con altezza >=640px e senza preferenza movimento ridotto. Schermi desktop bassi e reduced motion mostrano i servizi nel flusso normale. Mobile sotto1024 non aggiunge la nuova scena. Link testate originali, ordine e attribuzioni conservati; focus tastiera rende tutti i loghi immediatamente visibili. GSAP matchMedia ripristina gli stili al cambio di formato. Nessuna cattura della rotellina, autoplay o scorrimento forzato.

Verificati nel browser ingresso delle tre righe, progressione intermedia/finale, passaggio alle testate, raggiungibilità tastiera dei sei link, Business1440×960 e mobile390×844 senza overflow. Nessuna certificazione di identità temporale o frame rate con il riferimento; percorso reduced motion controllato nel sorgente. Build/prerender e TypeScript verificati.

## Ingresso Privati e voci Pro — ultima indicazione

Privati ora apre con il solo logo originale su bianco: zoom nel marchio con maschera ricavata dai suoi tracciati SVG, quindi landing. Niente nastro o parole nella intro Privati. Business conserva il suo ingresso ma il fondale della hero perde tutte le linee/onde: superficie scura con luce diffusa discreta. Voci del piano Pro in sequenza verticale, una dopo l’altra, mantenendo le precedenti; stesso ordine su desktop e mobile. Riferimento studiato: raffaele.design, non Revolut per queste motion graphic. Le sezioni dei passaggi e degli impatti ripristinate nella correzione precedente restano invariate.

Intro circa 2,3 s, una volta per scheda, ripetibile con `?intro=1`, Skip/Escape, timeout e movimento ridotto statico. Pro: durata 560 ms per riga, intervallo 230 ms, una volta all’ingresso della lista; focus o movimento ridotto rendono tutte le righe immediatamente leggibili. Verifiche locali Chromium desktop/mobile, rilascio scroll/inert e assenza errori; build TypeScript/Vite/prerender. Nessuna dichiarazione di identità fotogramma per fotogramma con il riferimento.

## Correzione successiva al feedback negativo del 12 dicembre

L’ultima richiesta respinge mappa a puntini, unico valore economico e nuova scena desktop dei passaggi, oltre al nuovo hover. Ripristinati i tre capitoli aperti e alternati della release precedente, con percorso numerato continuo; rimosso l’uso della nuova scena sticky. Ripristinato il button originale con riflesso, spostamento label e freccia in entrata, su entrambe le route. La sezione prima delle testate mostra tutti i dati, in verticale: 250.000 bollette, 30.000 aziende, 3M € risparmiati dagli italiani. Nessuna mappa artificiale, nessun numero da attraversare. Mobile conserva i tre contatori verticali e la spiegazione già presente. Intro Business, onde CSS, foto satellitare CTA e piani non vengono sostituiti da questa correzione.

## Ingresso e differenze delle route — 12 dicembre, revisione Revolut

L’ultimo feedback sostituisce foto architettonica, pannello bianco Business e zoom nel numero. Business ha una hero centrata senza oggetti di prodotto, su onde CSS scure; Privati conserva il telefono approvato e aumenta gli accenti nel viola #632C9B. L’intro è solo Business, su entrambi i formati: marchio, nastro curvo con Luce/Gas/Internet/Assicurazioni, scoperta della landing. Privati apre direttamente. Nessun effetto di colatura; nessun audio automatico. Intro una volta per scheda, ripetibile con `?intro=1`, salto/Escape e uscita di sicurezza.

Numeri ripristinati e leggibili anche prima dei conteggi. Dati del cliente: 250.000 bollette, 30.000 aziende, 3M € risparmiati dagli italiani. La nuova mappa Italia con confini geografici reali, luci e prospettiva lieve sostituisce il portale nel 3. La foto satellitare approvata resta nella CTA con ombre e schermatura locale per il testo.

Desktop: tre passaggi nella stessa scena, titolo/copy/CTA sopra un pannello largo che passa da bolletta a confronto a monitoraggio. Scroll nativo e tre controlli con numeri, label e tastiera. Movimento ridotto: tre capitoli aperti. Mobile conserva la sequenza verticale e le dimensioni approvate.

Piani: Basic blu inchiostro, Pro viola Billding, Premium champagne; informazioni economiche conservate, allineate e leggibili. Garanzia desktop come il mobile approvato: scudo, messaggio breve, condizioni complete espandibili. Hover CTA con cambio netto di colore e nessuna freccia in entrata. Il sottotitolo monitoraggio Business diventa argento, senza il precedente lavanda. Validazione in `docs/revolut-dec12-revision.md`.

## Ingresso e differenze delle route — 12 dicembre, revisione precedente

Questa richiesta autorizza una nuova hero Business e due momenti di motion anche desktop. Mantiene le dimensioni approvate e gli hover delle CTA. Il telefono approvato rimane nei Privati; Business usa un pannello di prodotto largo e un fondale architettonico fotografico originale, con luce e materiali scuri. Copy della hero ripreso da `pages.ts`. Privati: bianco e accenti viola #632C9B nelle parole rilevanti.

Ingresso Billding con marchio originale, onda SVG e parole Luce/Gas/Internet/Assicurazioni, quindi landing. Una volta per scheda, salto e movimento ridotto. Desktop: zoom attraverso il 3 del dato “3 milioni di euro risparmiati dagli italiani”, che rivela le testate. Mobile conserva i contatori verticali e la disposizione approvata. Il dato desktop è allineato a 3M, secondo l’ultima richiesta del cliente.

Recensioni e contatto con ritratti fittizi generati e indicazione visibile che sono illustrativi. Le recensioni e i loro autori restano originali. Dettagli in `docs/brand-motion-dec12.md`; asset e prompt in `docs/generated-assets-dec12.md`.


## Mobile — revisione del 12 dicembre 2026

Questa richiesta sostituisce le precedenti indicazioni sulla scala piccola, sul menu dall’alto e sui tre piani compressi affiancati. Il desktop validato resta invariato; nel footer sono richiesti i glifi originali Instagram e TikTok, con il profilo TikTok fornito dal cliente.

- Logo mobile 105 × 28 px, misurato sull’onboarding reale. Header da 56 px e menu con due linee asimmetriche a sinistra, marchio al centro.
- Corpo principale da 16 px con interlinea 1,55–1,6; hero da 32 px, sezioni da 28 px, passaggi da 22 px. Informazioni secondarie 13–15 px. Aree di tocco da almeno 44 px.
- Telefono approvato preservato, ingrandito da scala 0,66 a 0,78. Nessuna nuova dashboard o sostituzione del mockup.
- CTA con la foto Italia immediatamente dopo il telefono. Foto approvata conservata; pulsante centrato da 210 px, senza allargamento a tutta la riga. Seguono i tre numeri verticali legati allo scroll e le testate. Il fondale delle testate Privati è bianco.
- Sidebar laterale ispirata alla logica dell’app ChatGPT: voci semplici con icone, nessun titolo “Esplora Billding”, switch nella parte bassa. Apertura 300 ms, chiusura 200 ms; dialog nativo con focus, Escape e scroll lock. Collegamenti interni sbloccano lo scroll prima della navigazione.
- Tre passaggi aperti in verticale, con numero/check che conserva l’avanzamento. La bolletta mostra dati letti; il confronto mostra due offerte della lista; il monitoraggio mostra l’avviso. Testo a sinistra nei capitoli, titoli principali centrati. Ingresso una volta sola; nessun pin o attesa forzata. Movimento ridotto con contenuti statici e leggibili.
- Recensioni originali attribuite in un rail nativo, citazioni da 21 px, autore da 15 px, swipe e comandi precedente/successiva. Nessun autoplay o rating inventato. Sezione da 64 px per lato verticale.
- FAQ da 16 px, prime tre prioritarie e pulsante dedicato “Altre domande”. Assistenza distinta, con “Hai ancora dubbi?” e pulsante “Contatta Billding”.
- Business: tre nomi piano in un selettore, un piano completo leggibile alla volta. Pro selezionato inizialmente. Card interamente cliccabile; prezzi, addebito annuale, condizioni e funzionalità conservati. Tastiera con frecce, Home/End. Rimborso presentato con messaggio breve; condizioni complete in disclosure nativa.
- Gli hover desktop approvati, palette, font locale e telefono interno rimangono il riferimento. Verifiche e limiti in `docs/mobile-dec12.md`.

## Storico e vincoli desktop

Le note sotto descrivono revisioni precedenti. In caso di conflitto mobile prevale la revisione del 12 dicembre sopra.

Ultima rifinitura: sfondo uniforme #f7f8fb dentro al telefono, intestazione compresa e senza divisore, su entrambe le route. Nastri continui anche con hover o focus; mantenere l’alternativa con movimento ridotto. Rassicurazioni desktop «Bastano 2 minuti» e «Decidi tu se cambiare»; mobile conserva «Gratis». Card desktop rifinite localmente: icone aperte in ardesia, badge Pro interno, allineamenti e tipografia armonizzati. Contenuti, prezzi e CTA invariati; mobile conserva i tre link affiancati senza pulsanti.

Rifinitura successiva dell’11 dicembre: mantenere la scala compatta e aumentare il respiro. Numeri attivati dallo scroll, con ingresso verticale dalla maschera e conteggio graduale da 3,6 secondi; niente partenza automatica nel primo viewport. Passaggi con 48 px di separazione, sezione da 40 px per lato verticale e visual a 16 px dal testo. Titolo, descrizione e visual entrano in ordine una sola volta; il passaggio precedente resta visibile e si completa quando inizia il successivo. Piani e recensioni con 32 px di padding verticale, FAQ 36 px. Desktop invariato.

Ultima richiesta, 11 dicembre: nella mobile i tre numeri devono comparire in verticale durante lo scroll, come nel riferimento Bending Spoons, prima delle testate. Non affiancarli. Dati forniti dal cliente: 250.000 bollette analizzate, 30.000 aziende che usano Billding, 3M € risparmiati dagli italiani. Tre piani Business affiancati, pochi contenuti, card interamente cliccabili senza pulsanti interni; Pro chiaro come nel desktop e fatturazione annuale conservata. Menu più chiaro che entra dall’alto, con icone. Ridurre ancora la scala: hero 24 px, sezioni 18 px, passaggi 16/13 px, CTA 44 px. I tre passaggi restano aperti in verticale, con connettori e completamento legati allo scroll; un visual compatto per azione, senza spazio di attesa. Recensioni come piccoli estratti reali scorrevoli. Nessuna dicitura illustrativa visiva, «Gratis» solo testo verde senza chip. Applicare le parti comuni ai Privati. Desktop, prezzi, condizioni e hover approvati restano invariati.

Conferma del 9 dicembre: il cliente approva la nuova base mobile («ci siamo decisamente meglio») e chiede solo di limare i dettagli. Preservare composizione, copy, mockup, materiali, palette e scala correnti; procedere con correzioni locali, senza un nuovo redesign. Le rifiniture sono documentate in `docs/mobile-desktop-alignment.md`.

Ultimo feedback mobile: sia la card 1.080 → 600 euro sia l'elenco aperto delle offerte sono stati rifiutati. Mantenere le dimensioni compatte; rivedere composizione, copy e illustrazioni prendendo il desktop come autorità. Testi e titoli principali centrati. L'implementazione corrente riusa il mockup iPhone approvato come immagine di prodotto, elimina le demo aggiunte nella hero e usa per i tre passaggi documento, attivazione e notifica con materiali del desktop. Non riscrivere il desktop. Dettagli in `docs/mobile-desktop-alignment.md`.

Scala mobile aggiornata il 9 dicembre su riferimento Instagram: corpo 14 px, hero 26 px, titoli di sezione 20 px, titoli dei passaggi 18 px, importi 23–28 px. Gutter da 16 px, header da 48 px, CTA da 44 px. Lo switch è visivamente alto 36 px con area attiva da 44 px. Menu con link da 16 px e righe da 48 px. Scena dei tre passaggi più corta, visual da 164–176 px e avanzamento naturale da 280–340 px. Tutto circoscritto al media mobile; desktop e copy restano invariati. Valori e controlli in `docs/mobile-density.md`.

Queste decisioni derivano dal feedback esplicito del cliente e prevalgono sui default delle skill. Il desktop conserva la direzione validata. L'ultimo feedback dell'8 dicembre autorizza una riprogettazione del percorso mobile: disposizione diversa e rimozione di elementi per ridurre complessità e lunghezza.

- Due route distinte: `/` Privati e `/business` Business. Dall'8 dicembre 2026 il perimetro comprende mobile e tablet, su richiesta esplicita del cliente. Le composizioni desktop approvate restano il riferimento da 1024 px; sotto questa misura navigazione, impaginazione e interazioni possono adattarsi al tocco.
- Privati bianco, grafite e ardesia; Business blu/viola profondo senza griglia. Font Inter Variable locale, licenza OFL.
- Header traslucido, marchio Billding senza payoff centrato otticamente, switch centrale attivabile con click, drag e tastiera; dissolvenza tra le route.
- Hover CTA approvato esplicitamente come «bellissimo»: capsula, riflesso che segue il puntatore, testo che si sposta leggermente e freccia in ingresso. Stesso movimento nel Business, con contrasto del riflesso adatto al fondo chiaro. Non ridisegnare né rimuovere.
- Scocca del telefono approvata. Posizione rialzata e contatori separati. Lista iOS con otto offerte illustrative decrescenti da 502 a 100 euro, nomi fornitori sfocati, status bar nativa ricostruita. Non sostituire con screenshot o dashboard generici.
- Foto/mappa notturna autentica NASA, Italia da nord a sud, Lombardia visibile; riempie il frame senza bande nere laterali. Lo scroll espande il frame e introduce il testo. Nessun effetto hover sulla foto.
- Tre passaggi del servizio aperti, testo e visual alternati, traccia continua 01 → 02 → 03. Il pannello a tab è stato rifiutato. Nessun marchio ripetuto nelle demo.
- Chip utenze approvate: Luce piena in ardesia, altre con contorno. Non ripristinare le vecchie card grandi dei servizi.
- Monitoraggio semplice: due barre annuali, risparmio illustrativo e un solo avviso. Non tornare a un grafico mensile con assi e selettori.
- FAQ immediatamente dopo le recensioni. Un solo blocco recensioni. Piani Business e garanzia prima dei fornitori.
- Consulenti: copy a sinistra e quattro ritratti reali con nomi, due colonne sfalsate. Nastri blu inchiostro/argento prima del footer; niente tasto pausa, movimento ridotto rispettato.
- Copy desktop validati dal CEO: preservare contenuti, condizioni e prezzi. L'ultimo feedback autorizza esplicitamente copy dedicati e disposizione libera solo su mobile; dati, condizioni economiche e significato del servizio restano quelli originali. Guida Privati e struttura/copy del footer da conservare nel desktop.

Le rifiniture consentite riguardano leggibilità, focus, accessibilità, stabilità del layout, peso degli asset e micro-interazioni secondarie. Non introdurre nuovi claim, dati, clienti o stati commerciali inventati.

Prima revisione mobile, sotto 768 px oppure sotto 1024 px con altezza inferiore a 600 px: header glass su una sola riga, solo marchio e menu. Switch nella hero e nel menu, senza occupare spazio fisso durante la lettura. Una CTA nel primo schermo e un solo dato di fiducia; telefono e barra dei contatori rimangono nel desktop. L'ultimo feedback richiede una scala più compatta e interazioni legate al prodotto: titoli da 30–35 px, corpo da 15 px, CTA da 48 px. Sotto la CTA, un esempio illustrativo di analisi si riproduce con un tocco oppure segue il trascinamento orizzontale, lasciando libero lo scroll verticale. I tre passaggi del servizio avanzano con lo scroll naturale, con un solo testo visibile e progressione reversibile 01 → 02 → 03. Nessun blocco della rotellina o avanzamento automatico. Movimento ridotto, schermi troppo bassi o mancato caricamento di GSAP conservano i tre testi aperti in sequenza. Piani Business con prezzi e condizioni sempre visibili e caratteristiche espandibili. Una testimonianza, tre FAQ prioritarie e accesso alle altre domande, foto Italia con CTA di chiusura. Collegamenti secondari del footer espandibili. I blocchi separati di fornitori, chip, monitoraggio, app, guide/articoli, consulenti e nastri sono omessi dal percorso mobile; restano nel desktop e i riferimenti utili restano raggiungibili dal footer. Nessuna funzione deve dipendere dal solo hover.

Direzione mobile corrente dopo la carta bianca sui copy: headline brevi («Le tue bollette. Il giusto prezzo.» e «La tua impresa. Meno pensieri.»), descrizioni e CTA dedicate. Hero con un elenco aperto delle offerte illustrative, fornitori sfocati e risparmi decrescenti; nessun contenitore esterno o toggle. Tre passaggi con una sola superficie di prodotto che evolve: bolletta, confronto, avviso. Pricing Business come tre righe comparabili in un unico gruppo, Basic aperto inizialmente, un piano aperto e una CTA visibile alla volta. Nome, prezzo, beneficio e fatturazione restano sempre nel riepilogo. Recensione come estratto letterale con autore originale, tre FAQ prioritarie sintetiche, footer e chiusura Italia. I testi originali sono ripristinati esattamente sul desktop; `pages.ts`, condizioni, garanzia e hover approvati restano autorità per la versione completa. Verifiche e limiti in `docs/mobile-conversion.md`.
