# Crea il tuo gioco

Questo manuale spiega come trasformare un gioco **roll & write** da una pagina (dadi o carte, matita, un foglio) in
un gioco per **One Page Tabletop**. Ogni regola ha un esempio da copiare, e ogni pagina si legge anche da sola.

Il modo più semplice di creare un gioco è farlo fare a un'IA: ti basta la pagina **Un'IA che crea il gioco da sola**. Il
resto del manuale è la parte tecnica, per chi vuole scrivere le regole da sé, farsi aiutare da un'IA in una chat (pagina
**Scrivere le regole con un'IA**) o capire come è fatto un gioco.

## Cosa ti serve


- **Il foglio del gioco**, già pronto: un'immagine (PNG, JPG o WebP) o un PDF. Può essere disegnato al computer,
  scansionato o fotografato. Di un PDF il programma usa la prima pagina: se il foglio è in un'altra, salva quella pagina
  come immagine.
- **Le regole del gioco**: le scrivi in un file di testo, il `game.json`, seguendo questo manuale.
- **Se vuoi**: il regolamento da leggere durante la partita, una pagina di aiuto per i giocatori, la musica, un'icona e
  la partita guidata **Impara a giocare**.

Le regole si scrivono combinando quelle che l'app conosce: dadi, carte, caselle, numeri da scrivere, forme, percorsi,
pedine e molte altre. Se il tuo gioco ha una regola che nel manuale non c'è, usa quella che le somiglia di più.

## Creare il gioco da sé


Chi crea il gioco da sé usa il **programma per creare**, One Page Tabletop Creator, che è separato dall'app con cui si gioca.
Lo apri dal sito, nella pagina **Crealo tu, passo per passo**: **Apri nel browser**, senza installare niente, o
**Scarica per Windows**.

Nella prima schermata ci sono **Crealo tu**, con il pulsante **Nuovo gioco**, e l'elenco **I tuoi giochi**. Quando apri un gioco, in alto
compaiono cinque schede: **Caselle**, **Regole**, **Controlla**, **Prova** e **Condividi**. Ogni passo qui sotto, dal 2
al 6, si fa nella scheda con lo stesso nome.

1. **Nuovo gioco** (nella prima schermata): scegli l'immagine o il PDF del foglio e dai un nome al gioco.
2. **Caselle**: segna le caselle del foglio e dividile in gruppi.
   - **Trova** cerca le caselle e le divide in gruppi. Controlla il risultato.
   - **Scegli** serve a scegliere delle caselle: toccale, o trascina per circondarle. I pulsanti **Elimina**, **Gruppo…** e
     **Ripeti** valgono per le caselle scelte.
   - **Elimina** toglie le caselle scelte, per esempio quelle trovate per sbaglio.
   - **Bacchetta** aggiunge una casella che manca: tocca dentro la casella, e il programma ne trova il bordo.
   - **Rettangolo** serve se la casella non ha un bordo: trascina sul foglio per disegnarla.
   - **Gruppo…** dà un nome alle caselle scelte, per esempio una riga, una colonna o un tracciato. Nelle regole il nome si
     scrive in minuscolo, con i trattini bassi al posto degli spazi: il gruppo **Colonna rossa** diventa **colonna_rossa**.
     Scegli nomi senza accenti.
   - **Ripeti** copia in fila le caselle che hai scelto: tocca dove va la prima copia, poi dove va l'ultima.
3. **Regole**: scrivi le regole, cioè la sezione `rules` del `game.json`. Puoi farlo in due modi.
   - **Con un'IA**: segui i passi della pagina **Scrivere le regole con un'IA**.
   - **Da solo**: nella scheda **Regole** tocca **Apri il game.json**, che si apre con il tuo editor di testo, e segui
     questo manuale. Salva il file e torna al programma: le regole nuove ci sono già. Se usi il programma nel browser, scrivi le regole in un editor di testo e poi incollale
     con **Incolla le regole…**.
4. **Controlla**: leggi gli errori da correggere e le regole riscritte in frasi. Se le frasi dicono una cosa diversa dal
   regolamento, correggi le regole.
5. **Prova**: gioca una partita vera, da solo o a turno. **Fai giocare il computer** controlla che la partita arrivi alla
   fine.
6. **Condividi**: controlla nome e versione, aggiungi se vuoi regolamento, aiuto, musica e icona, poi tocca **Crea il
   file .optgame**. Manda il file a chi vuoi, o pubblicalo su un server Discord, su itch.io o sul tuo sito. Chi lo riceve
   lo aggiunge all'app con **Importa**; dopo, il file scaricato si può cancellare.

Prima di mandare il file, guarda che la scheda **Controlla** non segnali errori: l'app non importa un gioco con errori
nelle regole.

## Le parole del manuale

- **casella** (`zone` nel file): un punto del foglio che si tocca per segnarlo. Ha un `id` unico (es.
  `grid_c1_r1`).
- **gruppo** (`group`): l'insieme di caselle con lo stesso nome (es. una colonna `grid_c1`). Le regole parlano quasi
  sempre dei gruppi.
- **segno**: quello che compare su una casella segnata (croce, cerchio, pieno, tratto, oppure un numero o un simbolo
  scritto).
- **round**: si lanciano i dadi (o si girano le carte), ognuno fa le sue mosse e conferma con **Confermo**.
- **chi lancia**: il giocatore che lancia i dadi (o gira le carte) del round. Cambia a ogni round, a giro.
- **mossa**: segnare una casella a mano. Un round dà un certo numero di mosse.
- **effetto**: qualcosa che succede da solo quando capita un evento (es. una colonna completa segna una stella).
- **potere**: un segno da spendere più avanti per una mossa speciale.
- **di base**: ciò che vale se una voce non la scrivi. Per esempio **di base 2** vuol dire: senza quella voce, vale 2.

## Cosa leggere


Dipende da chi scrive le regole:

- **Fa tutto un'IA che apre i file e avvia i programmi**: ti basta la pagina **Un'IA che crea il gioco da sola**.
- **Le scrive un'IA in una chat**: leggi questa pagina e **Scrivere le regole con un'IA**. Il resto del manuale lo riceve l'IA; a te
  serve solo se vuoi capire che cosa ha scritto.
- **Le scrivi tu**: leggi questa pagina e le cinque dopo: **Il file del gioco e il foglio**, **Il round**, **Quando si
  segna una casella**, **Effetti, azioni e poteri** e **I punti**. Bastano per un gioco con dadi o carte e caselle da
  segnare.

Altre parti servono solo a certi giochi: la pagina **Pedine** a quelli con le pedine su un tabellone, il corso della
partita (`flow`, nella pagina **Il round**) a quelli con turni a più fasi. La pagina **Impara a giocare** spiega come
preparare la partita guidata: non è obbligatoria, ma aiuta molto chi gioca per la prima volta.

## Leggere il JSON

Il `game.json` è scritto in JSON, un modo semplice di scrivere dati. Bastano quattro cose:

- `{ }` racchiude delle **voci**: ognuna è un nome tra virgolette, i due punti e il valore, es.
  `"dice": 2`. Le voci sono separate da virgole.
- `[ ]` racchiude un **elenco** di valori, separati da virgole, es. `["grid_c1", "grid_c2"]`.
- I testi vanno tra virgolette doppie (`"penalty"`); i numeri e `true`/`false` (sì/no) senza.
- Dopo l'ultima voce o l'ultimo valore non c'è la virgola.

```json
{
  "round": {"dice": 2, "moves": 1, "end_when_complete": ["penalty"]},
  "players": {"min": 1, "max": 4}
}
```

Qui ci sono due voci, `round` e `players`, che hanno come valore altre voci; dentro `round`, `end_when_complete` ha
come valore un elenco. Se il file ha un errore di scrittura, **Controlla** dice dove.

## Il primo esempio

Gli esempi del manuale usano un foglio di prova inventato: una griglia di sei colonne (gruppi da `grid_c1` a
`grid_c6`, tre caselle ognuna), un tracciato dei round (`round`) e una fila di penalità (`penalty`). Queste regole
bastano per giocarci: ogni round si
lanciano due dadi, con un dado si segna la prima casella libera della colonna con quel numero, chi non segna niente
prende una penalità, la partita finisce dopo 16 round o con cinque penalità.

Questa è la sezione `rules` del `game.json`: la pagina **Il file del gioco e il foglio** mostra il file intero.

```json
{
  "round": {"dice": 2, "sides": 6, "moves": 1, "max_rounds": 16, "end_when_complete": ["penalty"]},
  "playable": {
    "groups": {
      "round": [{"type": "never"}],
      "penalty": [{"type": "never"}],
      "grid_c1": [{"type": "in_order"}, {"type": "dice", "value": 1}],
      "grid_c2": [{"type": "in_order"}, {"type": "dice", "value": 2}],
      "grid_c3": [{"type": "in_order"}, {"type": "dice", "value": 3}],
      "grid_c4": [{"type": "in_order"}, {"type": "dice", "value": 4}],
      "grid_c5": [{"type": "in_order"}, {"type": "dice", "value": 5}],
      "grid_c6": [{"type": "in_order"}, {"type": "dice", "value": 6}]
    }
  },
  "effects": [
    {"when": "round_ended", "do": [{"action": "mark_next", "group": "round"}]},
    {"when": "passed", "do": [{"action": "mark_next", "group": "penalty"}]}
  ],
  "scoring": [
    {"label": "B", "type": "per_complete_group", "groups": ["grid_c1", "grid_c2", "grid_c3", "grid_c4", "grid_c5", "grid_c6"], "points": 3},
    {"label": "E", "type": "per_marked", "group": "penalty", "points": -3}
  ]
}
```

Si legge così:

- `round`: due dadi a sei facce, una mossa per round, al massimo 16 round; la partita finisce anche quando qualcuno
  completa il gruppo `penalty`.
- `playable`: quando una casella si può segnare. Il tracciato e le penalità non si segnano mai a mano (`never`): li
  segnano gli effetti. Nelle colonne si segna la prima casella libera (`in_order`) e serve un dado con il numero
  della colonna (`dice`).
- `effects`: a fine round si segna la prossima casella del tracciato; chi conferma senza mosse (`passed`) segna la
  prossima penalità.
- `scoring`: 3 punti per ogni colonna completa, −3 per ogni penalità. `label` è il nome della voce nei punti.

Le pagine dopo spiegano ogni parte: **Il file del gioco e il foglio**, **Il round**, **Quando si segna una
casella**, **Effetti, azioni e poteri**, **I punti**, **Pedine** e **Impara a giocare**.


# Il file del gioco e il foglio

Un gioco è una cartella con dentro l'immagine del foglio e il `game.json`. Condiviso, diventa un file `.optgame`
(la stessa cartella in un archivio): contiene solo immagini, testi, musica e dati, mai programmi.

Non devi scrivere tutto a mano: il programma per creare prepara la cartella e il `game.json` per te. Le caselle che
segni nella scheda **Caselle** vanno nella voce `sheet`; il nome e i file che scegli nella scheda **Condividi** vanno
nelle altre voci. A te (o a un'IA) resta da scrivere solo la voce `rules`, cioè le regole. Leggi questa pagina se vuoi
capire com'è fatto il file o cambiarlo a mano.

## La cartella

```text
game.json
sheet.png
sheet_2.png
icon.png
rulebook/page_001.png
aid/page_001.png
music/01_theme.ogg
```

- `game.json`: tutto il gioco, scritto in JSON.
- `sheet.png`: l'immagine del foglio (al massimo 4096 pixel per lato). Con più fogli, gli altri sono `sheet_2.png`,
  `sheet_3.png`… (al massimo 10 fogli).
- `icon.png` (facoltativa): l'icona del gioco nella libreria, quadrata.
- `rulebook/` (facoltativa): le pagine del regolamento da sfogliare in partita.
- `aid/` (facoltativa): le pagine dell'aiuto per i giocatori, sempre a portata accanto al foglio.
- `music/` (facoltativa): i brani della partita (`ogg`, `mp3` o `wav`). Senza, in partita continua la musica del menu dell'app.

## Il game.json

```json
{
  "format_version": 1,
  "id": "test_sheet",
  "name": "Foglio di prova",
  "version": "0.1.0",
  "sheet": {"image": "sheet.png", "groups": {}, "zones": []},
  "rules": {},
  "rulebook": {"pages": ["rulebook/page_001.png"]},
  "aid": {"pages": ["aid/page_001.png"]},
  "music": {"tracks": ["music/01_theme.ogg"]},
  "tutorial": {"steps": []}
}
```

- `format_version`: la versione del formato, oggi sempre `1`.
- `id`: l'identità del gioco. La sceglie il programma quando crei il gioco e **non si cambia più**, nemmeno rinominando il gioco: i migliori
  punteggi e la partita salvata sono legati a lui, e un `.optgame` con lo stesso `id` sostituisce il gioco che c'è
  già. Solo lettere minuscole, numeri e trattini bassi, con un pezzo a caso perché sia unico (es. `my_game_4821`).
- `name`: il nome del gioco nella libreria.
- `version`: la versione del gioco (es. `"1.0.0"`), da aumentare quando lo cambi. Online chi ospita manda il gioco a
  chi non ce l'ha o ce l'ha con regole diverse.
- `sheet`: il foglio e le sue caselle (sotto). Con più fogli, gli altri in `more_sheets`.
- `rules`: le regole (pagine **Il round**, **Quando si segna una casella**, **Effetti, azioni e poteri**, **I punti**,
  **Pedine**).
- `rulebook`, `aid`, `music`: le pagine e i brani, con il percorso dentro la cartella.
- `tutorial`: la partita guidata (pagina **Impara a giocare**).
- `about`: una voce delle versioni di prima, che l'app ignora: se c'è, si può togliere.
- `themes` (facoltativa): di che cosa parla il gioco, al massimo tre parole di questo elenco, es.
  `["sea", "adventure"]`. Serve al filtro **Tema** della libreria. Le parole: `abstract` (astratto),
  `adventure` (avventura), `animals` (animali), `art` (arte), `bluffing` (bluff), `holidays` (feste),
  `cinema` (cinema), `city` (città), `cooking` (cucina), `espionage` (spionaggio), `fan_game` (fan game),
  `fantasy` (fantasy), `halloween` (halloween), `history` (storia), `horror` (horror), `medicine` (medicina),
  `mythology` (mitologia), `nature` (natura), `party` (party), `politics` (politica), `puzzle` (rompicapo),
  `sci_fi` (fantascienza), `sea` (mare), `sport` (sport), `survival` (sopravvivenza), `trade` (commercio),
  `trains` (treni), `war` (guerra), `western` (western).
- `updates` (facoltativa): l'indirizzo dell'elenco dei tuoi giochi pubblicati, per le versioni nuove (sotto,
  **Versioni nuove del gioco**).

Il tipo del gioco (**Dadi**, **Carte**, **Tessere**…), con cui chi gioca filtra la libreria, non si scrive: l'app lo
ricava dalle regole.

Le voci `name`, `version`, `rulebook`, `aid`, `music`, `tutorial`, `themes` e `updates` non cambiano il modo di giocare:
cambiandole, chi ha già il gioco può ancora giocare online con chi ha la versione nuova.

## Versioni nuove del gioco

Se pubblichi il gioco su un sito tuo, l'app può dire a chi ce l'ha che è uscita una versione nuova. È facoltativo:
senza la voce `updates` l'app non controlla niente.

Nel `game.json` scrivi l'indirizzo di un elenco dei tuoi giochi, che comincia con `https://`:

```json
{"updates": "https://example.com/my_games/list.json"}
```

L'elenco è un file JSON sul tuo sito, con una voce per gioco: l'`id` del gioco, la `version` pubblicata e il `file`
`.optgame` da scaricare (l'indirizzo intero, o il percorso a partire dalla cartella dell'elenco). Le altre voci si
ignorano, e un elenco può avere anche un gioco solo.

```json
[
  {"id": "my_game_4821", "version": "1.2.0", "file": "files/my_game_4821.optgame"},
  {"id": "other_game_1937", "version": "0.3.1", "file": "https://example.com/other_game_1937.optgame"}
]
```

Quando chi gioca apre la pagina del gioco, l'app legge l'elenco. Se lì la versione è più nuova della sua (i numeri si
confrontano uno per uno: `1.0.10` viene dopo `1.0.9`), compare **C'è una versione nuova del gioco** con **Aggiorna**, che
scarica il file, lo controlla come un'importazione e lo mette al posto di quello vecchio. I migliori punteggi restano; la
partita salvata resta, a meno che cambino le regole: in quel caso l'app chiede prima. Per pubblicare una versione nuova
alza `version` nel `game.json`, crea il `.optgame` e mettilo sul sito insieme all'elenco aggiornato. Nella versione
dell'app che gira nel browser il tuo sito deve permettere la lettura da altri siti (l'intestazione
`Access-Control-Allow-Origin: *` per l'elenco e i file).

## Le caselle

Le posizioni sono **proporzioni dell'immagine**, da 0 a 1: `[0, 0]` è l'angolo in alto a sinistra, `[1, 1]` quello in
basso a destra. Così le caselle restano al loro posto con qualsiasi grandezza dell'immagine.

```json
{
  "image": "sheet.png",
  "groups": {
    "grid_c1": {"mark": "cross", "label": "Colonna 1"},
    "star": {"mark": "circle"}
  },
  "zones": [
    {"id": "grid_c1_r1", "group": "grid_c1", "tags": [], "shape": "rect", "rect": [0.0455, 0.1176, 0.0455, 0.0588]},
    {"id": "star_c1", "group": "star", "tags": ["star"], "shape": "ellipse", "rect": [0.05, 0.31, 0.04, 0.04]},
    {"id": "fence_1", "group": "fence", "tags": [], "shape": "polygon", "points": [[0.1, 0.5], [0.12, 0.48], [0.14, 0.5], [0.12, 0.52]], "mark": "line"}
  ]
}
```

Ogni casella:

- `id`: unico nel foglio. Le regole lo usano per le caselle singole.
- `group`: il suo gruppo. Le caselle con lo stesso `group` formano il gruppo.
- `shape`: la forma dell'area che si tocca: `rect` (rettangolo), `ellipse` (cerchio o ovale dentro il rettangolo) o
  `polygon` (poligono).
- `rect`: `[x, y, larghezza, altezza]`, per `rect` ed `ellipse`. Per `polygon` invece `points`: almeno tre punti
  `[x, y]`.
- `mark` (facoltativo): il segno di questa casella, se diverso da quello del gruppo.
- `mark_rect` (facoltativo): `[x, y, larghezza, altezza]` dove disegnare il segno, se è diverso dall'area che si
  tocca (es. si tocca un disegno grande, ma la croce va nel quadratino accanto); con `fill` si riempie il tondo del
  riquadro invece di tutta la casella.
- `tags` (facoltativo): etichette libere per contare caselle di gruppi diversi (evento `count_reached` con `tag`).
- `label` (facoltativo): il nome per chi gioca di questa casella sola, se non basta quello del gruppo (es. il nome di
  un personaggio sulla sua scheda): lo dicono la cronologia e i testi con `{zone:…}` (pagina **Il round**).
- `data` (facoltativo): proprietà fisse della casella, nomi con un numero intero, es. `{"cost": 3, "points": 2}`: quanto
  costa, quanto vale, di che tipo è (un numero per tipo). Non cambiano mai; le leggono i valori (pagina **Quando si
  segna una casella**, sezione **Valori e contatori**). Anche i posti e le carte delle carte sul tavolo possono averle.

I segni (`mark`): `cross` (croce, quello di base), `circle` (cerchio), `fill` (casella riempita), `check` (una
spunta), `line` (un tratto, per le recinzioni tra due punti).

Nei `groups` ogni gruppo può avere:

- `mark`: il segno delle sue caselle;
- `label`: il nome per i giocatori, usato nelle frasi (quella che dice che cosa fare, **Cosa è successo**) al posto dell'`id`, che chi gioca
  non conosce: dàllo a ogni gruppo (**Controlla** avvisa se manca). La cronologia dice anche quale casella: in una fila
  (**Fila, casella 3**) o, se il gruppo è una griglia grande, la riga e la colonna (**Mappa, riga 2, colonna 5**);
- `printed`: `true` se le sue caselle sono già piene sul foglio stampato (una forma disegnata, caselle già annerite):
  contano come segnate dall'inizio, ma non ci si disegna sopra (il loro segno, `printed`, non si vede);
- `hidden`: `true` se gli altri giocatori non devono vedere quali caselle sono segnate (pagina **Il round**, **Segreti**).

**L'ordine delle caselle di un gruppo** conta (la prima libera, la prossima, da sinistra a destra): in una fila dritta
le caselle vanno nell'ordine in cui stanno sul foglio, nel verso dato dalle prime caselle del file (di solito da
sinistra a destra o dall'alto in basso); in un percorso che gira vale l'ordine del file.

**Caselle vicine**: per le regole sulle caselle accanto (forme, percorsi, aree) l'app le ricava dal disegno: due
caselle sono vicine se si toccano di lato o una sopra l'altra, non in diagonale.

```json
{"id": "shop_3", "group": "shop", "shape": "rect", "rect": [0.6, 0.1, 0.05, 0.05], "data": {"cost": 4, "points": 2}}
```

Nell'esempio la casella `shop_3` costa 4 e vale 2: un valore `{"data": "cost", "zone": "shop_3"}` fa 4.

## Collegamenti

Per le pedine e per i giochi con una mappa le caselle si collegano a coppie, in `links` dentro `sheet`:

```json
{"links": [["field_1", "field_2"], ["field_2", "field_3"]]}
```

I **muri** della mappa, che fermano lo sguardo (azione `measure`, pagina **Effetti, azioni e poteri**, **Misure sulla
mappa**), stanno in `walls` dentro `sheet`: ogni muro è un tratto dritto tra due punti, con le stesse misure delle caselle
(da 0 a 1). Un muro non toglie i collegamenti: tra due caselle divise da un muro che non si attraversa il collegamento non si mette.

```json
{"walls": [[[0.4, 0.1], [0.4, 0.5]], [[0.4, 0.5], [0.7, 0.5]]]}
```

Le **frecce** stampate sul foglio, che le pedine seguono da sole (`move_tokens`, pagina **Pedine**), stanno in
`arrows` dentro `sheet`: per ogni casella, un valore (di solito la faccia di un dado) e la casella dove porta.

```json
{"arrows": {"field_1": {"1": "field_2", "4": "field_5"}}}
```

## Più fogli

Un gioco può avere più fogli (es. lato A e lato B): chi gioca ne sceglie uno all'inizio per tutto il tavolo. Il primo
è `sheet`, gli altri stanno in `more_sheets`, ognuno con `name` e la sua immagine. Le regole sono le stesse per tutti
i fogli e parlano dei gruppi: ogni foglio deve avere i gruppi che le regole nominano. I migliori punteggi si tengono
per foglio.

```json
{
  "sheet": {"name": "A", "image": "sheet.png", "groups": {}, "zones": []},
  "more_sheets": [{"name": "B", "image": "sheet_2.png", "groups": {}, "zones": []}]
}
```

## Quanti giocano

In `rules`, `players` dice quanti possono giocare (di base da 1 a 10):

```json
{"players": {"min": 2, "max": 4}}
```

## Opzioni della partita

In `rules`, `options` elenca le scelte che valgono per tutta la partita, come la difficoltà o una variante: chi gioca le
sceglie nella preparazione, accanto al foglio (online le sceglie chi ospita), e **Rigioca** le ricorda. Ogni opzione ha:

- `id`: il nome con cui le regole la leggono, con il valore `{"option": "<id>"}` (pagina **Quando si segna una casella**,
  sezione **Valori e contatori**), ovunque serve un numero.
- `label`: il nome per chi gioca (di base l'`id`).
- `choices`: da 2 a 12 scelte, ognuna con `label` (il nome sul pulsante) e `value` (il numero che le regole leggono; di
  base il suo posto nell'elenco, da 1). Al massimo 8 opzioni.
- `default` (facoltativo): il `value` della scelta di partenza (di base la prima).
- `records` (facoltativo): con `true` i migliori punteggi sono divisi per questa opzione, così le partite facili non si
  mischiano con quelle difficili.

```json
{"options": [{"id": "level", "label": "Difficoltà", "choices": [{"label": "Facile", "value": 3}, {"label": "Normale", "value": 5}], "default": 5, "records": true}]}
```

Nell'esempio chi gioca sceglie **Facile** o **Normale**; le regole leggono 3 o 5 con `{"option": "level"}` (per esempio
in un `set` della preparazione del `flow`, o in un `case`), e i migliori punteggi hanno una classifica per ognuna. Le
opzioni valgono anche fuori dal `flow`. Il giocatore automatico di **Prova** le sceglie a caso; **Impara a giocare** usa
le sue (`options` del tutorial, pagina **Impara a giocare**).

## Risorse in vista

In `rules`, `resources` elenca ciò che chi gioca ha e deve poter controllare quando vuole: monete, vite, chiavi, carte rimaste
nel mazzo. Il pannello della partita le mostra tutte toccando **Info**. Quelle che servono a ogni mossa restano anche sempre in vista, in alto nel pannello. Ogni risorsa ha:

- `label`: il nome, con la stessa parola che si legge sul foglio o sulle carte.
- `value`: quanto se ne ha, un valore (pagina **Quando si segna una casella**, sezione **Valori e contatori**), per esempio
  `{"counter": "coins"}` o `{"stack": "deck", "read": "count"}`. Toccandola nel pannello, il foglio mostra dov'è: funziona se il
  contatore ha `show`, o se è un posto di carte.
- `max` (facoltativo): quante se ne possono avere, un numero o un valore. Si legge **3/10**.
- `always` (facoltativo): con `true` sta sempre in vista nel pannello. Al massimo 3 in tutto il gioco, con nomi corti e le più importanti per
  prime: se sono di più si vedono solo le prime 3. Se ne metti meno di 3, il posto libero lo prendono i punti.

```json
{"counters": {"coins": {"label": "Monete", "max": 10}, "lives": {"label": "Vite", "start": 3}}, "resources": [{"label": "Monete", "value": {"counter": "coins"}, "max": 10, "always": true}, {"label": "Vite", "value": {"counter": "lives"}}]}
```

Regola: se per decidere una mossa serve sapere quanto si ha di qualcosa, quella cosa va tra le risorse. Ognuna ha il suo
posto anche sul foglio, scritto con `show` del contatore: il foglio è il posto dove si guarda per primo. Va con `always` solo ciò che si
spende o rischia di finire quasi a ogni turno; il resto si legge sul foglio e in **Info**. Tutti possono guardare le risorse degli altri: un contatore `hidden` non si può mettere, e nemmeno ciò che le
carte coperte devono tenere segreto. Un fumetto di **Impara a giocare** le indica con `"at": "resources"`.

## Obiettivi in vista

In `rules`, `goals` elenca ciò a cui si può puntare: come si vince, i premi, i traguardi facoltativi. Stanno
in un cassetto accanto al foglio, come l'aiuto per i giocatori: la sua linguetta dice sempre a che punto è quello che si segue; aperto,
mostra l'elenco di tutti e si sceglie quale seguire. Chi gioca può anche ridurlo: allora l'obiettivo seguito
resta in una riga sopra il foglio, da spostare dove si vuole. Si
rivedono a fine partita, così chi perde capisce che cosa gli è mancato. Ogni obiettivo ha:

- `label`: il nome.
- `steps`: da 1 a 6 cose che servono, tutte insieme. Ognuna ha `label` (il nome), `value` (quanto se ne ha adesso, un valore) e
  `at_least` (alla fine ne servono almeno tante) oppure `at_most` (al massimo tante).
- `reach` in un passo (facoltativo): il meglio a cui quel valore può ancora arrivare da qui alla fine. Se non basta, l'obiettivo si
  spegne. Senza `reach` resta acceso fino alla fine.
- `halves` in un passo (facoltativo): con `true` il valore conta delle metà, e 25 si legge 12,5.
- `main` (facoltativo): con `true` sta sempre in cima ed è quello in vista all'inizio. È per l'obiettivo che fa vincere.
- `note` (facoltativo): una frase breve, per esempio il premio.
- `if` (facoltativo): condizioni senza casella. L'obiettivo si vede solo quando valgono, per esempio a un certo livello di difficoltà.
- `earned` (facoltativo): condizioni che dicono che è già stato guadagnato in una partita precedente.

```json
{"counters": {"coins": {"label": "Monete"}, "broken": {"label": "Vasi rotti"}, "days": {"label": "Giorni rimasti", "start": 7}}, "goals": [{"label": "Mercato pieno", "main": true, "note": "Così si vince.", "steps": [{"label": "Monete", "value": {"counter": "coins"}, "at_least": 20, "reach": {"counter": "days", "times": 5, "plus": {"counter": "coins"}}}]}, {"label": "Mani leggere", "steps": [{"label": "Vasi rotti", "value": {"counter": "broken"}, "at_most": 1, "reach": {"counter": "broken"}}]}]}
```

Nell'esempio si guadagnano al massimo 5 monete al giorno, quindi `reach` somma le monete e 5 per ogni giorno rimasto. I vasi rotti non si
riparano, quindi il meglio a cui si può arrivare è il numero di adesso.

Regola: `reach` non deve mai essere troppo pessimista. Se il conto esatto è difficile, usa un numero più generoso del vero: è peggio
dire che un obiettivo è perso quando non lo è. Gli obiettivi non cambiano le regole: premi e fine della partita si scrivono dove si
scrivono di solito. Come per le risorse, un contatore `hidden` non si può mettere. Un fumetto di **Impara a
giocare** indica la linguetta con `"at": "goals"`.


# Il round: dadi, carte e fine della partita

> Questa pagina spiega la voce `round` e il corso della partita (`flow`). Le regole di un gioco stanno nella sezione
> `rules` del `game.json`, il file che il programma per creare prepara per te (pagina **Il file del gioco e il foglio**).
>
> **Le regole le scrive un'IA?** Questa pagina è già nel testo che copi con **Copia per l'IA**, tranne
> la parte sul corso della partita. Se l'IA chiede anche quella, copiala con **Copia una parte del manuale…** (scheda
> **Regole** del programma per creare).
> Tutti i passi sono nella pagina **Scrivere le regole con un'IA**.

La voce `round` delle regole dice come si svolge ogni round: quanti dadi, quante mosse, chi segna, quando finisce la
partita. Ogni voce è facoltativa: quelle che mancano hanno il valore di base. Dove il valore di base non è scritto, la voce
è spenta (`false`, `0` o un elenco vuoto).

Le voci spiegate da qui fino a **Percorsi** si scrivono tutte dentro `round`, anche quando l'esempio mostra solo loro. Il
corso della partita (`flow`), in fondo alla pagina, è invece un altro modo di descrivere il gioco: si scrive in `rules` al
posto di `round`, quando i turni hanno più fasi.

```json
{
  "round": {
    "dice": 2,
    "sides": 6,
    "moves": 1,
    "max_rounds": 16,
    "end_when_complete": ["penalty"]
  }
}
```

## Dadi e mosse

- `dice`: quanti dadi si lanciano (di base 2). `0` = niente dadi né carte: il round comincia subito (es. giochi con le
  pedine).
- `sides`: le facce dei dadi: 4, 6, 8, 10, 12 o 20 (di base 6).
- `moves`: le mosse di ogni giocatore in un round (di base 1).
- `roller_moves`: mosse in più per chi lancia.
- `dice_once`: `true` = ogni dado vale per una mossa sola (usato un dado, per le altre mosse restano gli altri).
- `must_move`: `true` = si conferma solo dopo aver fatto tutte le mosse, se c'è una casella possibile.
- `face_labels`: cosa è stampato su ogni faccia, una scritta per faccia (anche simboli), es.
  `["1", "2", "3", "4", "5", "Stella"]`.
- `face_legend`: `true` = le scritte di `face_labels` sono solo una legenda (sul foglio): i dadi mostrano i numeri.

## Chi segna

- `turns`: `"all"` (di base: tutti segnano con gli stessi dadi) o `"roller"` (segna solo chi lancia: si gioca a turno;
  allora `max_rounds` sono i round di ognuno).
- `rerolls`: quante volte per round chi lancia può rilanciare i dadi che non tiene.
- `leftover`: `true` = prima segna chi lancia, poi gli altri usano solo i dadi che chi lancia non ha usato.
- `lower_to_others`: `true` = usato un dado, chi lancia mette da parte quelli più bassi: non li usa più e non li
  rilancia (con `leftover` restano agli altri).
- `draft`: `true` = i dadi sono una riserva comune: a partire da chi lancia, a turno, ognuno prende i suoi e quelli
  presi non valgono più per gli altri.
- `choose_dice`: `true` = chi lancia sceglie quali dadi lanciare (gli altri restano fermi, senza valore).
- `roller_colored`: `true` = le mosse di base di chi lancia non usano i dadi `roller_only` (sotto), quelle in più
  (`roller_moves`) devono usarne almeno uno.
- `on_double`: cosa cambia con un doppio: `less` = tante mosse in meno; con le azioni (pagina **Effetti, azioni e poteri**) `free` =
  azioni che col doppio ignorano i dadi, `skip` = azioni che col doppio non si fanno.

```json
{"on_double": {"less": 0, "free": ["collect"], "skip": []}}
```

## Dadi diversi tra loro

Con `dice_set` ogni dado ha il suo aspetto e le sue regole; il numero dei dadi è quello dell'elenco.

```json
{
  "dice_set": [
    {"label": "Bianco", "color": "#f2ede3", "faces": [], "wild": [], "roller_only": false},
    {"label": "Rosso", "color": "#c0392b", "faces": ["1", "2", "3", "4", "5", "X"], "wild": [6], "roller_only": true}
  ]
}
```

- `label`: il nome del dado nelle frasi; `color`: il colore (`""` = quello scelto da chi gioca).
- `faces`: le scritte delle facce, una per faccia (`[]` = quelle del round).
- `wild`: i numeri delle facce jolly, che valgono qualsiasi valore (`[6]` = il 6 è un jolly).
- `roller_only`: `true` = lo usa solo chi lancia.
- `pieces`: i pezzi di percorso delle sue facce (sotto, **Percorsi**).

## Preparazione

- `setup`: quanti round di preparazione ci sono all'inizio (prima della partita vera: niente effetti del round né
  punti del round; `max_rounds` non li conta).
- `setup_skips`: in tutta la preparazione si può passare tante volte.
- `setup_dice`: nella preparazione si lanciano solo i primi dadi (`0` = tutti).

## Fine della partita

La partita finisce alla fine del round in cui succede una di queste cose:

- `max_rounds`: si è giocato l'ultimo round (`0` = nessun limite);
- `end_when_complete`: un giocatore ha completato uno di questi gruppi;
- `end_when_count`: un giocatore ha `count` di questi gruppi completi o chiusi;
- il mazzo è finito con `when_empty` `"end"`;
- con `end_on_roll`, dal round `from` appena lanciati i dadi, se la loro somma è almeno il valore di quel round
  (`values`: il primo per il round `from`, poi uno per round; dopo l'ultimo non vale più).

```json
{
  "end_when_count": {"groups": ["row_1", "row_2", "row_3", "row_4"], "count": 2},
  "end_on_roll": {"from": 5, "values": [11, 10, 9]}
}
```

Nell'esempio la partita finisce quando un giocatore ha due delle quattro righe complete, oppure se i dadi fanno almeno
11 nel round 5, almeno 10 nel round 6 o almeno 9 nel round 7.

## Carte al posto dei dadi

Con `deck` si girano carte invece di lanciare dadi: ogni carta girata vale come un dado (con il suo numero e il suo
simbolo). Non ci sono dadi diversi, rilanci né dadi da scegliere.

```json
{
  "deck": {
    "cards": [
      {"value": 1, "symbol": "Foresta", "count": 3},
      {"value": 0, "symbol": "Fattoria/Lago", "count": 2, "shapes": [[[0, 0], [1, 0], [0, 1]]]}
    ],
    "draw": 2,
    "when_empty": "reshuffle",
    "turn": true,
    "mirror": true,
    "colors": {"Foresta": "#4c9a4f", "Fattoria": "#e2b93b", "Lago": "#3f7fc4"}
  }
}
```

- `cards`: le carte: `value` (il numero, `0` = nessuno), `symbol` (la scritta, `""` = nessuna; con **/** le alternative
  tra cui chi gioca sceglie), `count` (quante copie); facoltativi `shapes` (forme da disegnare) e `piece` (un pezzo di
  percorso).
- `draw`: quante carte si girano per round.
- `when_empty`: `"reshuffle"` (si rimescola tutto il mazzo) o `"end"` (la partita finisce quando le carte non
  bastano più).
- `turn` e `mirror`: le forme delle carte si girano e si capovolgono (`mirror` `false` = si girano soltanto).
- `colors`: il colore di ogni simbolo disegnato sul foglio (`""` = a matita, senza colore).

## Forme

Una forma è un elenco di celle `[colonna, riga]` (un polimino: quadretti attaccati di lato). Le forme si disegnano
sulla griglia dei gruppi con la condizione `shape` (pagina **Quando si segna una casella**). Vengono dalle carte
(`shapes`) o dalle facce dei dadi:

```json
{"shapes": {"faces": [[[[0, 0]]], [[[0, 0], [1, 0]]], [], [], [], []], "turn": true, "mirror": false}}
```

`faces` ha una voce per faccia: l'elenco delle forme di quella faccia (`[]` = nessuna).

## Percorsi

Un pezzo di percorso ha linee dal centro della casella verso i lati `n`, `e`, `s`, `w` (nord, est, sud, ovest), ognuna
di un tipo; oppure passaggi da un lato all'altro (`ns`, `ew`, `ne`, `es`, `sw`, `nw`), che non passano per il centro.

```json
{
  "paths": {
    "lines": ["Sentiero", "Canale"],
    "faces": [{"n": "Sentiero", "s": "Sentiero"}, {"e": "Canale", "w": "Canale"}, {"n": "Sentiero", "e": "Sentiero"}, {"ns": "Canale", "ew": "Sentiero"}, {"n": "Sentiero", "e": "Sentiero", "s": "Sentiero"}, {"n": "Canale", "s": "Sentiero"}],
    "turn": true
  }
}
```

- `lines`: i tipi di linea, in ordine (danno l'aspetto delle linee).
- `faces`: il pezzo di ogni faccia dei dadi (`[]` se non ci sono). Anche un dado di `dice_set` (`pieces`) o una carta
  (`piece`) possono avere i loro pezzi.
- `turn`: `true` = i pezzi si capovolgono, oltre a girarsi.

## Il corso della partita (`flow`)


Con `flow` il gioco non usa il round normale: ogni turno fa, una dopo l'altra, le azioni scritte qui. `playable`,
`effects`, `counters` e `scoring` valgono come sempre. Le azioni si fanno da sole, tranne i tiri dei dadi (sotto, **I
dadi**), le scelte (**Scelte**) e i tocchi (**Caselle da toccare**), che aspettano chi gioca; il turno si chiude con
**Confermo** quando le azioni sono finite. Prima di confermare, **↶ Annulla** toglie l'ultima mossa. Scegliere
soltanto (una carta, un dado o una voce toccati, senza che sul tavolo cambi niente) non è una mossa: chi gioca cambia la scelta toccando
un'altra carta, un altro dado o un'altra casella, e toccando di nuovo la stessa la lascia. Il motore lo capisce da solo; un contatore che
ricorda solo che cosa è scelto (per disegnare un bordo) va segnato con `choice` (pagina **Effetti, azioni e poteri**, **Contatori**).
Ciò che fa vedere qualcosa deciso dal caso (un tiro, una tabella, una carta pescata) non si annulla, e nemmeno ciò che
c'era prima. Mescolare un mazzo coperto non fa vedere niente, quindi si annulla. Gli esempi usano dei contatori, numeri che ogni giocatore ha (come le monete, `coins`): sono spiegati nella
pagina **Effetti, azioni e poteri**, sezione **Contatori**.

```json
{
  "flow": {
    "players": "turns",
    "rounds": 8,
    "setup": [{"action": "set", "counter": "coins", "amount": 2}],
    "turn": [
      {"action": "repeat", "times": 2, "do": [{"action": "mark_next", "group": "sequence"}]},
      {"action": "add", "counter": "coins", "amount": {"marked": "sequence", "divide": 2}},
      {"action": "if", "if": [{"type": "counter", "counter": "coins", "min": 5}], "then": [{"action": "run", "part": "shop"}], "else": [{"action": "mark_next", "group": "round"}]}
    ],
    "parts": {"shop": [{"action": "add", "counter": "coins", "amount": -5}, {"action": "mark_next", "group": "star", "log": "Compra una stella"}]},
    "end": [{"if": [{"type": "group_complete", "group": "star"}], "result": "won", "text": "Tutte le stelle", "now": true}]
  }
}
```

- `players`: `"turns"` (di base: a turno; da soli uno solo) o `"together"` (tutti insieme, ognuno sul suo foglio);
  con `"table"` il round è di tutto il tavolo (sotto, **Chiedere agli altri**).
- `rounds`: dopo tanti round la partita finisce (facoltativo: senza, finisce solo con una fine). A turno un round è un
  turno di ognuno: il valore `round` conta i round così, e così il round del pannello e della cronologia.
- `setup`: azioni di ogni giocatore all'inizio della partita, una volta sola.
- `turn`: le azioni di un turno, in ordine.
- `parts` (facoltativo): elenchi di azioni con un nome, da usare in più posti con `run`.
- `end`: le fini. Ognuna ha `if` (le condizioni), `result` (`"won"` vince chi ci arriva, `"lost"` perde chi ci arriva,
  `"over"` la partita finisce e vale la classifica, `"draw"` la partita finisce in pareggio e nessuno vince, per esempio
  un solitario con una vittoria a metà) e `text` (il motivo, a fine partita). Si guardano a fine turno; con
  `now`: `true` dopo ogni azione (il turno si ferma subito). Con `who`: `"all"` la fine vale per tutti (`"won"`
  vincono tutti insieme, `"lost"` perdono tutti); con `score`: `false` chi perde fa 0 punti (con `"won"`, tutti gli
  altri). Chi vince è primo in classifica. Con `winners` vince una squadra (sotto, **Tutti insieme: aspettare, nomi e
  squadre**). Da soli la fine dice i punti senza un vincitore: un esito che il regolamento conta come sconfitta (un
  titolo basso, per esempio) va con `"lost"`, e la fine dice **hai perso** con i punti, se `score` non li toglie.
  Con `ratings` (in `end` o nell'azione `end`) la fine dà una valutazione: un elenco, dalla migliore, di voci con `min`
  (un numero o un valore), `text` (la frase a fine partita) e `result` (come sopra, di base quello della fine); vale la
  prima voce il cui `min` non supera `value` (di base i punti di chi ci arriva), e una voce senza `min` vale sempre.

```json
{"if": [{"type": "rounds", "min": 10}], "result": "over", "ratings": [{"min": 60, "text": "Capolavoro", "result": "won"}, {"min": 30, "text": "Discreto", "result": "won"}, {"text": "Da rifare", "result": "lost"}]}
```

Nell'esempio, una fine dopo il decimo round: con almeno 60 punti la fine dice **Capolavoro** e si vince, con almeno 30
**Discreto**, con meno **Da rifare** e si perde.

Le azioni: quelle degli effetti (pagina **Effetti, azioni e poteri**), tranne `extra_move` e `bonus` che valgono solo nel
round normale, e queste:

- `if`: se valgono le condizioni `if` fa le azioni `then`, altrimenti quelle di `else` (facoltativo).
- `repeat`: fa le azioni `do` per `times` volte (un numero o un valore), oppure finché valgono le condizioni `while`,
  oppure, senza le due, finché un `stop` la ferma. Ogni giro deve cambiare qualcosa: un giro di un `repeat` con `while`
  (o senza limiti) che non aspetta chi gioca e lascia la partita com'era si ripeterebbe uguale per sempre, quindi il
  motore lo ferma alla fine di quel giro e va avanti con le azioni dopo il `repeat`. **Controlla** avvisa quando `do` non
  ha azioni da ripetere, e la partita del computer (comandi `check` e `play`) dice quale `repeat` si è fermato.
- `stop`: esce dal `repeat` (o dal giro di `each`) in cui si trova; fuori da un `repeat` finisce il turno.
- `run`: fa le azioni della parte `part`; con `card` quelle di una carta (**Carte che si girano**). Con `at` (un posto:
  una casella, `"touched"`, `"here"` o `{"token": …}`) dentro la parte il posto `"here"` è quello: la stessa parte vale
  per più caselle, personaggi o carte senza copiarla (nelle condizioni di una casella `"here"` resta la casella che si
  controlla).
- `end`: la partita finisce, con `result` e `text` come nelle fini.
- `case`: sceglie tra più casi. Calcola il valore `value` e fa le azioni del caso con quel numero in `cases` (le chiavi
  sono numeri interi tra virgolette, anche sotto zero, es. `"-1"`); se nessun caso è uguale, quelle di `else`
  (facoltativo). Prende il posto di tanti `if` uno dentro l'altro.
- `each`: fa le azioni `do` una volta per ogni casella della scelta `zones` (una scelta di caselle come in `set` e `add`,
  pagina **Effetti, azioni e poteri**, **Posti e scelte di caselle**, decisa all'inizio, al massimo 1000 caselle), in ordine; dentro il giro `"here"` è
  la casella del giro, anche in `{zone:here}`. Le azioni possono aspettare chi gioca (un `choose`, un `touch`), e `stop`
  esce dal giro. Con `players` al posto di `zones` fa le azioni sul foglio di
  altri giocatori (sotto, **Un altro giocatore**).

Ogni azione può avere `log`: la riga della cronologia (**Cosa è successo**) quando succede; con `"log": ""` l'azione
non scrive niente (utile per i tiri e le scelte di servizio). Il `log` di un `if` racconta il suo `then`: si scrive solo quando le condizioni valgono. Anche un pulsante di `choose` o di `anytime` può avere il
suo `log`, al posto di quello dell'azione: `"log": ""` per un pulsante che spiega soltanto, come **Che cosa fa…**, e lo stesso sui tocchi e sulle scelte che apre (anche quelli portati dalle carte): se ne manca uno, **Controlla** lo dice. Senza
`log` la cronologia dice da sé che cosa si è fatto e dove, con il nome dei gruppi per i giocatori (`label`, pagina **Il file
del gioco e il foglio**): **segna Fila, casella 3** per un tocco, **usa il 4 su Fila, casella 3** per un dado, **mette
Viale in Tavolo, riga 2, colonna 3** per una tessera; toccando un posto delle carte scoperto, il nome della carta in cima. Nelle condizioni di `if`,
`while` ed `end` valgono quelle che non guardano una casella: `dice_double`, `group_complete`, `group_open`,
`min_marked`, `rounds` e quelle sui valori.

```json
[
  {"action": "repeat", "while": [{"type": "counter", "counter": "coins", "max": 3}], "do": [{"action": "add", "counter": "coins", "amount": 1}]},
  {"action": "repeat", "do": [{"action": "mark_next", "group": "sequence"}, {"action": "if", "if": [{"type": "marked", "group": "sequence", "min": 4}], "then": [{"action": "stop"}]}]},
  {"action": "end", "result": "lost", "text": "Troppo tardi"}
]
```

Nell'esempio, una riga per azione: si aggiunge una moneta finché sono al massimo 3; si segna la sequenza finché ha 4
caselle segnate; la partita finisce e chi ci arriva perde.

```json
{"action": "repeat", "while": [{"type": "counter", "counter": "coins", "max": 3}], "do": [{"action": "if", "if": [{"type": "counter", "counter": "bag", "min": 1}], "then": [{"action": "add", "counter": "coins", "amount": 1}, {"action": "add", "counter": "bag", "amount": -1}], "else": [{"action": "stop"}]}]}
```

Nell'esempio, si prende una moneta dal sacchetto (`bag`) finché se ne hanno al massimo 3; con il sacchetto vuoto lo
`stop` dell'`else` esce dal `repeat`. Senza `else`, con il sacchetto vuoto un giro non cambierebbe niente e il motore
lo fermerebbe.

```json
{"action": "case", "value": {"counter": "phase"}, "cases": {"1": [{"action": "add", "counter": "coins", "amount": 1}], "2": [{"action": "mark_next", "group": "star"}]}, "else": [{"action": "set", "counter": "phase", "amount": 1}]}
```

Nell'esempio, con il contatore `phase` a 1 si prende una moneta, a 2 si segna una stella, con ogni altro numero
`phase` torna a 1.

```json
{
  "parts": {"heat_up": [{"action": "add", "counter": "heat", "zone": "here", "amount": 1, "log": "{zone:here} si scalda"}]},
  "turn": [{"action": "run", "part": "heat_up", "at": "a1"}, {"action": "run", "part": "heat_up", "at": "touched"}]
}
```

Nell'esempio (dentro `flow`, con `heat` un contatore per casella) la parte `heat_up` scalda la casella `a1`, poi quella
appena toccata.

```json
[
  {"action": "each", "zones": {"groups": ["oven"], "if": [{"type": "counter", "counter": "heat", "min": 1}]}, "do": [{"action": "add", "counter": "heat", "zone": "here", "amount": -1}]},
  {"action": "each", "players": "all", "do": [{"action": "if", "if": [{"type": "counter", "counter": "coins", "min": 5}], "then": [{"action": "mark_next", "group": "star"}]}]}
]
```

Nell'esempio ogni casella calda del gruppo `oven` si raffredda di 1; poi ogni giocatore con almeno 5 monete segna una
stella sul suo foglio.

### I dadi

I dadi del gioco stanno in `dice`, dentro `flow`, a gruppi con un nome: ogni gruppo ha `count` dadi, `label` (il nome per
chi gioca, di base il nome del gruppo), `color` (facoltativo, il colore dei dadi; oppure `colors`, un colore per dado,
es. `["#f4efe3", "#f4efe3", "#2b2b2b"]` per due dadi chiari e uno scuro) e `sides` (facoltativo, le facce: 4, 6, 8, 10,
12 o 20; di base 6). Dadi con compiti diversi (uno dà la colonna, l'altro la riga) o con facce diverse vanno in gruppi
diversi: i gruppi tirati nella stessa mossa rotolano insieme, anche un d4 con un d8 (es.
`"hero": {"count": 1, "sides": 8}` e `"beast": {"count": 1, "sides": 4, "color": "#3f7d3a"}`, tirati uno dopo
l'altro con `auto` sul secondo).

Dadi con dei simboli al posto dei numeri hanno `faces`: le sei scritte stampate sulle facce, dalla faccia 1 alla 6, es.
`["Sole", "Sole", "Luna", "Luna", "Stella", "Stella"]` (due facce per simbolo). Se i dadi dello stesso gruppo sono diversi tra
loro, `faces` è un elenco di sei scritte per ogni dado, nell'ordine dei dadi. Le scritte si vedono sui dadi, nel pannello e
nella cronologia (con `\n` una scritta va a capo sul dado, es. `"Stella\n3"`; nelle frasi resta su una riga, **Stella 3**); le condizioni e i valori leggono i numeri delle facce, quindi conviene mettere vicine le facce con lo
stesso simbolo: qui `{"dice": "fruit", "read": "count", "at_most": 2}` conta le mele.

```json
{
  "flow": {
    "dice": {"white": {"count": 3, "label": "Bianchi"}, "red": {"count": 1, "label": "Rosso", "color": "#c0392b"}},
    "turn": [
      {"action": "roll", "dice": "white"},
      {"action": "reroll", "dice": "white", "times": 2, "lock": [1], "do": [{"action": "add", "counter": "coins", "amount": -1}]},
      {"action": "add", "counter": "coins", "amount": {"dice": "white", "read": "count", "at_least": 5}},
      {"action": "roll", "dice": "red", "auto": true},
      {"action": "if", "if": [{"type": "compare", "value": {"die": "red"}, "min": 5}], "then": [{"action": "mark_next", "group": "star"}]}
    ]
  }
}
```

- `roll`: chi gioca tocca **Tira i dadi** e si tirano i dadi del gruppo `dice` (con più gruppi il pulsante dice quale).
  Con `count` (un numero o un valore) si tirano tanti dadi invece di quelli del gruppo; con `auto`: `true` si tirano da
  soli. Se si gioca tutti insieme (`players` `"together"`) i dadi sono gli stessi per tutti: si tirano quando tutti sono
  arrivati al tiro, e **Tira i dadi** lo può toccare chiunque.
  Con `button` il pulsante ha quella scritta (es. **Tira per il seme**). Con `place` (un numero o un valore, da `1`) si
  ritira solo quel dado del gruppo, già tirato; gli altri restano.
- `reroll`: chi gioca tocca i dadi da tenere e con **Ritira (N)** ritira gli altri, fino a `times` volte (di base 1);
  **Basta così** smette prima. `lock` è l'elenco delle facce che restano ferme: un dado che ne mostra una non si
  ritira più. Le azioni
  di `do` si fanno a ogni ritiro (per esempio pagarlo). Con `max` si ritira solo se i dadi da ritirare sono al massimo
  tanti (es. `1`: un dado solo), con `min` solo se sono almeno tanti; con `must`: `true` i ritiri sono obbligatori (niente
  **Basta così**; se i dadi liberi sono meno di `min` il ritiro si salta). Es. `"min": 2, "max": 2, "must": true`: si
  tengono gli altri e se ne ritirano sempre esattamente due. Solo con `players` `"turns"`. Con `lock_places` (posti da 1) restano fermi solo i
  tengono gli altri e se ne ritirano sempre esattamente due; con `keep` i dadi tenuti restano fermi e, finiti i ritiri, si va avanti da soli. Solo con `players` `"turns"`. Con `lock_places` (posti da 1) restano fermi solo i
  dadi di quei posti; con `lock_first`: `true` solo le facce di `lock` uscite prima del primo ritiro. `unlock` lascia
  toccare, una volta per azione, un dado fermo che mostra una delle facce di `faces`, per ritirarlo con gli altri (con
  `if`, facoltativo, solo se valgono quelle condizioni).
  Con `keep`: `true` i dadi tenuti restano fermi (come con `set_die` e `fix`) e a ogni ritiro se ne tengono altri; con
  **Basta così** quelli non tenuti si mettono da parte, a 0. Con `hold` (un numero o un valore) per ritirare o smettere
  bisogna tenere almeno tanti dadi nuovi (o tutti quelli rimasti). Un altro tiro dello stesso gruppo, a metà (per
  esempio da un pulsante di `anytime`), lascia i dadi toccati e non ancora fermi.
- `set_die`: il dado del gruppo `dice` al posto `place` (da 1, un numero o un valore) prende il valore `value`; con
  `fix`: `true` resta fermo, non si tira né si ritira finché `free_die` (con `place`, o senza per tutti i dadi del
  gruppo) non lo lascia di nuovo. Un dado a 0 è messo da parte: non conta e nel pannello resta velato, senza numero. Es.
  `{"action": "set_die", "dice": "white", "place": 1, "value": 6, "fix": true}`: il primo dado bianco vale 6 fino a
  `{"action": "free_die", "dice": "white", "place": 1}`.

A ogni turno i dadi si tirano di nuovo. Nella cronologia ogni tiro scrive i dadi usciti. I valori dei dadi (`die` e
`dice`, nella pagina **Quando si segna una casella**) dicono quanto fanno, per le azioni e le condizioni del turno.

Nell'esempio, una riga per azione: si tirano i tre dadi bianchi; si possono ritirare due volte, pagando una moneta ogni
volta, e gli 1 restano; si prende una moneta per ogni dado bianco da 5 in su; il dado rosso si tira da solo; con 5 o 6
si segna una stella.

### Scelte

`choose` mostra dei pulsanti e aspetta che chi gioca ne tocchi uno.

```json
{
  "action": "choose",
  "text": "Monete {counter:coins}: cosa compri?",
  "again": true,
  "options": [
    {"label": "Una stella", "note": "Paghi 3 monete", "id": "star", "if": [{"type": "counter", "counter": "coins", "min": 3}], "do": [{"action": "add", "counter": "coins", "amount": -3}, {"action": "mark_next", "group": "star"}]},
    {"label": "Un passo", "note": "Paghi 1 moneta", "if": [{"type": "counter", "counter": "coins", "min": 1}], "do": [{"action": "add", "counter": "coins", "amount": -1}, {"action": "mark_next", "group": "sequence"}]},
    {"label": "Esci", "id": "out", "done": true}
  ]
}
```

- `options`: i pulsanti. `label` è la scritta, `if` (facoltativo) le condizioni: se non valgono il pulsante è spento.
  `note` (facoltativo) è la spiegazione, che si legge più piccola sotto la scritta: quanto costa, che cosa dà.
  `do` sono le azioni del pulsante (anche `stop`, per uscire da una ripetizione). `id` (facoltativo) è il nome della
  scelta per **Impara a giocare** (passo `choose` con `choice`); di base è il numero del pulsante, da `1`.
- `again`: `true` = dopo una scelta si torna ai pulsanti, finché si sceglie un pulsante con `done`: `true` (un mercato:
  si compra più volte, poi **Esci**). Senza, si sceglie una volta e si va avanti.
- `back`: `true` in un pulsante che torna soltanto indietro (si è scelta una carta e se ne vuole un'altra). Scegliere non è una mossa
  (sopra, **Il corso della partita**), e una carta, un dado o una casella si cambiano toccandone altri: il pulsante si vede solo se la
  scelta era un altro pulsante, o se è l'unico acceso. Se serve e non l'hai scritto, l'app mette **Torna indietro**. Es.
  `{"label": "Scegli un'altra carta", "id": "back", "back": true}`.
- `chosen` in un pulsante: le condizioni che lo fanno diventare verde, perché quella voce è già scelta. Serve quando si
  scelgono più cose insieme e si può cambiare idea. Es. con un contatore che vale 1 se la voce è scelta:
  `"chosen": [{"type": "counter", "counter": "cloak", "min": 1}]`. Nel `do` un `if` con la stessa condizione riporta il
  contatore a 0 se c'è già e se no lo mette a 1. Servono anche `again` e un pulsante `done` per andare avanti.
  Il riepilogo lo scrive l'app: prima del tuo `text` dice quali voci sono scelte, quindi nel `text` basta dire che cosa fare.
- `hide`: `true` = i pulsanti spenti non si vedono (un menu lungo di cui servono poche voci). Senza, restano in vista
  spenti.
- Se nessun pulsante è acceso la scelta si salta. Nella cronologia resta il pulsante scelto.

**Scritte brevi.** La scritta di un pulsante è di 2–4 parole (al massimo 32 lettere): **Una stella**, e il prezzo nella
`note`. Il `text` dice prima di tutto che cosa fare (**Tocca una casella.**), poi se serve lo stato (**Hai 3 monete.**),
in meno di 120 lettere: di più su un telefono non ci sta. **Controlla** avvisa di quelle troppo lunghe.

Nei testi (`text`, `log`, `label`, `note`) `{counter:coins}` diventa il valore del contatore `coins` e `{dice:white}` i dadi
del gruppo `white` usciti nel turno; `{zone:touched}` il nome per chi gioca della casella appena toccata (**Fila,
casella 3**, con il `label` del gruppo; senza, l'id), anche nel `log` di un `touch` e nelle sue azioni, `{zone:a1}`
quello della casella `a1` e `{zone:here}` quello del posto `"here"` (con `run` e `at`, o in `each`). Un mercato, uno scambio o una ricetta sono scelte: `if` dice se si può pagare, `do`
paga e dà.

### Caselle da toccare

`touch` aspetta che chi gioca tocchi una casella: quelle che si possono toccare respirano in giallo.

```json
[
  {"action": "touch", "groups": ["star"], "conditions": [{"type": "in_order"}], "text": "Tocca una stella", "do": [{"action": "add", "counter": "coins", "amount": 2}]},
  {"action": "touch", "zones": ["bonus_star_1", "bonus_star_2"], "mark": false, "skip": "Nessuno", "do": [{"action": "add", "counter": "coins", "amount": -1}]}
]
```

- `groups` e/o `zones`: le caselle tra cui scegliere.
- `conditions` (facoltativo): le condizioni che la casella deve rispettare, come in `playable` (per esempio
  `in_order`); valgono con i dadi tirati nel turno. Con `"own": true` valgono anche le condizioni di ogni casella in
  `playable` (pagina **Quando si segna una casella**): così caselle diverse possono avere condizioni diverse, per esempio un costo
  diverso per ogni casella di un negozio (e con l'evento `zone_touched` azioni diverse).
- La casella toccata si segna, con i suoi effetti; con `mark`: `false` no (e si possono toccare anche caselle segnate).
- `do`: le azioni dopo il tocco (le azioni delle pedine vedono la casella toccata come `"touched"`). `skip`
  (facoltativo): la scritta di un pulsante per non toccare niente, con le azioni `skip_do`.
- Se nessuna casella si può toccare, si va avanti. Con `"auto": true`, se la casella che si può toccare è una sola, si
  tocca da sé (es. un premio con un solo posto libero). Con `"until_skip": true` si aspetta comunque il pulsante `skip`,
  anche quando non c'è niente da toccare (es. in una fila di azioni che si ripete finché chi gioca non dice basta, mentre
  un pulsante `anytime` può rendere toccabili altre caselle).

Nell'esempio, una riga per azione: si tocca la prossima stella in ordine, che si segna e dà 2 monete; poi si può toccare
una delle due caselle `bonus_star` senza segnarla, pagando una moneta, oppure **Nessuno**.

### Forme intere

`place` aspetta che chi gioca metta una forma intera su una griglia di caselle: tocca la griglia e la forma compare
velata nel posto più centrato sul tocco; toccandola ancora passa al posto dopo; il pulsante la disegna. La forma si
sposta (girata e capovolta solo con `turn` e `mirror`) e va solo su caselle libere. Righe e colonne della griglia
vengono dal disegno del foglio.

```json
{
  "shapes": {
    "sprout": {"copy": ["seed_1", "seed_2"], "grid": ["plot", "seed"]},
    "leaf": {"by": {"die": "green"}, "list": [[[0, 0]], [[0, 0], [1, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 0]]]}
  },
  "turn": [
    {"action": "roll", "dice": "green"},
    {"action": "place", "grid": "yard", "shape": "sprout", "touching": "marked"},
    {"action": "place", "grid": ["plot", "seed"], "shape": "leaf", "touching": "sprout", "button": "Fai crescere qui"}
  ]
}
```

- `grid`: il gruppo (o l'elenco dei gruppi) della griglia dove va la forma.
- `shape`: la forma. Un elenco di celle `[colonna, riga]`; oppure `copy`: le caselle indicate più quelle segnate
  attaccate a loro di lato, nella griglia di `grid` (una macchia sul foglio che cresce), ricopiata uguale; oppure `by` e
  `list`: la forma della lista che corrisponde al valore (1 = la prima), per esempio il dado.
- `touching` (facoltativo): `marked` = attaccata di lato a una casella segnata della griglia (ovunque se non ce n'è);
  oppure una forma `copy` della stessa griglia = attaccata a quella macchia.
- `turn`, `mirror` (facoltativi, `true`): la forma si può anche girare di un quarto alla volta, o capovolgere.
  Toccando di nuovo la stessa casella si provano prima gli altri versi della forma lì, poi gli altri posti.
- `button` (facoltativo): la scritta del pulsante, di base **Disegna qui**.
- Le forme con un nome stanno in `shapes` del `flow`: in `shape` e `touching` basta il nome.
- Le caselle disegnate si segnano con i loro effetti. Se la forma non ha posto, l'azione si salta. La condizione `fits`
  (pagina **Quando si segna una casella**) dice prima se ha posto.

Nell'esempio il germoglio stampato (`seed_1`, `seed_2`, nel gruppo `seed` con `printed`) si ricopia nel cortile, la
prima volta dove si vuole, poi attaccato a ciò che c'è già; poi il dado verde dà il pezzo che fa crescere il germoglio
nell'orto.

### Figure da togliere e caselle che cadono

Per i giochi in cui pezzi colorati cadono in un pozzo e si tolgono quando ne fanno una figura, i pezzi sono i valori di
un contatore per casella (pagina **Effetti, azioni e poteri**): il valore dice il colore, 0 = casella vuota.

```json
{
  "counters": {
    "stone": {"scope": "zone", "show": {"look": "die", "color": ["#8a8a8a", "#f4f1ea"], "faces": "column"}},
    "column": {"scope": "zone", "start_zones": {"well_1_1": 1, "well_1_2": 1, "well_2_1": 2, "well_2_2": 2}},
    "taken": {"label": "Colore tolto"}, "points": {"label": "Punti"}
  },
  "turn": [
    {"action": "set", "counter": "stone", "zones": ["drop_1", "drop_2"], "amount": [1, 2], "from": {"die": "white"}},
    {"action": "fall", "counter": "stone", "groups": ["well", "drop"], "to": "s"},
    {"action": "match", "counter": "stone", "grid": "well", "into": "taken", "button": "Togli i sassi",
     "figures": [
       {"shape": [[0, 0], [1, 0], [0, 1], [1, 1]], "label": "Quadrato", "do": [{"action": "add", "counter": "points", "amount": 5}]},
       {"shape": [[0, 0], [1, 0], [2, 0]], "turn": true, "label": "Fila", "do": [{"action": "add", "counter": "points", "amount": 2}]}
     ],
     "do": [{"action": "fall", "counter": "stone", "groups": ["well"], "to": "s"}]}
  ]
}
```

- `{"action": "fall", "counter": "stone", "groups": ["well"], "to": "s"}` (anche negli effetti): i valori diversi da
  quello di partenza scivolano verso un lato finché toccano il bordo o un'altra casella piena, senza cambiare ordine.
  `to`: `s` (in basso, di base), `n` (in alto), `e` (a destra) o `w` (a sinistra). Le file sono le colonne (o le righe)
  delle caselle dei gruppi di `groups`, ricavate dal disegno: le caselle di partenza sopra una colonna cadono nella
  colonna. Con `counters` (un elenco) al posto di `counter` i valori degli altri contatori viaggiano con il primo.
- Con `steps` (un numero o un valore, es. `{"die": "white"}`) ogni valore scivola al massimo di tanti passi (sempre
  fermandosi prima di un'altra casella piena), come pezzi che avanzano di quanto dice un dado. Con `out` (solo con
  `steps`) i valori che andrebbero oltre il bordo escono dalla fila: la casella torna al valore di partenza e il valore
  si somma al contatore del giocatore `out` (con `counters`, un elenco: un contatore per ognuno, o `""` per nessuno).
  Es. `{"action": "fall", "counter": "stone", "groups": ["well_1"], "to": "s", "steps": {"die": "white"}, "out": "lost"}`:
  i sassi della prima colonna scendono di quanto dice il dado bianco, e quelli che escono dal fondo vanno in `lost`.
- `match` aspetta che chi gioca tolga una figura: caselle della griglia di `grid` con lo stesso valore di `counter`
  che insieme fanno una delle forme di `figures`. Chi gioca tocca una casella: la figura compare velata; toccandola
  ancora passa a un'altra figura che prende la stessa casella; il pulsante la toglie.
- In `figures` ogni forma ha `shape` (celle `[colonna, riga]`, o il nome di una forma di `shapes` del `flow`), `turn`
  (`true` = anche girata di un quarto) e `mirror` (con `turn`: anche capovolta), `label` (il nome nella cronologia) e
  `do` (le azioni quando si toglie). Con `need` (un elenco di `{"cell": [colonna, riga], "if": [condizioni]}`) una cella
  della forma deve stare su una casella dove valgono quelle condizioni, girata e capovolta insieme alla forma. Es. una L
  con l'angolo su un pozzo: `{"shape": [[0, 0], [0, 1], [1, 1]], "turn": true, "need": [{"cell": [0, 1], "if": [{"type":
  "tile", "words": ["well"]}]}]}`.
- Tolta una figura, le sue caselle tornano al valore di partenza; `into` (un contatore del giocatore) prende il valore
  che avevano; poi si fanno le azioni `do` dell'azione, poi quelle della figura.
- `zones` (facoltativo, una scelta di caselle, pagina **Effetti, azioni e poteri**): solo quelle caselle possono far parte di
  una figura (es. non quelle oltre il bordo). `button`: la scritta del pulsante, di base **Togli queste**. `skip`: la
  scritta di un pulsante per non togliere niente, con le sue azioni `skip_do`. Senza figure l'azione si salta.
- Per togliere tutte le figure una dopo l'altra: un `repeat` che azzera `into`, fa `match` ed esce con `stop` se
  `into` è rimasto 0.

Nell'esempio il dado bianco dice in quale colonna cade un sasso grigio (1) o bianco (2), poi chi gioca toglie un
quadrato o una fila di sassi uguali e quelli sopra cadono. Il dado disegnato mostra il numero della colonna (`faces`).

### Linee tra due caselle

`line` aspetta che chi gioca tracci una linea dritta tra due caselle: tocca la prima (si cerchia), poi quella dove
la linea finisce; toccare di nuovo la prima la lascia. Le caselle da cui una linea può partire respirano in giallo.

```json
{"action": "line", "ends": "stake", "apart": true, "max": 2, "not_over": "bed", "dice": "pick", "per_use": true,
 "do": [{"action": "set", "counter": "closed", "amount": {"isolated": "bed", "by": "stake"}}],
 "skip": "Passo", "skip_do": [{"action": "mark_next", "group": "penalty"}]}
```

- `ends`: il gruppo (o l'elenco dei gruppi) delle caselle tra cui si tracciano le linee.
- `apart` (facoltativo): `true` = i due estremi non possono avere un'etichetta (`tags`) in comune, per esempio lo
  stesso lato del foglio.
- `max` (facoltativo): quante linee regge al massimo una casella. La stessa linea non si traccia due volte.
- `not_over` (facoltativo): gruppi le cui caselle segnate una linea non può attraversare.
- `dice` (facoltativo): un gruppo di dadi del `flow`. Ogni estremo vuole un dado che rispetti le sue condizioni `dice`
  di casella (il suo numero, in `playable` → `zones`), dadi diversi per i due estremi; con `per_use`: `true` un dado in
  più per ogni linea che l'estremo regge già. Se tutti i dadi vanno bene per tutti e due gli estremi, bastano.
- `linked` (facoltativo): `true` = una linea va solo tra due caselle collegate (`links`, pagina **Il file del gioco e il
  foglio**), come i sentieri di una mappa.
- `first` (facoltativo): le condizioni (come in `playable`) della casella da cui la linea parte, cioè quella che si tocca
  per prima; l'altra può essere qualsiasi.
- `last` (facoltativo): le condizioni della casella dove la linea finisce, quella che si tocca per seconda (es. un
  sentiero che entra nella palude solo con due dadi).
- `erase` (facoltativo): `true` = invece di tracciare si cancella: toccando i due estremi si toglie una linea che c'è.
- `color` (facoltativo): il colore della linea (es. `"#3b3632"`), al posto di quello del giocatore.
- `do`: le azioni dopo la linea; lì `"touched"` è la casella dove la linea finisce. `skip` (facoltativo): un pulsante per non tracciare niente, con le azioni `skip_do`.
  Senza `skip`, se nessuna linea si può tracciare l'azione si salta.

Nell'esempio si tende uno spago tra due paletti di lati diversi con i numeri dei dadi, mai sopra un'aiuola seminata;
poi il contatore conta le aiuole chiuse (valori `isolated`, pagina **Quando si segna una casella**); **Passo** segna una penalità.

Una linea si può anche tracciare da sé, senza tocchi, con la stessa azione `line` e `from` e `to` al posto di `ends` (pagina **Effetti, azioni e poteri**, **Linee
come una rete**, dove c'è anche come contare i passi e trovare il percorso migliore).

### Dadi da usare

`assign` fa usare i dadi tirati uno alla volta, ognuno per una cosa. Chi gioca tocca un dado piccolo (bordo ambra),
poi dove usarlo: una casella o un pulsante. Se tocca subito una casella o un pulsante, il dado lo sceglie l'app:
quello che va bene o, tra più dadi, quello che va bene in meno posti (così restano i dadi che servono di più); se
anche così restano dadi con numeri diversi, va scelto.

```json
{
  "flow": {
    "dice": {"white": {"count": 3, "label": "Dadi"}},
    "turn": [
      {"action": "roll", "dice": "white"},
      {
        "action": "assign",
        "dice": "white",
        "count": 2,
        "to": [
          {"groups": ["grid_c1", "grid_c2", "grid_c3", "grid_c4", "grid_c5", "grid_c6"]},
          {"label": "Incassa", "if": [{"type": "compare", "value": {"die": "white"}, "max": 2}], "do": [{"action": "add", "counter": "coins", "amount": {"die": "white"}}]}
        ],
        "change": [{"label": "+1", "amount": 1, "if": [{"type": "counter", "counter": "coins", "min": 1}], "do": [{"action": "add", "counter": "coins", "amount": -1}]}],
        "unused": [{"action": "add", "counter": "coins", "amount": -1}],
        "skip": "Basta così"
      }
    ]
  }
}
```

- `dice`: il gruppo di dadi; `count` (facoltativo): quanti se ne usano, di base tutti (anche un valore).
- `to`: dove si usano. Con `groups` e/o `zones`: caselle, che vanno bene se le loro condizioni di `playable` valgono
  con il dado scelto (per esempio `dice` con `value`: la colonna del numero) e anche le `conditions` del bersaglio
  (facoltative, come in `touch`: due bersagli sulle stesse caselle possono volere dadi diversi e fare azioni diverse;
  vale il primo che va bene); si segnano con i loro effetti. Con
  `label`: un pulsante (anche con `note`, come in `choose`), acceso se `if` vale con il dado; con `dice` (per esempio `2`) il pulsante prende più dadi:
  dopo il primo chi gioca tocca gli altri dadi piccoli, poi partono le azioni. `do`: le azioni dopo averlo usato. Con `mark`: `false` la
  casella non si segna e contano solo le `conditions` del bersaglio (per spostare una pedina, pagina **Pedine**).
- Nei testi e nelle azioni `{"die": "white"}` vale il dado che si sta usando.
- `change` (facoltativo): pulsanti che cambiano il dado scelto prima di usarlo (`amount`: quanto aggiungere, anche
meno; il dado resta tra 1 e le sue facce), con `if` e `do` per pagare. Con `"wrap": true` le facce girano: con un dado
a sei facce un 6 con +1 diventa 1, un 1 con -1 diventa 6.
- `unused` (facoltativo): le azioni per ogni dado non usato. `skip` (facoltativo): la scritta del pulsante per smettere
  prima. Con `hide`: `true` i pulsanti spenti non si vedono.
- L'azione finisce quando i dadi da usare sono finiti o nessuno va più bene da nessuna parte. Con `"until_skip": true`
  aspetta comunque il pulsante `skip` (per esempio perché un pulsante `anytime` può dare un altro dado).
- `{"action": "return_die", "dice": "white"}`, tra le azioni di un dado usato, lo rimette tra quelli da usare; con
  `value` torna con quel valore (tra 1 e le facce del dado). In un pulsante che prende più dadi `which` dice quale, da `1`
  nell'ordine in cui sono stati toccati; anche il valore `{"die": "white", "which": 2}` legge il secondo.
- `{"action": "add_die", "dice": "white"}` aggiunge un dado al gruppo fino al prossimo tiro: tirato, o con il `value`
  dato. Come `return_die`, vale solo a turno (`players` `"turns"`).

Nell'esempio si usano due dadi su tre: un dado segna la prossima casella della colonna della griglia con il suo numero,
oppure, se fa 1 o 2, dà tante monete quanto vale; pagando una moneta il dado scelto vale uno in più; ogni dado non
usato costa una moneta.

### Pulsanti sempre a disposizione

`anytime` (nel `flow`) dà a chi gioca dei pulsanti in più, che restano in vista mentre il gioco aspetta una sua
risposta (un tiro, una scelta, un tocco, un dado da usare): per oggetti o poteri da usare quando si vuole.

```json
{
  "flow": {
    "anytime": [
      {"label": "Compra una stella", "if": [{"type": "counter", "counter": "coins", "min": 2}], "do": [{"action": "add", "counter": "coins", "amount": -2}, {"action": "mark_next", "group": "star"}]}
    ],
    "turn": [{"action": "choose", "options": [{"label": "Lavora", "do": [{"action": "add", "counter": "coins", "amount": 1}]}]}]
  }
}
```

- Ogni pulsante ha `label` (e `note`, come in `choose`), `if` (si vede solo se vale) e `do`: le azioni, che si fanno subito; finite, si torna a ciò
  che si stava facendo. Anche le azioni che aspettano chi gioca (per esempio un `touch`).
- `during` (facoltativo): le azioni durante le quali il pulsante si vede, per nome (per esempio `["assign"]`: solo
  mentre si sceglie un dado da usare, non a metà di un tocco). Senza, si vede sempre.
- Mentre si fanno le sue azioni, gli altri pulsanti `anytime` non si vedono.

Nell'esempio a ogni turno **Lavora** dà una moneta; con due monete **Compra una stella** è in vista e segna la
prossima stella, anche mentre si aspetta di scegliere **Lavora**.

### Tabelle

Una tabella dà una voce secondo un tiro; un mucchio dà una voce pescata a caso, che non torna più. Le tabelle stanno
in `tables`, accanto a `flow` (valgono solo con il `flow`), e si usano con l'azione `table`, che si fa da sola.

```json
{
  "tables": {
    "weather": {"label": "Tempo", "roll": {"dice": 1}, "rows": [
      {"on": [1, 2], "label": "Vento", "do": [{"action": "add", "counter": "coins", "amount": -1}]},
      {"on": [3, 5], "label": "Sereno"},
      {"on": 6, "label": "Arcobaleno", "do": [{"action": "mark_next", "group": "star"}]}
    ]},
    "finds": {"label": "Scrigno", "draw": true, "scope": "shared", "rows": [
      {"label": "Moneta", "copies": 3, "do": [{"action": "add", "counter": "coins", "amount": 1}]},
      {"label": "Stella", "do": [{"action": "mark_next", "group": "star"}]}
    ]}
  },
  "flow": {"turn": [
    {"action": "table", "table": "weather"},
    {"action": "table", "table": "finds", "log": "trova {label}"}
  ]}
}
```

- `label` (facoltativo): il nome della tabella per chi gioca, nella cronologia.
- `roll`: il tiro della tabella: `dice` dadi (di base 1) con `sides` facce (di base 6), letti con `read` come i valori
  (di base la somma; con `count` anche `at_least`). Ogni voce di `rows` ha `on`: il numero o l'intervallo `[da, a]`.
- `draw`: `true` = mucchio: si pesca una voce a caso tra quelle rimaste; `copies` = quante ce ne sono (di base 1).
  `scope`: `player` (di base, un mucchio per giocatore) o `shared` (uno per tutti). Finito il mucchio, l'azione non fa
  niente; con `when_empty`: `reshuffle` si rimette tutto nel mucchio.
- Ogni voce ha `label` (il nome) e `do` (facoltativo): le azioni che si fanno quando esce.
- `{"action": "table", "table": "weather"}` tira (o pesca) e fa le azioni della voce uscita; con `value` legge la
  tabella con un valore già pronto, senza tirare (una tabella senza `roll` né `draw` si legge solo così). Se nessuna
  voce comprende il valore, non succede niente. Con `put_back` (un valore, da 1) la voce di quel numero torna nel
  mucchio, se non ci sono già tutte le sue copie (es. un incontro non concluso si potrà ripescare); con `take` (un
  valore, da 1) si prende dal mucchio proprio la voce di quel numero, se c'è ancora, e si fanno le sue azioni.
- Nei testi `{label}` è il nome della voce uscita e `{value}` il valore con cui è uscita (o il dado che si sta usando,
  con `assign`).
- Nelle azioni di una voce il valore `{"result": true}` è il numero con cui è uscita (es. `{"action": "set", "counter":
  "last", "amount": {"result": true}}` scrive il tiro in un contatore, per confrontarlo dopo).

Nell'esempio, a ogni turno si tira un dado sul tempo (1 o 2 tolgono una moneta, 6 segna una stella) e si pesca dallo
scrigno comune: tre monete e una stella, finché ce ne sono.

### Segreti

Alcune cose le vede solo chi le ha. Un gruppo del foglio con `hidden`: `true` (in `groups` del foglio) e un contatore
con `hidden`: `true` si vedono solo sul proprio foglio: chi guarda il foglio di un altro vede le caselle del gruppo
tutte coperte (non quali sono segnate) e il contatore come **?**.

```json
{"groups": {"bonus_star": {"label": "Stelle segrete", "hidden": true}}}
```

```json
{
  "counters": {"stash": {"label": "Riserva", "hidden": true}},
  "flow": {"turn": [
    {"action": "add", "counter": "stash", "amount": 1},
    {"action": "if", "if": [{"type": "counter", "counter": "stash", "min": 3, "player": "next"}], "then": [{"action": "reveal", "counter": "stash"}]}
  ]}
}
```

- L'azione `reveal` svela a tutti un gruppo (`group`) o un contatore (`counter`) nascosto; con una mano (`hand`) la
  cronologia dice le carte che ha in mano ognuno. A fine partita si vede tutto.
- `player` nelle condizioni e nei valori guarda il foglio di un altro (sotto, **Un altro giocatore**).
- `secret`: `true` su `choose`, `touch`, `assign` o `play` tiene segreta la sua riga della cronologia: gli altri leggono
  solo **Anna ha scelto.** fino al round dopo.
- Nelle partite **Qui, a turno**, chi guarda lo schermo è chi ha il turno (quando cambia, la pagina **Passa a X** copre tutto finché
  non tocca **Sono X**); online ognuno vede i propri segreti (lo stato della partita
  arriva a tutti: le parti nascoste le copre l'app).

Nell'esempio le stelle bonus sono segrete; a ogni turno la riserva segreta cresce di 1 e, quando chi segue ne ha
almeno 3, le riserve si svelano.

### Tutti insieme: aspettare, nomi e squadre

Quando si gioca tutti insieme (`players`: `"together"`) ognuno fa le stesse azioni, ognuno al suo ritmo. Per i giochi in
cui una cosa la fa uno solo e gli altri aspettano (un voto, un capo che sceglie), ci sono un'attesa, i nomi di chi gioca nei
testi e la vittoria di una squadra.

```json
{
  "counters": {"pick": {"label": "Scelta"}, "team": {"label": "Squadra"}, "leader": {"label": "Capo", "scope": "shared"}},
  "flow": {
    "players": "together",
    "setup": [{"action": "if", "if": [{"type": "compare", "value": {"seat": true}, "in": [0, 2]}], "then": [{"action": "set", "counter": "team", "amount": 1}]}],
    "turn": [
      {"action": "choose", "text": "Sole o Luna? Il capo è {player:leader}.", "secret": true, "options": [
        {"label": "Sole", "do": [{"action": "set", "counter": "pick", "amount": 1}]},
        {"label": "Luna", "do": [{"action": "set", "counter": "pick", "amount": 2}]}]},
      {"action": "wait", "text": "Aspetta che scelgano tutti."},
      {"action": "if", "if": [{"type": "counter", "counter": "pick", "min": 1, "max": 1}], "then": [{"action": "add", "counter": "leader", "amount": 0, "log": "ha scelto **Sole**"}]},
      {"action": "end", "result": "won", "text": "Il Sole sorge", "winners": [{"type": "counter", "counter": "team", "min": 1}]}
    ]
  }
}
```

- `{"action": "wait"}` (solo tutti insieme): chi ci arriva aspetta; quando ci sono arrivati tutti (o hanno finito le
  azioni) tutti vanno avanti insieme, nell'ordine dei posti al tavolo. `text` è la riga che dice che cosa fare mentre si aspetta (di
  base **Aspetta gli altri.**). Ciò che si è fatto prima dell'attesa non si annulla più quando si va avanti.
  Andando avanti uno dopo l'altro, chi viene dopo vede già i contatori comuni cambiati da chi lo precede: se un
  contatore dice chi fa una cosa (il capo), il capo nuovo si scrive in un altro contatore e lo si copia dopo l'attesa
  seguente, così la cosa la fa uno solo.
- `{player:3}` nei testi è il nome di chi siede al posto 3 (da 0, il primo); `{player:leader}` il nome di chi siede al
  posto che dice il contatore `leader`. Per scegliere un giocatore c'è `choose` con
  `players` (sotto, **Un altro giocatore**).
- `winners` in una fine (in `end` o nell'azione `end`): le condizioni che dicono chi vince, guardate sul foglio di ognuno;
  vincono tutti quelli per cui valgono (una squadra), gli altri perdono. Non va con `who`: `"all"`. Tutti insieme la
  partita finisce subito, senza **Confermo**.
- I punti di una squadra: una voce di `scoring` in più con i punti del compagno, così tutti e due hanno lo stesso totale e lo stesso
  posto. In quattro, con chi siede di fronte: `{"type": "value", "label": "Compagno", "value": {"counter": "coins", "player":
  {"seat": true, "plus": 2, "mod": 4}}}`.

Nell'esempio chi siede ai posti 0 e 2 è nella squadra del Sole. Ognuno sceglie in segreto, poi aspetta gli altri; quando
hanno scelto tutti, la cronologia dice chi ha scelto **Sole** e vince la squadra del Sole.

### Chiedere agli altri

Con `ask` chi ha il turno si ferma e rispondono gli altri: un'asta, una reazione a un attacco, uno scambio, un voto
segreto, un giro in cui ognuno fa una cosa finché tutti passano. Chi risponde fa le azioni `do` sul suo foglio; poi il turno
di chi ha chiesto continua. Vale con `players` `"turns"` e `"table"`, non con `"together"`.

```json
{
  "counters": {"coins": {"label": "Monete", "start": 4}, "offer": {"label": "Offerta", "scope": "shared"}, "best": {"label": "Migliore", "scope": "shared"}},
  "flow": {
    "players": "table",
    "rounds": 3,
    "turn": [
      {"action": "ask", "players": "all", "until": "passed", "do": [
        {"action": "choose", "text": "Che cosa fai?", "options": [
          {"label": "Lavora", "note": "1 moneta", "do": [{"action": "add", "counter": "coins", "amount": 1}, {"action": "pass"}]},
          {"label": "Compra una stella", "note": "2 monete", "if": [{"type": "counter", "counter": "coins", "min": 2}], "do": [{"action": "add", "counter": "coins", "amount": -2}, {"action": "mark_next", "group": "star"}]},
          {"label": "Passo", "do": [{"action": "pass"}]}]}]},
      {"action": "set", "counter": "offer", "amount": 0},
      {"action": "ask", "players": "all", "until": "one_left", "do": [
        {"action": "choose", "text": "Offerta: {counter:offer}", "options": [
          {"label": "Rilancia di 1", "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"counter": "offer", "plus": 1}}], "do": [{"action": "add", "counter": "offer", "amount": 1}, {"action": "set", "counter": "best", "amount": {"seat": true}}]},
          {"label": "Lascio", "do": [{"action": "pass"}]}]}]},
      {"action": "ask", "players": {"counter": "best"}, "if": [{"type": "counter", "counter": "offer", "min": 1}], "do": [
        {"action": "add", "counter": "coins", "amount": {"counter": "offer", "times": -1}}, {"action": "mark_next", "group": "star"}]}
    ]
  }
}
```

Nell'esempio il round è di tutto il tavolo. Prima, uno alla volta, ognuno compra stelle finché non lavora o passa; poi c'è
un'asta, finché resta uno solo; infine chi ha offerto di più paga e segna una stella.

- `players` del `flow`: `"table"`: un round è di tutto il tavolo, non il turno di uno. Le azioni di `turn` le fa chi comincia
  (il round dopo comincia chi segue, o chi dice `next`), che agli altri chiede con `ask`; il round finisce da sé, senza
  **Confermo**, quando le azioni sono finite. Più `ask` di fila sono le fasi del round. `setup` lo fanno tutti prima del
  primo round, e i contatori con `reset` `"turn"` tornano a capo per tutti a ogni round.
- `ask`: `players` dice chi risponde: `"all_others"` (di base), `"all"` (anche chi chiede, che comincia), `"next"`,
  `"previous"` o un valore (il posto al tavolo di uno solo, da 0). Rispondono uno alla volta, in ordine dal posto dopo chi
  chiede; `from` (un valore) fa cominciare da un altro posto.
- `if` nell'`ask`: le condizioni guardate sul foglio di ognuno quando tocca a lui; se non valgono non gli si chiede niente.
- `until`: si continua a girare. `"passed"`: finché tutti hanno passato, e chi passa è fuori; `"one_left"`: finché ne resta
  uno; `"quiet"`: finché tutti passano uno dopo l'altro, e chi ha passato può rientrare. Senza `until` si fa un giro solo.
- `{"action": "pass"}`: chi risponde ha finito e, con `until`, passa. Chi non ha niente da fare deve poter passare: serve
  un pulsante con `pass`.
- `stop` in una risposta (fuori da un `repeat`) chiude tutto il giro: agli altri non si chiede più.
- `together`: `true`: rispondono tutti nello stesso momento, ognuno sul suo foglio. Non va con `until`, né con i dadi nelle
  risposte.
- `confirm`: `true`: chi risponde chiude con **Confermo**, e prima può annullare. Senza, dopo l'ultima scelta la risposta è
  data.
- `at` (un posto): nelle risposte `"here"` è quella casella.
- Il valore `{"asker": true}` è il posto al tavolo di chi ha chiesto.

Una risposta può contenere un altro `ask`. Chi esce dalla partita o finisce il tempo passa.

```json
{"action": "ask", "players": "all_others", "if": [{"type": "counter", "counter": "shields", "min": 1}], "do": [
  {"action": "choose", "text": "{player:turn_of} attacca: usi uno scudo?", "options": [
    {"label": "Para", "do": [{"action": "add", "counter": "shields", "amount": -1}, {"action": "set", "counter": "blocked", "amount": 1}, {"action": "stop"}]},
    {"label": "Niente", "do": []}]}]}
```

```json
{"action": "ask", "players": "all", "together": true, "confirm": true, "do": [
  {"action": "choose", "text": "Vota in segreto", "secret": true, "options": [
    {"label": "Sì", "do": [{"action": "set", "counter": "vote", "amount": 1}]},
    {"label": "No", "do": [{"action": "set", "counter": "vote", "amount": 2}]}]}]}
```

Nel primo esempio (un'azione di chi attacca, con `turn_of` un contatore comune) si chiede solo a chi ha uno scudo, e il primo che para chiude il giro. Nel secondo tutti
votano nello stesso momento, in segreto.

### Un altro giocatore

Rubare, dare, colpire, scambiare, contare i pezzi degli altri: molte voci hanno `player`, che dice di chi è il foglio.

```json
{
  "players": {"min": 2, "max": 4},
  "counters": {"coins": {"label": "Monete", "start": 3, "min": 0}, "wood": {"label": "Legno", "start": 1, "min": 0}, "hits": {"label": "Colpi", "max": 3}},
  "effects": [{"when": "counter_changed", "counter": "hits", "at_least": 3, "do": [{"action": "mark_next", "group": "round"}]}],
  "flow": {
    "rounds": 4,
    "turn": [
      {"action": "add", "counter": "wood", "amount": 1},
      {"action": "choose", "text": "Che cosa fai?", "options": [
        {"label": "Prendi monete", "note": "una", "do": [{"action": "add", "counter": "coins", "amount": 1}]},
        {"label": "Ruba", "do": [
          {"action": "choose", "players": "all_others", "text": "A chi rubi 2 monete?", "skip": "A nessuno", "if": [{"type": "counter", "counter": "coins", "min": 2}], "do": [
            {"action": "add", "counter": "coins", "amount": -2, "player": {"picked": true}},
            {"action": "add", "counter": "coins", "amount": 2, "log": "ruba 2 monete a {player:picked}"}]}]},
        {"label": "Proponi uno scambio", "note": "1 moneta per 1 legno", "if": [{"type": "counter", "counter": "coins", "min": 1}], "do": [
          {"action": "choose", "players": "all_others", "text": "A chi?", "skip": "Lascia stare", "if": [{"type": "counter", "counter": "wood", "min": 1}], "do": [
            {"action": "ask", "players": {"picked": true}, "do": [
              {"action": "choose", "text": "{player:asker} ti dà 1 moneta per 1 legno.", "options": [
                {"label": "Accetta", "do": [{"action": "each", "players": {"picked": true}, "do": [{"action": "add", "counter": "wood", "amount": -1}, {"action": "add", "counter": "coins", "amount": 1}]},
                  {"action": "each", "players": {"asker": true}, "do": [{"action": "add", "counter": "wood", "amount": 1}, {"action": "add", "counter": "coins", "amount": -1}]}]},
                {"label": "Rifiuta", "do": []}]}]}]}]},
        {"label": "Colpisci", "do": [
          {"action": "choose", "players": "all_others", "text": "Chi colpisci?", "do": [
            {"action": "each", "players": {"picked": true}, "do": [{"action": "add", "counter": "hits", "amount": 1}]}]}]}]},
      {"action": "if", "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"counter": "coins", "player": "all_others", "plus": 1}}], "then": [{"action": "mark_next", "group": "star"}]}
    ]
  }
}
```

Nell'esempio a ogni turno si prende un legno, poi si sceglie: una moneta, rubarne 2 a chi ne ha almeno 2, proporre uno
scambio a chi ha del legno, o colpire qualcuno (al terzo colpo chi lo riceve segna una casella). Chi ha più monete di
tutti gli altri insieme segna una stella.

- `player` è una parola o un valore. Le parole: `next` (chi segue), `previous` (chi precede), `all_others` (tutti gli altri),
  `all` (tutti) e, solo nelle condizioni, `any_other` (almeno uno degli altri). Un valore è il posto al tavolo, da 0: un
  numero, un contatore, `{"picked": true}` (il giocatore scelto), `{"asker": true}` (chi ha chiesto).
- Nelle condizioni `player` va con `counter`, `compare`, `marked`, `token`, `card`, `payable`, `any`, `all`, `not`,
  `group_complete`, `group_open` e `min_marked`; con `all_others` e `all` devono valere per ognuno. Da soli non c'è nessun altro e la
  condizione non vale.
- Nei valori va con quelli che si leggono da un foglio (`counter`, `marked`, `available`, `stack`, `tokens`, `written`,
  `score`, `zone_count`, `total`…); con `all_others` e `all` è la somma.
- In `add` e `set` cambia il contatore degli altri (anche quelli per casella): `amount` si calcola per chi gioca, con `"all"`
  per ognuno sul suo foglio. Gli effetti del loro foglio non scattano: per quelli si usa `each`.
- `{"action": "each", "players": …, "do": […]}` fa le azioni sul foglio di quei giocatori (le stesse parole o un posto),
  come se le facessero loro: valori ed effetti sono i loro, e `{"asker": true}` è chi le ha fatte partire. Solo azioni che
  non aspettano; se devono scegliere qualcosa si usa `ask`.
- `{"action": "choose", "players": "all_others", "do": […]}` mostra un pulsante con il nome di ognuno (`"all"`: anche il
  proprio). `if` si guarda sul foglio di ognuno, con `{"asker": true}` = chi sceglie; `skip` è la scritta di un pulsante in
  più per non scegliere nessuno, con le azioni `skip_do`. Senza `skip`, se nessuno va bene la scelta si salta.
- Nei testi `{player:picked}` è il nome del giocatore scelto e `{player:asker}` quello di chi ha chiesto.

### Un giocatore fuori dalla partita

Chi finisce le vite, fallisce o viene catturato esce e gli altri continuano. Lo dice `out`, una voce del `flow`:

```json
{
  "players": {"min": 2, "max": 4},
  "counters": {"life": {"label": "Vita", "start": 5, "min": 0}},
  "flow": {
    "turn": [
      {"action": "choose", "players": "all_others", "text": "Chi colpisci?", "do": [{"action": "add", "counter": "life", "amount": -2, "player": {"picked": true}}]}
    ],
    "out": {"if": [{"type": "counter", "counter": "life", "max": 0}], "last_wins": true, "text": "è affondato"}
  }
}
```

- `if`: le condizioni guardate sul foglio di ognuno dopo ogni azione; appena valgono quel giocatore è fuori;
- `do` (facoltativo): le azioni sul suo foglio mentre esce (le carte negli scarti, le pedine tolte): solo quelle che non aspettano;
- `text` (facoltativo): la riga della cronologia, di base **è fuori dalla partita**;
- `last_wins` con `true`: quando ne resta uno la partita finisce e vince lui; se escono tutti insieme è pareggio;
- `score` con `true`: in classifica chi è fuori conta con i suoi punti; di base sta dopo gli altri, prima chi è uscito più tardi.

Chi è fuori non ha più turni, `ask` e `choose` con `players` lo saltano, e le parole di `player` (`next`, `all_others`, `all`…) e `rank` non lo contano.
Se esce durante il suo turno, le sue azioni si fermano. Se non resta nessuno la partita è persa per tutti. Il valore `{"players": "in"}` è
quanti sono ancora in gioco, e `{"out": true}` vale 1 per chi è fuori (con `player` si guarda un altro).

Nell'esempio ogni turno toglie 2 vite a qualcuno; chi arriva a 0 è affondato, e l'ultimo a galla vince.

### Pagare un costo

Un prezzo fatto di più cose (2 legni e 1 pietra), che a volte si può pagare in un altro modo (un jolly, tre monete per una pietra), si
scrive in `costs`, una voce delle regole come `counters`, con un nome. L'azione `pay` lo paga; la condizione `payable` dice se si può
pagare, per accendere un pulsante o una carta.

```json
{
  "counters": {
    "wood": {"label": "Legno", "start": 2}, "stone": {"label": "Pietra", "start": 1},
    "wild": {"label": "Jolly", "start": 1}, "coins": {"label": "Monete", "start": 3}, "sheds": {"label": "Capanne"}
  },
  "costs": {
    "shed": {
      "cost": {"wood": 2, "stone": 1},
      "swaps": [
        {"give": {"wild": 1}, "for": ["wood", "stone"]},
        {"label": "3 monete per 1 Pietra", "give": {"coins": 3}, "for": ["stone"], "max": 1}
      ]
    }
  },
  "flow": {"rounds": 5, "turn": [
    {"action": "add", "counter": "wood", "amount": 1},
    {"action": "choose", "options": [
      {"label": "Costruisci", "if": [{"type": "payable", "cost": "shed"}], "do": [
        {"action": "pay", "cost": "shed", "do": [{"action": "add", "counter": "sheds", "amount": 1}]}]},
      {"label": "Passa"}
    ]}
  ]}
}
```

Nell'esempio si costruisce pagando 2 legni e 1 pietra, e un jolly o 3 monete possono prendere il posto di un pezzo. Ciò che si può
pagare in un modo solo si paga da sé; dove c'è da scegliere compare un pulsante per ogni modo che lascia pagabile il resto.

Un costo ha:

- `cost`: che cosa si paga. O i contatori con quanti (`{"wood": 2}`), o un elenco di voci con `of` (contatori tra cui scegliere) e
  `amount`: `{"of": ["wood", "stone"], "amount": 3}` sono tre pezzi, legno o pietra. Le quantità possono essere valori, quindi anche il
  prezzo scritto sulla carta (`{"data": "price"}`) o una formula con gli sconti. Un contatore si spende fino al suo `min` (0 se non
  c'è); quelli per casella qui non valgono;
- `swaps` (facoltativo): i sostituti. Ognuno dà i contatori di `give` e copre `worth` pezzi (di base 1; quelli di troppo si
  perdono) di una voce di `cost` che si paga con uno dei contatori di `for`. Facoltativi `label` (la scritta del pulsante), `max` (quante volte per
  pagamento; obbligatorio senza `give`), `if` (vale solo allora) e `do` (altri effetti, ogni volta che si usa);
- `own_first` con `true`: finché le risorse chieste bastano si usano quelle, senza proporre i sostituti;
- `keep` (facoltativo): i contatori che basta avere e non calano, come una produzione. Ogni pezzo vale una volta sola per pagamento.

L'azione `pay` ha `cost` (il nome), `do` (le azioni, dopo aver pagato), `else` (le azioni se non si può pagare: non si spende
niente) e `skip` (la scritta di un pulsante per non pagare, che porta a `else`; dopo la prima spesa non c'è più).

```json
{"costs": {"mill": {
  "cost": [{"of": ["wood", "stone"], "amount": 3}, {"of": ["coins"], "amount": {"formula": "price"}}],
  "keep": ["wood", "stone"],
  "swaps": [{"label": "Compra dal vicino", "give": {"coins": 2}, "for": ["wood"], "max": {"counter": "wood", "player": "next"},
    "do": [{"action": "add", "counter": "coins", "amount": 2, "player": "next"}]}]
}}}
```

Nel secondo esempio servono tre pezzi tra legno e pietra, che restano a chi li ha, più le monete della formula `price`. Un legno
che manca si compra dal vicino per 2 monete, al massimo quanti ne ha lui, e le monete vanno a lui.

### Mani di carte

Una mano è un gruppo di carte che ha ogni giocatore e che gli altri non vedono (sanno solo che ci sono). Le carte sono
le voci di una tabella, di solito un mucchio. Le mani stanno in `hands`, accanto a `tables`. Per le carte vere, con
valore, seme e disegno, meglio un posto delle carte sul tavolo, con le stesse azioni (sezione **Carte in mano e draft**).

```json
{
  "tables": {"finds": {"label": "Scrigno", "draw": true, "scope": "shared", "rows": [
    {"label": "Moneta", "copies": 4, "do": [{"action": "add", "counter": "coins", "amount": 1}]},
    {"label": "Stella", "copies": 2, "do": [{"action": "mark_next", "group": "star"}]}
  ]}},
  "hands": {"hand": {"label": "Mano", "from": "finds", "max": 3}},
  "flow": {
    "players": "together",
    "setup": [{"action": "table", "table": "finds", "into": "hand"}, {"action": "table", "table": "finds", "into": "hand"}],
    "turn": [
      {"action": "play", "hand": "hand"},
      {"action": "pass_hand", "hand": "hand", "to": "next"}
    ]
  }
}
```

- `hands`: per ogni mano `label` (il nome), `from` (la tabella da cui vengono le carte) e `max` (facoltativo: le carte
  al massimo; con la mano piena non si pesca).
- `table` con `into`: la voce pescata va nella mano invece di fare subito le sue azioni. Nella cronologia gli altri
  leggono solo che chi gioca ha preso una carta.
- `play` aspetta che chi gioca scelga una carta della mano (un pulsante per carta): la carta lascia la mano e fa le sue
  azioni `do`. `discard` è uguale, ma senza azioni. Con la mano vuota si va avanti.
- `pass_hand` (solo con `players`: `"together"`): ognuno passa la mano a chi segue (`to`: `next`, di base) o a chi
  precede (`previous`), quando tutti ci sono arrivati. È il draft.

Nell'esempio, tutti insieme: all'inizio ognuno pesca due carte dallo scrigno comune; a ogni turno gioca una carta (una
moneta o una stella) e passa le altre a chi segue.

### Tessere

Le tessere si mettono una accanto all'altra su un tavolo che l'app disegna da sola: una griglia di caselle quadrate o
esagonali. Ogni tessera è un disegno ritagliato dal foglio (una sua casella): con le tessere si gioca sul tavolo e il
foglio serve solo a dare l'immagine delle tessere. I lati di due tessere vicine devono combaciare. Le tessere stanno
in `tiles`, accanto a `flow` (valgono solo con il `flow`); arrivano dalle voci di un mucchio (`tables`) in una mano
(`hands`) e si mettono con l'azione `lay`.

```json
{
  "counters": {"waste": {"label": "Scarti"}},
  "tiles": {
    "table": {"grid": "square", "columns": 7, "rows": 7},
    "list": [
      {"zone": "grid_c1_r1", "label": "Dritta", "sides": ["road", "grass", "road", "grass"], "parts": [[0, 2]]},
      {"zone": "grid_c2_r1", "label": "Curva", "sides": ["road", "road", "grass", "grass"], "parts": [[0, 1]]},
      {"zone": "grid_c3_r1", "label": "Pozzo", "sides": ["road", "grass", "grass", "grass"], "parts": [{"spots": [0], "tags": ["well"]}]}
    ]
  },
  "tables": {"bag": {"label": "Sacchetto", "draw": true, "rows": [
    {"tile": "grid_c1_r1", "copies": 4},
    {"tile": "grid_c2_r1", "copies": 4},
    {"tile": "grid_c3_r1", "copies": 2, "do": [{"action": "lift", "into": "spare", "skip": "Lascia così"}]}
  ]}},
  "hands": {"hand": {"label": "Mano", "from": "bag", "max": 2}, "spare": {"label": "Da parte", "from": "bag"}},
  "flow": {"players": "turns", "rounds": 5, "turn": [
    {"action": "table", "table": "bag", "into": "hand"},
    {"action": "table", "table": "bag", "into": "hand"},
    {"action": "repeat", "while": [{"type": "compare", "value": {"cards": "hand"}, "min": 1}], "do": [
      {"action": "lay", "hands": ["hand", "spare"], "apart": ["well"], "skip": "Scarta", "skip_do": [{"action": "add", "counter": "waste", "amount": 1}]}
    ]}
  ]},
  "scoring": [
    {"type": "value", "value": {"regions": "tiles", "closed": true}, "label": "Strada chiusa più lunga"},
    {"type": "value", "value": {"regions": "count", "closed": false, "times": -1}, "label": "Strade aperte"},
    {"type": "counter", "counter": "waste", "points": -1, "label": "Scarti"}
  ]
}
```

- `table`: il tavolo. `grid` è `square` (lati in ordine: sopra, destra, sotto, sinistra) o `hex` (esagoni con il lato
  piatto in alto; lati in senso orario da sopra: sopra, in alto a destra, in basso a destra, sotto, in basso a
  sinistra, in alto a sinistra); `columns` e `rows` dicono quante caselle ha.
- `list`: le tessere. `zone` è la casella del foglio con il disegno della tessera (per gli esagoni la casella va
  disegnata a esagono, con lo stesso verso del tavolo); `label` il nome per chi gioca.
- `sides`: che cosa c'è su ogni lato, con una parola a tua scelta (es. `road`), nell'ordine dei lati: due tessere vicine si
  possono toccare solo se i lati che si toccano hanno la stessa parola. Con `segments` (da 1 a 4, di base 1) ogni lato è diviso in pezzi e si scrive come
  un elenco di parole, in senso orario (es. `segments`: 2 e un lato `["grass", "road"]`): serve quando un disegno
  passa da una tessera all'altra su un angolo.
- `parts`: le parti del disegno che continuano sulle tessere vicine (es. una strada), come elenchi dei punti dei lati:
  il lato 0 è il punto 0, il lato 1 il punto 1… (con `segments` ogni lato ha più punti: lato × `segments` + pezzo).
  Una parte può essere `{"spots": [...], "tags": ["well"]}`: `tags` sono etichette della parte (es. un oggetto disegnato
  sopra). Le parti che si toccano tra tessere vicine formano una regione; una regione è chiusa quando nessuna sua parte
  arriva a un lato senza tessera accanto.
- Una voce di una tabella con `tile` (la `zone` di una tessera) è quella tessera; il nome, se manca `label`, è quello
  della tessera.
- `{"action": "lay", "hands": ["hand"]}` aspetta che chi gioca metta una tessera di quelle mani: tocca il pulsante della
  tessera (con una sola è già scelta), poi una casella che respira in giallo. La prima tessera va nella casella al
  centro; le altre accanto a una tessera già messa, dove tutti i lati che si toccano combaciano. La tessera provata ha il
  bordo ambra; toccandola ancora gira al modo successivo in cui ci sta, e due pulsanti con una freccia la girano in un
  verso o nell'altro (ci sono solo se cambia qualcosa); il pulsante (`button`, di base **Metti qui**) la mette e fa le azioni `do` della sua voce. Con `skip` un pulsante la toglie dalla mano senza metterla e fa `skip_do`;
  la cronologia dice **scarta …**, oppure la frase di `skip_log` (`""` = nessuna riga, per esempio quando `skip_do` ha la sua).
  Con le mani vuote l'azione si salta.
- `apart` (in `lay`): etichette di `tags` che non vanno mai nella stessa regione. Una tessera con quell'etichetta non si
  può mettere dove la sua parte si unirebbe a una regione che ce l'ha già. Una tessera senza l'etichetta può invece unire
  due regioni che ce l'hanno.
- `{"action": "lift", "into": "spare"}` aspetta che chi gioca tocchi una tessera del tavolo da riprendere: va nella mano
  `into`. Non si possono riprendere l'ultima tessera messa e quelle che dividerebbero il tavolo in due. Con `skip` un
  pulsante lascia stare.
- Il valore `{"regions": "tiles"}` sono le tessere della regione più grande; `{"regions": "count"}` quante regioni ci
  sono (con `except_largest`: `true` senza la più grande). `closed`: `true` guarda solo le regioni chiuse, `false` solo
  quelle aperte; `tag` solo quelle con almeno `at_least` parti (di base 1) con quell'etichetta.
- Il valore `{"cards": "hand"}` è quante carte (o tessere) ci sono nella mano.

Le voci di `lay` si possono anche raggruppare, per leggerle meglio: `where` (dove va: `conditions`, `anywhere`,
`replaced`, `apart`, `modes`, `cover`, `link`, `partial`, `door`, `tile_if`, `net`, `within`, `after`, `fits`), `how` (come si
mette: `turn`, `mirror`, `down`, `flip`, `seen`, `auto`, `quick`, `now`, `must`) e `then` (che cosa succede dopo: `do`, `into`,
`button`, `skip`, `skip_do`, `skip_log`). Es. `{"action": "lay", "hands": ["hand"], "where": {"apart": ["well"]}, "then":
{"skip": "Scarta"}}` è lo stesso di `{"action": "lay", "hands": ["hand"], "apart": ["well"], "skip": "Scarta"}`. Da dove
vengono le tessere (`hands`, `from`, `tiles`, `tag`) resta fuori dai gruppi; la stessa voce in un gruppo e fuori
è un errore.

Nell'esempio il tavolo è di 7 × 7 quadretti; a ogni turno si pescano due tessere dal sacchetto e si mettono, anche
quella messa da parte; il pozzo fa riprendere una tessera dal tavolo e due pozzi non vanno mai sulla stessa strada.
Ogni tessera della strada chiusa più lunga vale un punto, ogni strada aperta e ogni scarto ne tolgono uno.

### Carte sul tavolo

Mazzi, file di carte e pile di scarti stanno su un tavolo che l'app disegna da sola. Come con le tessere, si gioca sul
tavolo: il foglio serve solo a dare le immagini delle carte che ne hanno una, e le altre (come quelle di un mazzo da
gioco) le disegna l'app con valore e seme. Le carte stanno in `cards`, accanto a `flow` (valgono solo con il `flow`).
Con le tessere stanno insieme solo su un tavolo con `at` (**Tessere con le linee**).

```json
{
  "cards": {
    "table": {"columns": 8, "rows": 3, "places": [
      {"id": "stock", "at": [0.1, 0.1, 1.5, 2.2], "label": "Mazzo", "cards": {"tag": "job"}, "shuffle": true, "down": true},
      {"id": "row_1", "group": "row", "at": [1.8, 0.1, 1.5, 2.8], "label": "Lavori", "fan": 2, "total": true, "hide_empty": true},
      {"id": "row_2", "group": "row", "at": [3.4, 0.1, 1.5, 2.8], "fan": 2, "total": true, "hide_empty": true},
      {"id": "finished", "at": [6.4, 0.1, 1.5, 2.2], "label": "Finiti"}
    ]},
    "suits": {
      "sun": {"label": "Sole", "symbol": "star", "color": "#b5651d"},
      "moon": {"label": "Luna", "symbol": "circle", "color": "#2f4b7c"}
    },
    "list": [
      {"id": "fence", "label": "Staccionata", "value": 2, "suit": "sun", "tags": ["job"]},
      {"id": "roof", "label": "Tetto", "value": 4, "suit": "sun", "tags": ["job"]},
      {"id": "lamp", "label": "Lampada", "value": 3, "suit": "moon", "tags": ["job"]},
      {"id": "barn", "label": "Fienile", "value": 1, "text": "F", "suit": "moon", "tags": ["job", "big"], "tuck": 1}
    ]
  },
  "flow": {
    "players": "turns",
    "rounds": 8,
    "dice": {"white": {"count": 3, "label": "Dadi"}},
    "turn": [
      {"action": "deal", "from": "stock", "to": {"groups": ["row"], "if": [{"type": "card", "empty": true}]}},
      {"action": "roll", "dice": "white"},
      {"action": "assign", "dice": "white", "skip": "Basta così", "to": [
        {"groups": ["row"], "mark": false, "conditions": [{"type": "card", "empty": false}], "do": [
          {"action": "if", "if": [{"type": "compare", "value": {"die": "white", "plus": {"stack": "touched", "times": -1}}, "min": 0}],
            "then": [{"action": "move_cards", "from": "touched", "to": "finished"}],
            "else": [{"action": "move_cards", "from": "touched", "to": "stock", "put": "back"}]}
        ]},
        {"label": "Un dado via: +1 a un altro", "dice": 2, "do": [
          {"action": "return_die", "dice": "white", "which": 2, "value": {"die": "white", "plus": 1}}
        ]}
      ]}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "finished", "read": "count"}, "label": "Lavori finiti"}]
}
```

- `table`: il tavolo, di `columns` × `rows` caselle (al massimo 40 × 40), serve a dire dove stanno i posti.
- `places`: i posti delle carte (al massimo 200). `id` è il nome; `at` dove sta (`[x, y, larghezza, altezza]` in caselle del tavolo,
  anche con la virgola); `label` la scritta quando è vuoto e, in **Cosa è successo**, il nome del posto (con il numero, se altri posti del gruppo
  hanno la stessa scritta). I posti sono le caselle del gioco: condizioni, tocchi e
  contatori li nominano come quelle del foglio, per nome o per `group` (senza, il gruppo ha il nome del posto). I posti
  dello stesso gruppo sono in fila, ognuno collegato al successivo (per la condizione `distance`).
- `links` (in `table`, facoltativo): come si collegano i posti. `"row"` (di base): quelli dello stesso gruppo in fila.
  `"sides"`: quelli dello stesso gruppo che si toccano con un lato, come le caselle di una mappa (per `around`,
  `distance` e `path`), per esempio un gruppo di posti da 1 × 1 messi a griglia. Oppure un elenco di coppie di posti,
  come i `links` del foglio (pagina **Il file del gioco e il foglio**, **Collegamenti**), anche tra gruppi diversi: per
  una mappa disegnata su una carta, con un posto sopra ogni sua casella, o per collegare il primo posto di una fila a
  metà di un'altra. Es. `"links": [["field_1", "field_2"], ["field_2", "field_5"]]`. Un gruppo con un suo posto
  nell'elenco non è più in fila: valgono solo i collegamenti scritti; gli altri gruppi restano in fila.
- `blocks` (in `table`, facoltativo): il tavolo diviso in pezzi che l'app può spostare. Sul telefono in verticale li mette uno sotto
  l'altro, su uno schermo largo uno accanto all'altro, così carte e scritte si vedono più grandi. Senza, il tavolo resta sempre come lo
  dice `at`. Da 1 a 8 blocchi, nell'ordine in cui si leggono: l'app non lo cambia mai. Ogni posto sta in un solo blocco (quelli
  `hidden` non servono). Un blocco ha:
  - `places` (elenco di posti) o `groups` (elenco di gruppi), anche insieme. Dentro il blocco niente si sposta: una mappa con i posti
    sopra resta intera. Con le tessere, il gruppo `table` è il loro tavolo;
  - oppure `blocks`: altri blocchi, che restano sempre vicini tra loro;
  - `wrap`: `true` = una fila di posti uguali, che può andare a capo. Mettilo a ogni fila così, anche di tre o quattro posti: l'app la
    dispone in riga o in colonna, dove c'è spazio;
  - `grow` (da 1 a 3): quante volte il blocco può ingrandirsi dove avanza spazio, prima degli altri. Serve per le carte piccole. Senza,
    cresce un poco dove resta ancora posto. Un posto quasi sempre vuoto conviene piccolo, in fila con altri: il suo spazio resta libero.
  Es. la mappa, poi l'offerta con il suo mazzo, poi la mano:
  `"blocks": [{"places": ["map"], "groups": ["spot"]}, {"blocks": [{"groups": ["offer"]}, {"places": ["stock"]}]}, {"groups": ["hand"], "wrap": true, "grow": 2}]`.
  Metti nello stesso blocco ciò che si guarda insieme: un mazzo con i suoi scarti, un nemico con la sua vita. L'app cambia la
  disposizione solo se le cose diventano molto più grandi.
- `cards` di un posto: le carte che ci stanno all'inizio, dalla prima in alto: un elenco di `id`, o `{"tag": "job"}`
  per tutte quelle con quell'etichetta. `shuffle`: `true` = mescolate.
- L'aspetto di un posto: `down`: `true` = carte coperte (si vede il dorso e quante sono); `fan`: di quante carte si vede
  almeno il bordo, di base una; `total`: `true` = con più carte si legge la somma dei valori; `counted`: `true` = si legge
  quante carte ci sono; `private`: `true` = gli altri ne vedono solo il dorso; `hide_empty`: `true` = il
  posto vuoto non si disegna; `hidden`: `true` = non si vede mai (la scatola delle carte fuori dal gioco, `at` non serve); `spread`: `true` = le carte stanno una accanto all'altra lungo il lato più lungo del posto, tutte intere (per esempio i pochi dadi e segnalini messi in un punto, o una mano). `refill`: un altro posto, che rifà questo quando non ha più carte abbastanza (sezione **Carte in mano e draft**).
- `suits`: i semi. `label` è il nome, `color` il colore, `symbol` il disegno: `spade`, `heart`, `club`, `diamond`,
  `star`, `circle`, `square` o `triangle`.
- `list`: le carte (al massimo 1000). `id` e `label` sono i nomi; `value` il valore nei conti; `text` ciò che c'è scritto
  (di base il valore); `suit` il seme; `tags` delle etichette a piacere; `zone` la casella del foglio con il suo disegno, se
  ne ha uno; `tuck` quante carte si porta sotto quando `deal` la distribuisce (nessuna, se nel mazzo non ce ne sono
  abbastanza); `data` altri numeri fissi della carta, es. `{"cost": 3, "power": 2}`, letti con
  `{"data": "cost", "card": <posto>}` (pagina **Quando si segna una casella**, sezione **Valori e contatori**; una faccia aggiunge o cambia i suoi).
  Anche un posto può avere `data`, come le caselle.

Le azioni delle carte si fanno da sole:

- `{"action": "deal", "from": "stock", "to": {"groups": ["row"]}}`: una carta in ogni posto vuoto della scelta, in ordine.
- `{"action": "move_cards", "from": {"groups": ["row"]}, "to": "finished"}`: sposta le carte, tutte o quante ne dice `count`; con
  `card`, `tag` o `suit` solo quelle così. `take` dice da che parte si prendono e `put` dove si mettono: `front`
  (davanti, di base) o `back` (in fondo).
- `{"action": "swap_cards", "places": {"groups": ["row"]}}`: scambia le carte dei primi due posti della scelta; con
  `"what": "front"` solo quelle davanti.
- `{"action": "line_up", "places": {"groups": ["row"]}}`: toglie i buchi spostando le pile verso il primo posto; con `order` le
  riordina per valore, `high` dal più alto o `low` dal più basso (`keep`, di base, lascia l'ordine).
- `{"action": "shuffle_cards", "place": "stock"}`: mescola un posto.
- `player` in `deal` e `move_cards`: le carte vanno nei posti di un altro giocatore (le sue carte `private`, come una
  mano): `next`, `previous` o un valore, il posto al tavolo da 0. Per esempio `{"action": "deal", "from": "stock", "to":
  {"groups": ["hand"], "if": [{"type": "card", "empty": true}], "count": 1}, "player": {"counter": "turn_of"}}` dà una carta
  a chi siede al posto del contatore `turn_of`; con un `repeat` che fa crescere il contatore si danno carte a turno a
  tutti, saltando chi ha la mano piena.

Posti e scelte si scrivono come per i contatori (pagina **Effetti, azioni e poteri**, **Posti e scelte di caselle**):
`"touched"` è il posto appena toccato.

- La condizione `{"type": "card"}` guarda la carta davanti al posto: quello che si sta per toccare, o `place`. `card`
  (uno o più `id`), `suit` (uno o più semi) e `tag` dicono com'è; `"empty": true` che il posto è vuoto, `false` che
  non lo è.
- Il valore `{"stack": {"groups": ["row"]}}` legge le pile. `read`: `sum` (la somma dei valori, di base), `count` (quante carte),
  `front` (il valore della carta davanti), `lowest` e `highest` (la somma più bassa e più alta tra le pile), `piles`
  (quante pile hanno carte), `best` (il valore più alto di una carta sola), `suits` (quanti semi diversi ci sono tra tutte le carte; quelle senza seme non contano). Con `tag` o `suit` conta solo le carte così;
  con `player` (`next`, `previous` o il posto al tavolo) guarda le pile di chi segue, di chi precede o di chi siede lì.

Nell'esempio ogni turno riempie i due posti dei lavori e tira tre dadi: un dado grande almeno quanto la pila la finisce,
uno più piccolo la rimanda in fondo al mazzo. Il fienile si porta sotto un'altra carta, quindi la sua pila vale la somma
delle due. Con due dadi se ne butta uno e l'altro torna da usare, più alto di uno.

### Carte che si girano

Una carta con due lati, o da capovolgere, ha le sue `faces`: ogni faccia dice solo ciò che cambia, il resto è quello
della carta. Una carta può anche portare con sé le azioni che fa fare, invece di scriverle tutte nel turno. Vale per le
carte del paragrafo prima, **Carte sul tavolo**.

```json
{
  "cards": {
    "table": {"columns": 7, "rows": 3, "places": [
      {"id": "street_1", "group": "street", "at": [0.1, 0.1, 2.1, 2.8], "cards": ["gate"]},
      {"id": "street_2", "group": "street", "at": [2.4, 0.1, 2.1, 2.8], "cards": ["well"]},
      {"id": "street_3", "group": "street", "at": [4.7, 0.1, 2.1, 2.8], "cards": ["tower"]}
    ]},
    "list": [
      {"id": "gate", "faces": {
        "day": {"label": "Cancello", "value": 5, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 1}]}},
        "night": {"label": "Cancello di notte", "value": 9, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 3}]}}
      }},
      {"id": "well", "faces": {
        "day": {"label": "Pozzo", "value": 6, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 2}]}},
        "night": {"label": "Pozzo di notte", "value": 8}
      }},
      {"id": "tower", "label": "Torre", "value": 10, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 4}]}}
    ]
  },
  "counters": {"coins": {"label": "Monete"}},
  "flow": {
    "players": "turns",
    "rounds": 6,
    "dice": {"white": {"count": 2, "label": "Dadi"}},
    "turn": [
      {"action": "roll", "dice": "white"},
      {"action": "assign", "dice": "white", "count": 1, "hide": true, "skip": "Va bene così", "to": [
        {"label": "Ritira questo dado", "do": [{"action": "roll", "dice": "white", "place": {"die": "white", "read": "place"}, "auto": true}]}
      ]},
      {"action": "touch", "groups": ["street"], "mark": false, "text": "Quale posto visiti?", "do": [
        {"action": "if", "if": [{"type": "compare", "value": {"dice": "white", "read": "sum", "plus": {"stack": "touched", "times": -1}}, "min": 0}],
          "then": [{"action": "run", "card": "touched", "part": "visit"}]},
        {"action": "turn_cards", "places": "touched"}
      ]}
    ]
  },
  "scoring": [{"type": "counter", "counter": "coins", "points": 1}]
}
```

- `faces` (al massimo 12): le facce, ognuna con un nome a piacere (qui `day` e `night`). Ognuna può avere `label`,
  `value`, `text`, `suit`, `tags`, `zone` (il suo disegno sul foglio) e `do` suoi. All'inizio si vede la prima.
- `{"action": "turn_cards", "places": "touched"}`: gira le carte sulla faccia dopo (dopo l'ultima torna la prima); con
  `"face": "night"` proprio su quella, e le carte che non l'hanno restano come sono. Con `"what": "front"` gira solo la
  carta davanti. Girando si vede qualcosa di nuovo, quindi la mossa non si annulla; con `"known": true` sì (chi gioca
  conosce già l'altro lato, per esempio perché le carte si possono guardare quando si vuole).
- `turn_cards` con `"tile": <posto>` al posto di `places` (con le tessere, se una faccia ha la `zone` di una tessera):
  gira la carta di cui si vede la tessera in quel posto del tavolo (la prima carta con quel disegno, nell'ordine dei
  posti) e cambia la tessera con quella della faccia nuova, nello stesso posto. Es. `{"action": "turn_cards", "tile":
  "touched", "face": "ripe", "known": true}`: la tessera toccata si gira sul lato `ripe`.
- La condizione `{"type": "card", "face": "night"}` vale se la carta davanti mostra quella faccia. `card` riconosce la
  carta comunque sia girata.
- `do`, nella carta o in una faccia: le azioni che porta con sé, ognuna con un nome (qui `visit`), con le stesse azioni
  di `turn`. Le fa partire `{"action": "run", "card": "touched", "part": "visit"}` con la carta davanti a quel posto; se
  la carta non ha quel nome non succede niente.
- Nei testi `{card:street_1}` diventa il nome della carta davanti al posto `street_1`, e `{card:touched}` quello della carta
  davanti al posto appena toccato (anche nel `log` del tocco).

Nell'esempio si tirano due dadi, se ne può ritirare uno, poi si visita un posto: se la somma arriva al suo valore la
carta dà le sue monete. Dopo la visita la carta si gira: di notte il cancello rende di più ma chiede un tiro più alto, il
pozzo non dà niente e la torre, che ha una faccia sola, resta com'è.

### Carte in mano e draft

Una mano di carte vere (con valore, seme, disegno e azioni) è un posto delle carte sul tavolo, uno per giocatore: le
carte ci arrivano con `deal` o `move_cards`, quante se ne vuole, e con `spread` si vedono tutte, una accanto all'altra,
sempre più piccole quando sono tante; con `private` gli altri ne vedono solo il dorso. Le azioni delle mani della sezione
**Mani di carte** valgono anche qui, con `place` al posto di `hand`. È il modo da preferire per le carte: le mani di
quella sezione restano per le voci delle tabelle e per le tessere.

```json
{
  "cards": {
    "table": {"columns": 8, "rows": 4, "places": [
      {"id": "deck", "at": [0.1, 0.1, 1.5, 1.8], "label": "Mazzo", "cards": {"tag": "seed"}, "shuffle": true, "down": true, "refill": "used"},
      {"id": "hand", "at": [1.8, 0.1, 6, 1.8], "label": "Mano", "spread": true, "private": true},
      {"id": "garden", "at": [1.8, 2.1, 4, 1.8], "label": "Orto", "fan": 3, "total": true},
      {"id": "used", "at": [6.3, 2.1, 1.5, 1.8], "label": "Usate"}
    ]},
    "list": [
      {"id": "bean_1", "label": "Fagiolo", "value": 1, "tags": ["seed"], "do": {"play": [{"action": "add", "counter": "food", "amount": 1}]}},
      {"id": "bean_2", "label": "Fagiolo", "value": 1, "tags": ["seed"], "do": {"play": [{"action": "add", "counter": "food", "amount": 1}]}},
      {"id": "pea", "label": "Pisello", "value": 2, "tags": ["seed"]},
      {"id": "corn", "label": "Mais", "value": 3, "tags": ["seed"], "do": {"play": [{"action": "add", "counter": "food", "amount": 2}]}},
      {"id": "leek", "label": "Porro", "value": 2, "tags": ["seed"]}
    ]
  },
  "counters": {"food": {"label": "Cibo"}},
  "flow": {
    "players": "together",
    "rounds": 3,
    "setup": [{"action": "move_cards", "from": "deck", "to": "hand", "count": 3}],
    "turn": [
      {"action": "play", "place": "hand", "to": "garden", "part": "play", "log": "semina {label}"},
      {"action": "pass_hand", "place": "hand", "to": "next"},
      {"action": "move_cards", "from": "deck", "to": "hand", "count": 1}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "garden"}, "label": "Orto"}, {"type": "counter", "counter": "food", "points": 1}]
}
```

- `{"action": "play", "place": "hand", "to": "garden"}` aspetta che chi gioca scelga una carta del posto `place` (un
  pulsante per carta, con il suo nome): la carta va davanti al posto `to` e, con `part`, fa le azioni di quel nome che
  porta con sé (`do` della carta, sezione **Carte che si girano**; una carta che non le ha non fa niente). Con `tag` o
  `suit` si sceglie solo tra le carte così. `discard` è uguale, senza `part`. Se nel posto non c'è niente da scegliere si
  va avanti. Nei testi `{label}` è il nome della carta scelta.
- `{"action": "pass_hand", "place": "hand"}` (solo con `players`: `"together"`): quando tutti ci sono arrivati, le carte
  di quel posto passano allo stesso posto di chi segue (`to`: `next`, di base) o di chi precede (`previous`). Le carte
  che arrivano non si conoscevano: dopo il passaggio **Annulla** non torna indietro.
- `refill` di un posto (il nome di un altro posto): quando si prendono carte da un posto che non ne ha abbastanza
  (`deal`, o `move_cards` con `count`), prima le carte di `refill` vengono mescolate e messe sotto a quelle che restano.
  Così un mazzo finito si rifà con gli scarti.

Nell'esempio, tutti insieme: all'inizio ognuno prende tre carte dal suo mazzo; a ogni turno ne semina una nell'orto (il
fagiolo e il mais danno anche cibo), passa le altre a chi segue e ne pesca una. L'orto vale la somma delle sue carte.

### Scegliere le carte da ciò che sono

Comprare ciò che ci si può permettere, rispondere allo stesso seme, cercare nel mazzo una carta di un certo tipo, contare
i simboli delle carte rivelate: le azioni e i valori delle carte possono guardare una carta per volta e prendere solo
quelle che vanno bene.

```json
{
  "cards": {
    "table": {"columns": 9, "rows": 5, "places": [
      {"id": "nursery", "at": [0.1, 0.1, 1.5, 2], "label": "Vivaio", "cards": {"tag": "plant"}, "shuffle": true, "down": true, "shared": true},
      {"id": "bench_1", "group": "bench", "at": [1.8, 0.1, 1.5, 2], "label": "Banco", "shared": true},
      {"id": "bench_2", "group": "bench", "at": [3.4, 0.1, 1.5, 2], "shared": true},
      {"id": "bench_3", "group": "bench", "at": [5, 0.1, 1.5, 2], "shared": true},
      {"id": "mine", "at": [0.1, 2.5, 8, 2], "label": "Le mie piante", "spread": true}
    ]},
    "list": [
      {"id": "fern", "copies": 6, "label": "Felce", "tags": ["plant", "shade"], "data": {"cost": 1, "water": 2}},
      {"id": "cactus", "copies": 4, "label": "Cactus", "tags": ["plant"], "data": {"cost": 2, "water": 0}},
      {"id": "palm", "copies": 3, "label": "Palma", "tags": ["plant", "tall"], "data": {"cost": 4, "water": 3},
        "do": {"bought": [{"action": "add", "counter": "coins", "amount": 1}]}}
    ]
  },
  "counters": {"coins": {"label": "Monete", "min": 0}},
  "flow": {
    "rounds": 6,
    "turn": [
      {"action": "deal", "from": "nursery", "to": {"groups": ["bench"]}, "log": ""},
      {"action": "add", "counter": "coins", "amount": 2},
      {"action": "play", "place": {"groups": ["bench"]}, "to": "mine", "part": "bought", "text": "Quale pianta compri?",
        "note": "Costa {data:cost}", "log": "compra la pianta {label} per {data:cost}", "skip": "Non compro",
        "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"data": "cost"}}],
        "do": [{"action": "add", "counter": "coins", "amount": {"data": "cost", "times": -1}}]}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "mine", "data": "water", "if": [{"type": "card", "tag": "tall"}]}, "label": "Acqua delle piante alte"},
    {"type": "value", "value": {"stack": "mine", "read": "count"}, "label": "Piante"}]
}
```

Nell'esempio a ogni turno si riempie il banco, si prendono due monete e si compra una pianta che si può pagare (il
pulsante dice quanto costa). La palma rende subito una moneta.

- `if` è un elenco di condizioni guardate su ogni carta: dentro, `"here"` è quella carta. `{"data": "cost"}` è il suo
  dato (come `{"data": "cost", "card": "here"}`) e `{"type": "card", "tag": "tall"}` guarda com'è. Il resto è di chi
  gioca: contatori, sconti (`{"data": "cost", "plus": {"counter": "discount", "times": -1}}`), altre carte. `if` vale in
  `play`, `discard`, `move_cards`, nel valore `stack` e in `each` con `cards`, insieme a `tag` e `suit`.
- In `play` e `discard` il posto `place` può essere una scelta di più posti (`{"groups": ["bench"]}`), anche `shared`, o un
  mazzo in cui cercare. C'è un pulsante per ogni carta che va bene; di copie uguali nello stesso posto uno solo. Se
  nessuna va bene si va avanti.
- `note` è la riga più piccola sotto il nome della carta; `{data:cost}` nei testi diventa il dato della carta. `skip` è la
  scritta di un pulsante per non scegliere, con le azioni `skip_do`.
- `to` è il posto dove va la carta, anche di un altro giocatore con `player`; in `play` può mancare: la carta resta dov'è.
  Prima si fa `part`, poi le azioni `do`. Lì `"here"` è ancora la carta scelta, ovunque sia finita: per spostarla di nuovo
  `{"action": "move_cards", "from": "here", "to": "discard", "card": "here"}`. Anche chi risponde a un `ask` fatto lì la
  conosce.
- `{"action": "each", "cards": "mine", "do": […]}` fa le azioni una volta per ogni carta del posto (o dei posti) che va bene;
  `{"action": "run", "card": "here", "part": "…"}` fa quelle che la carta porta con sé.
- `data` in `stack` legge quel dato al posto del valore: `{"stack": "mine", "data": "water"}` è la somma dell'acqua, con
  `"read": "best"` la più alta.
- `copies` di una carta: quante ce ne sono, tutte uguali. Negli elenchi dei posti e in `card` il suo `id` vuol dire tutte;
  dalla seconda in poi si chiamano `fern#2`, `fern#3`…

### Carte che valgono finché sono in gioco

Uno sconto finché si ha una carta, una moneta ogni volta che si costruisce, un tributo quando costruisce un altro, un
evento che cambia le regole per tutti finché è scoperto: queste carte non fanno qualcosa quando si giocano, ma finché
stanno in un certo posto. Il posto lo dice `active`; la carta dice che cosa cambia con `changes` e a che cosa reagisce con
`effects`.

```json
{
  "players": {"min": 1, "max": 4},
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "sky", "at": [0.1, 0.1, 1.5, 2], "label": "Cielo", "cards": {"tag": "weather"}, "shuffle": true, "shared": true, "active": "front"},
      {"id": "depot", "at": [1.8, 0.1, 1.5, 2], "label": "Deposito", "cards": {"tag": "building"}, "shuffle": true, "down": true, "shared": true},
      {"id": "lot_1", "group": "lot", "at": [3.5, 0.1, 1.5, 2], "label": "Cantieri", "shared": true},
      {"id": "lot_2", "group": "lot", "at": [5.1, 0.1, 1.5, 2], "shared": true},
      {"id": "lot_3", "group": "lot", "at": [6.7, 0.1, 1.5, 2], "shared": true},
      {"id": "sky_used", "at": [0, 0, 1, 1], "hidden": true, "shared": true},
      {"id": "street", "at": [0.1, 2.5, 8.5, 2], "label": "La mia via", "spread": true, "active": true}
    ]},
    "list": [
      {"id": "sun", "label": "Sole", "tags": ["weather"], "copies": 3},
      {"id": "rain", "label": "Pioggia", "tags": ["weather"], "copies": 2, "changes": {"price": 1}},
      {"id": "saw", "label": "Segheria", "tags": ["building", "wood"], "copies": 4, "data": {"cost": 2},
        "changes": {"price": {"amount": -1, "if": [{"type": "card", "tag": "wood"}]}}},
      {"id": "house", "label": "Casa", "tags": ["building", "wood"], "copies": 6, "data": {"cost": 3, "beauty": 2}},
      {"id": "market", "label": "Mercato", "tags": ["building"], "copies": 3, "data": {"cost": 4, "beauty": 1},
        "effects": [{"when": "signal", "signal": "built", "do": [{"action": "add", "counter": "coins", "amount": 1}]}]},
      {"id": "toll", "label": "Dogana", "tags": ["building"], "copies": 2, "data": {"cost": 3, "beauty": 1},
        "effects": [{"when": "signal", "signal": "built", "who": "all_others", "do": [{"action": "add", "counter": "coins", "amount": 1}]}]}
    ]
  },
  "counters": {"coins": {"label": "Monete", "min": 0, "start": 3}},
  "formulas": {"price": {"data": "cost", "min": 1}},
  "flow": {
    "rounds": 6,
    "turn": [
      {"action": "deal", "from": "depot", "to": {"groups": ["lot"]}, "log": ""},
      {"action": "add", "counter": "coins", "amount": 2},
      {"action": "play", "place": {"groups": ["lot"]}, "to": "street", "text": "Che cosa costruisci?", "note": "Costa {formula:price}",
        "log": "costruisce la carta {label}", "skip": "Non costruisco",
        "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"formula": "price"}}],
        "do": [
          {"action": "add", "counter": "coins", "amount": {"formula": "price", "times": -1}},
          {"action": "signal", "signal": "built"}
        ]},
      {"action": "move_cards", "from": "sky", "to": "sky_used", "count": 1}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "street", "data": "beauty"}, "label": "Bellezza della via"}]
}
```

Nell'esempio una costruzione costa `price`: il suo `cost`, almeno 1. La **Segheria** toglie 1 al prezzo delle carte di
legno di chi ce l'ha, la **Pioggia** lo alza di 1 a tutti finché è la carta davanti del **Cielo**. Chi ha un **Mercato**
prende una moneta quando costruisce, chi ha una **Dogana** quando costruisce un altro.

- `active` di un posto: con `true` valgono tutte le carte che ci stanno, con `"front"` solo quella davanti. Un posto di
  ognuno riguarda chi ce l'ha, un posto `shared` riguarda tutti. Appena la carta va via non vale più.
- `changes` di una carta: `{"<formula>": …}`. La formula sta in `formulas` (pagina **Quando si segna una casella**,
  **Valori e contatori**); la quantità è un numero, un valore, `{"amount": …, "if": […]}` se vale solo a certe condizioni, o un
  elenco di queste. In `if` la carta `"here"` è quella di cui si chiede il prezzo, non quella che lo cambia.
- `effects` di una carta: scritti come gli effetti del gioco (pagina **Effetti, azioni e poteri**), con `when`, `if` e `do`:
  un contatore che cambia, una casella segnata, un round che comincia, un segnale.
- L'azione `signal` dice a tutte le carte e a tutti gli effetti che è successo qualcosa a cui il gioco dà un nome
  (`"signal": "built"`); la sentono gli effetti con `"when": "signal"` e lo stesso nome. Va messa nel punto del turno in cui
  succede: nel `do` di `play` gli effetti sanno anche qual è la carta giocata (`{"type": "card", "place": "here", …}`).
- `who`, in un effetto o in una voce di `changes`, dice di chi: senza, di chi ha la carta; con `"all_others"` degli altri (qui
  la **Dogana**); con `"all"` di tutti. Le azioni le fa sempre chi ha la carta, sul suo foglio; `{"asker": true}` è il posto
  di chi ha fatto scattare l'effetto. In una partita tutti insieme `who` negli effetti non vale.
- `"this"` è la carta che porta l'effetto: per esempio `{"action": "move_cards", "card": "this", "from": "this", "to":
  "discard"}` la scarta dopo che ha fatto il suo, e `{"data": "power", "card": "this"}` legge un suo dato. Vale anche nelle
  azioni che una carta porta con sé in `do`.
- Gli effetti si fanno da soli e subito, quindi non possono far scegliere. Per una reazione con una scelta, nel punto del
  turno in cui serve si guardano le carte una per una: `{"action": "each", "cards": "street", "do": [{"action": "run", "card":
  "here", "part": "after_building"}]}`; per far rispondere gli altri, lo stesso dentro un `ask`.
- Le facce di una carta possono avere ognuna i suoi `effects` e `changes`, che prendono il posto di quelli della carta.

### Tessere con le linee

Strade, canali, tubi, binari: tessere su cui una linea va da un lato all'altro e che si allungano una dopo l'altra fino a
delle fermate. Si scrivono in `tiles` come le altre (sopra, **Tessere**), ma al posto di `sides` hanno `tracks` o `stop`,
non passano da una mano e possono prendere il posto di una tessera già messa. Il motore sa dove arriva ogni linea e
trova da solo i percorsi che valgono di più.

```json
{
  "counters": {
    "flag": {"label": "Bandierine", "scope": "zone", "shared": true, "show": {"look": "star", "color": "#2f4b7c", "area": [0.3, 0.3, 0.4, 0.4]}},
    "water": {"label": "Acqua"},
    "flowing": {"scope": "shared"},
    "lead": {"scope": "shared", "start": -1}
  },
  "cards": {
    "table": {"columns": 8, "rows": 5, "places": [
      {"id": "shop", "at": [6.2, 0.2, 1.6, 2.2], "label": "Pompe", "cards": ["big", "medium", "small"], "counted": true, "shared": true},
      {"id": "mine", "at": [6.2, 2.6, 1.6, 2.2], "label": "Tue", "private": true, "total": true}
    ]},
    "list": [
      {"id": "small", "label": "Pompa piccola", "value": 2, "tags": ["pump"]},
      {"id": "medium", "label": "Pompa media", "value": 2, "tags": ["pump"]},
      {"id": "big", "label": "Pompa grande", "value": 3, "tags": ["pump"]}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 6, "rows": 5, "at": [0, 0, 6, 5], "colors": ["#e3ecd2", "#cfdcb8"]},
    "shared": true,
    "nets": ["flag"],
    "list": [
      {"zone": "grid_c1_r1", "label": "Canale dritto", "tracks": [[0, 2]], "copies": 8},
      {"zone": "grid_c2_r1", "label": "Canale curvo", "tracks": [[0, 1]], "copies": 8},
      {"zone": "grid_c3_r1", "label": "Fontana", "stop": {"sides": [0, 2], "points": 10, "slots": 1}, "copies": 6, "tags": ["well"]},
      {"zone": "grid_c4_r1", "label": "Fontana grande", "stop": {"sides": [0, 1, 2], "points": 30, "slots": 2}, "copies": 2, "over": ["grid_c3_r1"], "tags": ["well"]}
    ]
  },
  "flow": {"players": "turns", "rounds": 8, "next": {"counter": "lead"}, "turn": [
    {"action": "if", "if": [{"type": "compare", "value": {"written": "flag"}, "max": 0}], "then": [
      {"action": "lay", "tiles": ["grid_c3_r1"], "button": "Comincia qui", "do": [{"action": "set", "counter": "flag", "amount": 1}]}
    ]},
    {"action": "lay", "tiles": ["grid_c1_r1", "grid_c2_r1", "grid_c3_r1", "grid_c4_r1"], "net": "flag", "within": 3, "skip": "Niente canale", "do": [
      {"action": "lay", "tiles": ["grid_c1_r1", "grid_c2_r1", "grid_c3_r1"], "net": "flag", "after": true, "skip": "Basta canali"}
    ]},
    {"action": "touch", "groups": ["table"], "mark": false, "skip": "Niente bandierina", "conditions": [
      {"type": "tile", "tag": "well"}, {"type": "counter", "counter": "flag", "max": 0}, {"type": "linked", "net": "flag", "free": 1}
    ], "do": [{"action": "set", "counter": "flag", "amount": 1}]},
    {"action": "move_cards", "from": "shop", "to": "mine", "count": 1},
    {"action": "routes", "net": "flag", "runs": {"cards": "mine"}, "counter": "flowing"},
    {"action": "add", "counter": "water", "amount": {"counter": "flowing"}},
    {"action": "set", "counter": "lead", "amount": -1},
    {"action": "if", "if": [{"type": "counter", "counter": "flowing", "min": 60}, {"type": "compare", "value": {"stack": "mine", "read": "best", "tag": "pump"}, "min": 3}], "then": [{"action": "set", "counter": "lead", "amount": {"seat": true}}]}
  ]},
  "scoring": [{"type": "counter", "counter": "water", "points": 1, "label": "Acqua"}]
}
```

Le tessere:

- `tracks`: le linee, ognuna con i due lati che unisce (numerati come in `sides`, con la tessera dritta): `[[0, 2]]` va da
  sopra a sotto, `[[0, 2], [1, 3]]` sono due linee che si incrociano senza toccarsi.
- `stop` (al posto di `tracks`): una fermata in mezzo alla tessera, con una linea verso ogni lato di `sides`. `points` è
  quanto vale per chi ci passa; `slots` quanti segnalini ci stanno (di base 0); con `end`: `false` un percorso ci passa
  ma non può cominciare né finire lì.
- `copies`: quante ce ne sono in tutto; senza, non finiscono mai.
- `over`: la tessera va solo al posto di una di queste (le loro `zone`). Le linee che c'erano devono restare, e la tessera tolta
  torna tra quelle da usare.
- `on`: le condizioni sulla casella dove si può mettere (es. `[{"type": "counter", "counter": "soil", "min": 1}]`).
- `tags`: etichette a piacere, per la condizione `tile`.

Una linea non può finire fuori dal tavolo, e due linee che si incontrano su un lato si uniscono. Due tessere vicine non
devono per forza combaciare.

Le reti: in `nets` si elencano dei contatori per casella (pagina **Effetti, azioni e poteri**, **Contatori per casella**).
Una casella con il contatore ad almeno 1 ha un segnalino di quella rete; la rete è tutto ciò che si raggiunge da lì
seguendo le linee. Oltre una fermata con tutti i posti (`slots`) occupati da segnalini di altre reti non si passa: ci si
può solo arrivare.

Il tavolo:

- `at` (in `table` di `tiles`): `[x, y, larghezza, altezza]`, dove sta la griglia quando ci sono anche delle carte. Solo con
  `at` le tessere e le carte (`cards`) stanno insieme, su un tavolo solo.
- `colors`: due colori per le caselle, alternati come su una scacchiera.
- `label` (nel `table` di `tiles`): il nome delle caselle del tavolo per chi gioca, come in **Cosa è successo** (**Orto, riga 2,
  colonna 3**); senza, **Tavolo**.
- `shared`: `true` = la stessa cosa per tutti i giocatori, solo a turno. Vale per le tessere (in `tiles`), per un posto
  delle carte e per un contatore per casella. Senza, ognuno ha il suo tavolo.
- `private` (di un posto delle carte): gli altri ne vedono solo il dorso. `counted`: si legge quante carte ci sono.

Le azioni:

- `{"action": "lay", "tiles": ["grid_c1_r1"]}` aspetta che chi gioca metta una di quelle tessere, con un pulsante per
  ognuna che ha un posto; si prova e si gira come le altre. `net`: deve continuare una linea di quella rete o, al posto di
  un'altra, farne parte. `within` (un valore): una fermata si cambia solo se la rete ci arriva contando al massimo tante
  fermate, quella di partenza compresa. `conditions`: altre condizioni sulla casella. `after`: `true` = solo in fondo alla
  tessera appena messa. `do`: le azioni dopo, con `"touched"` = la casella della tessera. `button`, `skip` e `skip_do` sono
  quelli delle tessere; se nessuna ha un posto l'azione si salta.
- `{"action": "routes", "net": "flag", "runs": [2, 3], "counter": "flowing"}` trova i percorsi che insieme valgono di più e
  scrive il totale nel contatore; restano disegnati sul tavolo fino alla fine del turno. `runs` dice quante fermate al massimo tocca
  ogni percorso (al massimo 6 percorsi), oppure, con `{"cards": "mine"}`, un percorso per ogni carta di quei posti,
  lungo quanto il suo valore. Un percorso va da una fermata a un'altra, passa da almeno un segnalino della rete e conta
  ogni fermata una volta; due percorsi possono incontrarsi in una fermata, mai usare la stessa linea.

Le condizioni guardano la casella che si sta controllando, o quella di `zone`:

- `{"type": "tile"}`: c'è una tessera; con `tiles` una di quelle, con `tag` una con quell'etichetta, con `"empty": true`
  nessuna.
- `{"type": "linked", "net": "flag"}`: la rete arriva alla tessera; con `within` entro tante fermate, con `free` se restano
  almeno tanti posti senza segnalini.

L'ordine dei turni: `next` (nel `flow`, solo a turno) è un valore, il posto al tavolo di chi gioca dopo (0 il primo); se è sotto
zero tocca a chi segue.

Nell'esempio tutti costruiscono canali sullo stesso tavolo. Al primo turno si mette una fontana con la bandierina; poi, a
ogni turno, si allunga la linea fino a due tessere, o si ingrandisce una fontana, si può mettere una bandierina in una
fontana raggiunta e si prende una pompa. Ogni pompa porta l'acqua su un percorso, e chi ne porta almeno 60 con la pompa
grande gioca subito un altro turno.

### Angoli delle tessere e pedine in cammino

Dove si incontrano tre tessere a esagono (o quattro quadrate) c'è un punto d'incontro: un gioco può guardare che cosa
c'è in quell'angolo su ogni tessera e metterci qualcosa. E una pedina può camminare sulle strade disegnate, da una
tessera alla vicina.

```json
{
  "counters": {"hive": {"label": "Arnie", "scope": "zone", "show": {"look": "star", "color": "#b07a10"}}},
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "bag", "at": [7.2, 0.2, 1.6, 2.6], "label": "Sacchetto", "cards": {"tag": "bed"}, "shuffle": true, "down": true, "counted": true},
      {"id": "next", "at": [7.2, 3.6, 1.6, 2.6], "label": "Da mettere"},
      {"id": "compost", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Viale", "zone": "grid_c1_r1", "tags": ["bed"]},
      {"id": "b", "label": "Curva", "zone": "grid_c2_r1", "tags": ["bed"]},
      {"id": "c", "label": "Bivio", "zone": "grid_c3_r1", "tags": ["bed"]}
    ]
  },
  "tiles": {
    "table": {"grid": "hex", "columns": 7, "rows": 6, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Viale", "sides": ["path", "grass", "grass", "path", "grass", "grass"], "parts": [[0, 3]],
        "corners": ["rose", "lily", "lily", "rose", "", "lily"]},
      {"zone": "grid_c2_r1", "label": "Curva", "sides": ["path", "grass", "path", "grass", "grass", "grass"], "parts": [[0, 2]],
        "corners": ["lily", "rose", "rose", "", "lily", "rose"]},
      {"zone": "grid_c3_r1", "label": "Bivio", "sides": ["path", "grass", "path", "grass", "path", "grass"], "parts": [[0, 2, 4]],
        "corners": ["rose", "rose", "lily", "lily", "rose", "lily"]}
    ]
  },
  "tokens": {
    "walker": {"label": "Giardiniere", "picture": "grid_c4_r1", "size": 0.2},
    "trace": {"label": "Da dove viene", "color": "#8a6a3d", "size": 0.07}
  },
  "flow": {"players": "turns", "rounds": 3, "turn": [
    {"action": "move_cards", "from": "bag", "to": "next", "count": 1},
    {"action": "if", "if": [{"type": "compare", "value": {"tokens": "walker"}, "min": 1}], "then": [
      {"action": "lay", "from": "next", "auto": true, "must": true, "conditions": [{"type": "along", "token": "walker", "behind": {"token": "trace"}}],
        "skip": "Non ci sta", "skip_do": [{"action": "move_cards", "from": "next", "to": "compost"}], "do": [
        {"action": "move_token", "kind": "trace", "to": {"token": "walker"}},
        {"action": "move_token", "kind": "walker", "to": "touched"},
        {"action": "touch", "groups": ["corners"], "mark": false, "skip": "Niente arnia",
          "conditions": [{"type": "corner", "word": "rose", "min": 2, "tile": {"token": "walker"}}],
          "do": [{"action": "add", "counter": "hive", "amount": 1, "zone": "touched"}]}
      ]}
    ], "else": [
      {"action": "lay", "from": "next", "auto": true, "button": "Si parte", "do": [
        {"action": "put_token", "kind": "trace", "zone": "touched"},
        {"action": "put_token", "kind": "walker", "zone": "touched"}
      ]}
    ]}
  ]},
  "scoring": [{"type": "value", "value": {"written": "hive"}, "label": "Arnie"}]
}
```

- `corners` (di una tessera di `tiles`): che cosa c'è in ogni angolo, con parole a tua scelta (`""` = niente), in senso
  orario, tante quante i lati. La prima è l'angolo dove comincia il lato 0: negli esagoni e nei quadrati quello in alto a
  sinistra. Gli angoli non devono combaciare. Se una tessera li ha, ogni punto d'incontro del tavolo è una casella piccola
  e tonda del gruppo `corners`: si tocca con `touch` e ha i suoi contatori per casella.
- `{"type": "corner", "word": "rose", "min": 2}`: nel punto d'incontro almeno `min` tessere (di base 1) hanno quella parola.
  Con `tile` (un posto) una è la tessera di quella casella.
- `{"type": "corner", "words": ["rose", "rose", "lily"]}`: le tessere attorno al punto sono tante quante le parole e le
  dicono in quest'ordine, in senso orario, cominciando da una qualsiasi. Anche qui si può aggiungere `tile`.
- `{"corners": {"token": "walker"}}` è la scelta dei punti d'incontro di una casella, in senso orario dal primo (pagina
  **Effetti, azioni e poteri**, **Posti e scelte di caselle**), anche con `if`.
- `{"type": "along", "token": "walker"}`: la casella è accanto a quella della pedina, dal lato dove arriva la sua strada, con o
  senza una tessera. Le strade sono le parti (`parts`) della tessera, o le sue linee. Con `behind` (un posto: la casella da
  cui la pedina viene) conta solo la strada che arriva da lì: serve quando su una tessera le strade sono più di una.
- `lay` con `from` al posto di `hands`: le tessere sono le carte di quel posto del tavolo, quelle con la `zone` di una
  tessera. Mettendola la carta se ne va; con `skip` resta dov'è, e la sposta `skip_do`.
- Altre voci di `lay`, con `hands` o con `from`: `conditions` (altre condizioni sulla casella), `do` (le azioni dopo averla
  messa, con `"touched"` = la sua casella), `auto`: `true` (la tessera compare già provata nel primo posto dove va), `must`:
  `true` (il pulsante `skip` c'è solo se la tessera non va da nessuna parte), `turn` (un valore: la tessera va solo girata
  così, in quarti di giro in senso orario sui quadrati e in sesti sugli esagoni; 0 = come è disegnata), `now`: `true`
  (con `auto`: la tessera va subito nel primo posto dove va, senza tocchi né pulsante; se non va da nessuna parte l'azione
  passa oltre e la carta resta dov'è). Es. una fila di carte da mettere una accanto all'altra:
  `{"action": "lay", "from": "hand", "into": "row", "auto": true, "now": true}`.
- `{"side": "touched", "from": {"token": "walker"}}` (un valore, sul tavolo): da che lato della casella `from` sta l'altra,
  da 1 = in alto, poi in senso orario (fino a 4 sui quadrati, a 6 sugli esagoni); 0 se non sono vicine. Con `turn` fa
  mettere una tessera con il suo lato di sotto verso chi arriva: `"turn": {"side": "touched", "from": {"token":
  "walker"}, "plus": -1}`.
- `follow` (in `table` di `tiles`): `true` = quando una tessera arriva sul bordo, tutto ciò che sta sulla griglia si sposta
  insieme per tornare in mezzo, finché c'è posto. Non vale con `shared`.
- `picture` (di una pedina in `tokens`): una casella del foglio; il suo disegno sta dentro la pedina tonda.

Nell'esempio ogni turno si pesca un'aiuola e si mette in fondo al sentiero del giardiniere, che ci cammina sopra. Dove due
rose si incontrano in un angolo dell'aiuola nuova si può mettere un'arnia, e ogni arnia vale un punto.

### Tessere a più caselle

Una tessera può coprire più caselle del tavolo, ognuna con una cosa sua, e si può mettere **sopra** quelle già messe, come
carte da sovrapporre. Di ogni casella conta ciò che si vede: l'ultima tessera messa lì.

```json
{
  "counters": {
    "thread": {"label": "Filo"},
    "lint": {"label": "Polvere", "scope": "zone", "max": 6, "show": {"look": "die", "color": "#8a6a3d"}}
  },
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "basket", "at": [7.2, 0.2, 1.6, 2], "label": "Cesto", "cards": {"tag": "cloth"}, "shuffle": true, "down": true, "counted": true},
      {"id": "left", "at": [7.2, 2.5, 1.6, 2], "group": "hand", "label": "Da cucire"},
      {"id": "right", "at": [7.2, 4.8, 1.6, 2], "group": "hand", "label": "Da cucire"},
      {"id": "scraps", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Rose", "zone": "grid_c1_r1", "tags": ["cloth"], "copies": 2},
      {"id": "b", "label": "Strappo", "zone": "grid_c2_r1", "tags": ["cloth"], "copies": 2},
      {"id": "c", "label": "Toppa", "zone": "grid_c3_r1", "tags": ["cloth"], "copies": 2}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 8, "rows": 8, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Rose", "cells": [["rose", "hole"], ["patch", "rose"]]},
      {"zone": "grid_c2_r1", "label": "Strappo", "cells": [["hole", "patch"], ["hole", "rose"]]},
      {"zone": "grid_c3_r1", "label": "Toppa", "cells": [["patch", "patch"], ["rose", ""]]}
    ]
  },
  "flow": {"players": "turns", "rounds": 4, "turn": [
    {"action": "deal", "from": "basket", "to": {"groups": ["hand"], "if": [{"type": "card", "empty": true}]}},
    {"action": "lay", "from": ["left", "right"], "modes": ["cover", "beside"],
      "cover": [
        {"put": ["patch"], "on": ["hole", "patch"]},
        {"put": ["rose"], "on": ["rose"]},
        {"put": ["hole"], "on": ["hole"], "if": [{"type": "counter", "counter": "lint", "max": 0}]}
      ],
      "must": true, "skip": "Non ci sta", "skip_do": [{"action": "move_cards", "from": "touched", "to": "scraps"}],
      "do": [
        {"action": "add", "counter": "thread", "amount": {"laid": "covered", "plus": {"laid": "matched"}}},
        {"action": "set", "counter": "lint", "amount": 0, "zones": {"groups": ["table"], "if": [{"type": "tile", "last": true}]}},
        {"action": "add", "counter": "lint", "amount": 1, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["hole"], "last": false}]}}
      ]}
  ]},
  "scoring": [
    {"type": "value", "value": {"counter": "thread"}, "label": "Filo"},
    {"type": "value", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "words": ["rose"], "next_to": ["rose"]}]}, "times": 2}, "label": "Rose vicine"},
    {"type": "value", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "words": ["hole"]}]}, "times": -1}, "label": "Buchi"}
  ]
}
```

Le tessere e il loro tavolo:

- `cells` (di una tessera di `tiles`, al posto di `sides`): le caselle che copre, riga per riga dall'alto, ognuna con una
  parola a tua scelta; `""` = lì non c'è niente. Le righe sono tutte lunghe uguali, al massimo 8 × 8. Il disegno della
  parola a tua scelta; `""` = lì non c'è niente. Le righe sono tutte lunghe uguali, al massimo 5 × 5. Il disegno della
  `zone` si divide in parti uguali, una per casella. O tutte le tessere hanno `cells` o nessuna, e solo sui quadrati.
- `ratio` (in `table` di `tiles`, solo con i quadrati): quante volte una casella è alta rispetto alla larghezza, da 0.5 a 4 (di
  base 1). Serve quando le tessere sono rettangolari: allora si possono solo capovolgere.
- `turns` (in `tiles`): i giri permessi, in quarti di giro in senso orario. Di base tutti; `[0]` = sempre dritte, `[0, 2]` = dritte
  o capovolte.
- `mirror` (di una tessera con `cells`): la casella del foglio con il disegno dell'altra faccia, come quando si gira una tessera
  stampata sui due lati (il disegno sta allo specchio da sinistra a destra). Così la tessera si può anche mettere girata
  sull'altra faccia: le sue caselle vanno allo specchio, e si vede quel disegno. Senza, la tessera si gira ma non si capovolge.

Mettere una tessera (le altre voci di `lay` valgono come sempre):

- `modes`: come si può mettere, in ordine; il secondo modo vale solo se con il primo non c'è nessun posto. `"cover"` (quello
  di base): copre almeno una casella già coperta, e il resto può uscire sul tavolo vuoto. `"beside"`: non copre niente e almeno
  una sua casella tocca di lato una casella con la stessa parola. `"free"`: non copre niente e va dove si vuole, anche lontano
  dalle altre. La prima tessera va in mezzo al tavolo, tranne con `"free"`.
- `cover`: che cosa può andare sopra che cosa. Ogni voce dice che le parole di `put` vanno sulle parole di `on`, con `if` solo se
  nella casella coperta valgono quelle condizioni. Una parola va sopra un'altra se almeno una voce lo permette; tutte le
  caselle coperte devono andare bene.
- `most` (in una voce di `cover`, facoltativo): la voce vale al massimo per tante caselle della stessa tessera, un numero o un
  valore (es. `{"counter": "patches_left"}`); le caselle che un'altra voce senza `most` permette non contano. Con
  `{"put": ["rose", "hole"], "on": ["rose", "hole"], "most": 1}` una tessera può coprire una sola parola diversa dalla sua.
- `from` può essere un elenco di posti: la tessera si sceglie tra le carte di tutti, per esempio una mano in vista. Chi gioca
  tocca direttamente la carta sul tavolo, o il suo pulsante.

Chi gioca tocca una casella che la tessera deve coprire; toccandola ancora la tessera si sposta o gira, fino al
pulsante. La tessera provata sta sopra le altre; nell'angolo in basso a destra di ogni casella si vede in piccolo che cosa
copre, con il suo dado se c'è.

Una tessera stampata sui due lati (il retro è il suo disegno allo specchio), pescata dal sacchetto e messa dove si vuole senza
coprirne altre:

```json
{
  "tiles": {
    "table": {"grid": "square", "columns": 6, "rows": 6, "at": [0, 0, 6, 6]},
    "list": [{"zone": "grid_c1_r1", "label": "Gancio", "mirror": "grid_c2_r1", "cells": [["tile", ""], ["tile", "tile"]]}]
  },
  "tables": {"bag": {"label": "Sacchetto", "draw": true, "rows": [{"tile": "grid_c1_r1", "copies": 6}]}},
  "hands": {"hand": {"label": "Mano", "from": "bag", "max": 1}},
  "flow": {"players": "turns", "rounds": 6, "turn": [{"action": "table", "table": "bag", "into": "hand"},
    {"action": "lay", "hands": ["hand"], "modes": ["free"]}]}
}
```

Guardare le caselle:

- `{"type": "tile", "words": ["rose"]}`: nella casella si vede una di quelle parole. Con `next_to` accanto (non in diagonale) se ne vede
  una di quelle; con `last` la casella è (`true`) o non è (`false`) dell'ultima tessera messa.
- Il valore `{"laid": "covered"}`, nelle azioni di `do` di un `lay`, sono le caselle che la tessera ha coperto;
  `{"laid": "matched"}` quanti suoi lati toccano una casella con la stessa parola.

Nell'esempio si cuce una coperta: a ogni turno si sceglie una delle due stoffe e la si mette sopra le altre. Le toppe
coprono i buchi, le rose solo altre rose, i buchi solo i buchi senza polvere; se non si può, la stoffa va accanto, e se non
va nemmeno lì si butta. Ogni casella coperta è un punto di filo, i buchi che restano in vista prendono polvere, e alla fine contano
le rose vicine e i buchi.

### Quadrati da completare

Le tessere a più caselle possono anche andare **accanto o in parte sopra** alle altre, purché una loro cosa tocchi una cosa
già in vista, e quattro caselle in quadrato possono formare una figura che fa succedere qualcosa: tre segni intorno a una
lanterna, per esempio, la accendono.

```json
{
  "counters": {
    "shine": {"label": "Lanterne accese"},
    "light": {"label": "Luce", "scope": "zone", "show": {"look": "circle", "color": "#e0a800"}}
  },
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "deck", "at": [7.2, 0.2, 1.6, 1.6], "label": "Mazzo", "cards": {"tag": "glass"}, "shuffle": true, "down": true, "counted": true},
      {"id": "hand", "at": [7.2, 2.2, 1.6, 1.6], "label": "Da mettere"},
      {"id": "used", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Luna", "zone": "grid_c1_r1", "tags": ["glass"], "copies": 3},
      {"id": "b", "label": "Sole", "zone": "grid_c2_r1", "tags": ["glass"], "copies": 3},
      {"id": "c", "label": "Stella", "zone": "grid_c3_r1", "tags": ["glass"], "copies": 3}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 7, "rows": 7, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Luna", "cells": [["moon_blue", "lamp"], ["lamp", "sun_red"]]},
      {"zone": "grid_c2_r1", "label": "Sole", "cells": [["sun_blue", "lamp"], ["lamp", "star_green"]]},
      {"zone": "grid_c3_r1", "label": "Stella", "cells": [["star_red", "lamp"], ["lamp", "moon_green"]]}
    ],
    "traits": {"moon_blue": ["moon", "blue"], "sun_red": ["sun", "red"], "sun_blue": ["sun", "blue"],
      "star_green": ["star", "green"], "star_red": ["star", "red"], "moon_green": ["moon", "green"]}
  },
  "flow": {"players": "turns", "rounds": 8, "turn": [
    {"action": "if", "if": [{"type": "compare", "value": {"round": true}, "min": 5, "max": 5}], "then": [
      {"action": "clear_tiles"},
      {"action": "set", "counter": "light", "amount": 0, "zones": {"groups": ["table"], "if": [{"type": "counter", "counter": "light", "min": 1}]}},
      {"action": "move_cards", "from": "used", "to": "deck"},
      {"action": "shuffle_cards", "place": "deck"}
    ]},
    {"action": "deal", "from": "deck", "to": "hand"},
    {"action": "lay", "from": "hand", "into": "used", "modes": ["any"], "partial": true,
      "link": {"put": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"],
        "to": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"]},
      "cover": [{"put": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green", "lamp"],
        "on": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green", "lamp"],
        "if": [{"type": "counter", "counter": "light", "max": 0}]}],
      "must": true, "skip": "Non ci sta", "skip_do": [{"action": "move_cards", "from": "touched", "to": "used"}],
      "do": [
        {"action": "add", "counter": "shine", "amount": {"zone_count": {"groups": ["table"], "if": [
          {"type": "tile", "words": ["lamp"], "square": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"], "set": true},
          {"type": "counter", "counter": "light", "max": 0}]}}},
        {"action": "set", "counter": "light", "amount": 1, "zones": {"groups": ["table"], "if": [
          {"type": "tile", "words": ["lamp"], "square": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"], "set": true},
          {"type": "counter", "counter": "light", "max": 0}]}}
      ]}
  ]},
  "scoring": [{"type": "counter", "counter": "shine", "points": 1, "label": "Lanterne accese"}]
}
```

Mettere la tessera (si aggiunge a ciò che dice **Tessere a più caselle**):

- `modes`: `"any"` = la tessera può coprire o no; ciò che copre deve andare bene come dice `cover`.
- `link`: `{"put": [...], "to": [...]}`: una casella della tessera con una parola di `put` deve toccare di lato (non in
  diagonale) una casella fuori dalla tessera dove si vede una parola di `to`. Vale con ogni modo, tranne per la prima tessera.
- `partial`: `true` = la tessera non può coprire per intero una tessera già messa (tutte le sue caselle insieme): la copre solo in
  parte.
- `into` (con `from`): la carta messa va in quel posto (di solito nascosto) invece di sparire, così si può riprendere più tardi.
  Con `skip` la carta scelta passa davanti alle altre del suo posto: `skip_do` la sposta con `"count": 1`.
- `{"action": "clear_tiles"}` toglie tutte le tessere dal tavolo; la tessera dopo va di nuovo in mezzo. I contatori per casella
  restano come sono: azzerali con un'azione `set`.

Guardare i quadrati:

- `traits` (in `tiles`): i tratti di ogni parola, `{"<parola>": [<tratto>, …]}`, con elenchi lunghi uguali (es. forma e colore).
- `{"type": "tile", "words": ["lamp"], "square": [...]}`: nella casella si vede `lamp` e la casella è in un quadrato di
  2 × 2 caselle dove nelle altre tre si vede una parola di `square`.
- `set`: `true` = quelle tre parole, per ogni tratto di `traits`, sono tutte uguali o tutte diverse (tre lune, o luna, sole e
  stella; e tre colori uguali o tutti diversi).

Nell'esempio si posano tessere: ogni turno si pesca una tessera e la si mette accanto o in parte sopra alle altre, con un segno
accanto a un segno già in vista; mai su una lanterna accesa. Ogni lanterna chiusa in un quadrato da tre segni tutti uguali o tutti
diversi, per forma e per colore, si accende e vale un punto. All'inizio del quinto round il tavolo si vuota e le tessere tornano
nel mazzo.

### Tessere coperte

Una tessera può stare coperta: si vede il dorso, non ha strade né etichette e il suo nome resta nascosto finché non si
scopre. Il dorso è una casella del foglio, `back` in `tiles`. Sul tavolo delle tessere le caselle vicine (di lato, non in
diagonale) sono collegate: lì valgono anche `distance` e `around` (pagina **Effetti, azioni e poteri**).

```json
{
  "counters": {"roses": {"label": "Rose"}},
  "cards": {
    "table": {"columns": 7, "rows": 6, "places": [
      {"id": "bag", "at": [5.2, 0.2, 1.6, 1.6], "label": "Sacchetto", "cards": {"tag": "bed"}, "shuffle": true, "down": true, "counted": true},
      {"id": "next", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Viale", "zone": "grid_c1_r1", "tags": ["bed"]},
      {"id": "b", "label": "Curva", "zone": "grid_c2_r1", "tags": ["bed"]},
      {"id": "c", "label": "Incrocio", "zone": "grid_c3_r1", "tags": ["bed"]}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 5, "rows": 5, "at": [0, 0, 5, 5]},
    "back": "grid_c4_r1",
    "list": [
      {"zone": "grid_c1_r1", "label": "Viale", "sides": ["x", "x", "x", "x"], "parts": [[0, 2]], "tags": ["rose"]},
      {"zone": "grid_c2_r1", "label": "Curva", "sides": ["x", "x", "x", "x"], "parts": [[0, 1]]},
      {"zone": "grid_c3_r1", "label": "Incrocio", "sides": ["x", "x", "x", "x"], "parts": [[0, 1, 2, 3]], "tags": ["rose"]}
    ]
  },
  "tokens": {"walker": {"label": "Giardiniere", "picture": "grid_c5_r1", "size": 0.3}},
  "flow": {"players": "turns", "rounds": 6,
    "setup": [
      {"action": "move_cards", "from": "bag", "to": "next", "count": 1},
      {"action": "lay", "from": "next", "auto": true, "button": "Si comincia", "do": [{"action": "put_token", "kind": "walker", "zone": "touched"}]}
    ],
    "turn": [
      {"action": "choose", "options": [
        {"id": "hide", "label": "Aiuola coperta", "if": [{"type": "compare", "value": {"stack": "bag", "read": "count"}, "min": 1}], "do": [
          {"action": "move_cards", "from": "bag", "to": "next", "count": 1},
          {"action": "lay", "from": "next", "down": true, "auto": true, "conditions": [{"type": "distance", "token": "walker", "at_most": 1}]}
        ]},
        {"id": "show", "label": "Scopri un'aiuola", "do": [
          {"action": "lay", "flip": true, "skip": "Niente", "conditions": [{"type": "distance", "token": "walker", "at_most": 1}]}
        ]},
        {"id": "walk", "label": "Cammina", "do": [
          {"action": "touch", "groups": ["table"], "mark": false, "skip": "Resta qui",
            "conditions": [{"type": "along", "token": "walker", "both": true}, {"type": "tile", "down": false}],
            "do": [
              {"action": "move_token", "kind": "walker", "to": "touched"},
              {"action": "if", "if": [{"type": "tile", "tag": "rose", "zone": "touched"}], "then": [{"action": "add", "counter": "roses", "amount": 1}]}
            ]}
        ]},
        {"id": "cover", "label": "Cambia un'aiuola", "do": [
          {"action": "touch", "groups": ["table"], "mark": false, "skip": "Niente",
            "conditions": [{"type": "tile"}, {"type": "distance", "token": "walker", "at_least": 1, "at_most": 1}],
            "do": [{"action": "turn_tile", "zone": "touched"}]}
        ]}
      ]}
    ]},
  "scoring": [{"type": "counter", "counter": "roses", "points": 1, "label": "Rose"}]
}
```

- `back` (in `tiles`): la casella del foglio con il dorso, uguale per tutte le tessere. Serve per tutto ciò che copre.
- `tags` (di una tessera di `list`): etichette di tutta la tessera, da guardare con la condizione `tile` e `tag`.
- `lay` con `down`: `true` mette la tessera coperta: chi gioca sceglie solo dove, non come è girata e non la vede.
- `lay` con `flip`: `true` non prende una tessera da una mano o da un posto: chi gioca tocca una tessera coperta del
  tavolo (dove valgono le `conditions`), poi la tocca ancora per girarla come vuole; il pulsante la scopre lì. Ciò che
  si vede scoprendola è nuovo: la mossa non si annulla.
- `{"action": "turn_tile", "zone": "touched"}`: gira sull'altro lato la tessera di quella casella (un posto); con `down`:
  `true` la copre, con `down`: `false` la scopre. Resta girata com'era.
- Nella condizione `tile`, `down`: `true` vuol dire che nella casella c'è una tessera coperta, `false` scoperta. Una
  tessera coperta non ha mai le `tiles`, le etichette o le parole che la condizione chiede.
- Nella condizione `along`, `both`: `true` vuole anche che la tessera della casella abbia la strada dalla parte della
  pedina, così si passa solo dove le strade continuano.

Nell'esempio il giardiniere cammina tra aiuole coperte e scoperte. A ogni turno si mette un'aiuola coperta accanto a lui,
se ne scopre una girandola come conviene, si cammina dove i vialetti continuano (ogni aiuola con le rose vale un punto) o
si cambia di lato un'aiuola vicina.

### Tessere da spostare

Le tessere a più caselle già messe si possono spostare nel corso della partita, per esempio due file di tessere che si
accavallano, dove si prende una tessera libera e la si fa scivolare sull'altra fila. Le caselle del tavolo sono i posti
delle condizioni e dei contatori per casella, quindi servono anche le `cards` con il tavolo (più su, **Carte sul
tavolo**), come nell'esempio.

```json
{
  "counters": {
    "level": {"label": "Altezza", "scope": "zone", "start": -1},
    "reach": {"label": "Passi", "scope": "zone", "start": -1},
    "crumbs": {"label": "Briciole"},
    "effort": {"label": "Fatica"}
  },
  "cards": {
    "table": {"columns": 8, "rows": 6, "places": [
      {"id": "note", "at": [0.2, 4.3, 1.6, 1.4], "label": "Biglietto", "cards": ["n"]}
    ]},
    "list": [{"id": "n", "label": "Biglietto", "zone": "grid_c5_r1"}]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 8, "rows": 2, "ratio": 2, "at": [0, 0, 8, 4]},
    "turns": [0],
    "list": [
      {"zone": "grid_c1_r1", "label": "Scatola bassa", "cells": [["1", "1", "2"]]},
      {"zone": "grid_c2_r1", "label": "Scatola media", "cells": [["2", "3", "2"]]},
      {"zone": "grid_c3_r1", "label": "Scatola alta", "cells": [["3", "3c", "1"]]}
    ]
  },
  "tables": {"boxes": {"label": "Scatole", "draw": true, "rows": [{"tile": "grid_c1_r1"}, {"tile": "grid_c2_r1"}, {"tile": "grid_c3_r1"}]}},
  "hands": {"boxes": {"label": "Scatole", "from": "boxes"}},
  "tokens": {"mouse": {"label": "Topolino", "color": "#7a5c3a", "size": 0.3}},
  "flow": {"players": "turns", "rounds": 5,
    "setup": [
      {"action": "repeat", "times": 3, "do": [{"action": "table", "table": "boxes", "into": "boxes"}]},
      {"action": "put_tile", "hand": "boxes", "at": "0_0", "random": true},
      {"action": "put_tile", "hand": "boxes", "at": "2_0", "random": true},
      {"action": "put_tile", "hand": "boxes", "at": "4_0", "random": true},
      {"action": "put_token", "kind": "mouse", "zone": "0_0"}
    ],
    "parts": {"levels": [
      {"action": "set", "counter": "level", "amount": -1, "zones": {"groups": ["table"], "if": [{"type": "tile", "empty": true}]}},
      {"action": "set", "counter": "level", "amount": 1, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["1"]}]}},
      {"action": "set", "counter": "level", "amount": 2, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["2"]}]}},
      {"action": "set", "counter": "level", "amount": 3, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["3", "3c"]}]}},
      {"action": "measure", "counter": "reach", "from": {"token": "mouse"}, "if": [{"type": "counter", "counter": "level", "min": 1}],
        "climb": {"counter": "level", "up": 1, "down": 2}}
    ]},
    "turn": [
      {"action": "shift_tile", "rows": [0, 1], "columns": 2, "overlap": true, "button": "Sposta qui", "skip": "Lascia stare",
        "conditions": [{"type": "tile", "on_top": true}, {"type": "not", "of": [{"type": "tile", "same": {"token": "mouse"}}]}],
        "do": [{"action": "add", "counter": "effort", "amount": {"laid": "shifted"}}]},
      {"action": "run", "part": "levels"},
      {"action": "touch", "groups": ["table"], "mark": false, "skip": "Resta qui",
        "conditions": [{"type": "counter", "counter": "reach", "min": 1}],
        "do": [
          {"action": "move_token", "kind": "mouse", "to": "touched"},
          {"action": "if", "if": [{"type": "tile", "zone": "touched", "words": ["3c"]}], "then": [{"action": "add", "counter": "crumbs", "amount": 1}]}
        ]}
    ]},
  "scoring": [
    {"type": "value", "value": {"counter": "crumbs", "times": 3}, "label": "Briciole"},
    {"type": "value", "value": {"tile_count": ["0_1", "1_1", "2_1", "3_1", "4_1", "5_1", "6_1", "7_1"]}, "label": "Scatole giù"},
    {"type": "value", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "depth": 1, "words": ["3c"]}]}, "times": -1}, "label": "Briciole coperte"},
    {"type": "value", "value": {"counter": "effort", "times": -1}, "label": "Fatica"}
  ]
}
```

- `{"action": "put_tile", "hand": "boxes", "at": "0_0", "random": true}`: mette subito sul tavolo una tessera della mano
  (`hands`, con le righe della tabella che dicono la `tile`), con la sua casella in alto a sinistra in `at`, sopra quelle già
  messe; la prima della mano, o una a caso con `random`. Con la mano vuota non succede niente. Serve per preparare il tavolo.
- `shift_tile`: chi gioca tocca una casella dove si vede una tessera che nessun'altra copre e dove valgono le
  `conditions`; la tessera compare velata nel primo posto dove può andare. Toccandola ancora va al posto dopo, toccando
  un'altra casella va al posto più vicino che la copre; il pulsante (`button`, di base **Sposta qui**) la mette lì, sopra
  tutte le altre, e fa le azioni di `do`, con la sua casella in alto a sinistra come `"touched"`. Le tessere restano girate
  com'erano.
  - `rows`: di quante righe si può spostare, es. `[0, 1]` = sulla stessa riga o su quella sotto (di base `[0]`); un numero
    negativo va in su.
  - `columns`: di quante colonne al massimo si può spostare di lato (un valore, di base 0).
  - `overlap`: `true` vuole che la tessera copra almeno una casella già coperta da un'altra, se nella riga dove va ce n'è una.
  - `skip` e `skip_do`: un pulsante per lasciar stare, e le azioni che fa. Se non c'è niente da spostare l'azione si salta.
  - Una tessera non va mai sopra la casella di una pedina.
- Il valore `{"laid": "shifted"}`, nelle azioni di `do` di uno `shift_tile`, è di quante colonne si è spostata la tessera.
- Nella condizione `tile`: `"on_top": true` vuole che la tessera in vista nella casella non sia coperta da nessun'altra in
  nessuna casella (`false` il contrario); `depth` guarda le parole `words` non in vista ma tante tessere più sotto (1 = quella
  appena sotto); `same` (un posto) vuole che nella casella si veda la stessa tessera che si vede in quel posto.
- Il valore `{"tile_count": <scelta di caselle>}` è quante tessere coprono almeno una di quelle caselle, anche le tessere
  coperte da altre.
- La misura `measure` con `climb` (pagina **Effetti, azioni e poteri**, **Misure sulla mappa**) fa camminare una pedina su e
  giù per le tessere.

Nell'esempio tre scatole stanno in fila, una sopra l'altra. A ogni turno si può far scivolare una scatola libera di lato o
nella fila sotto (la fatica sono le colonne fatte), poi il topolino cammina dove sale al massimo di uno e scende al massimo
di due; le briciole in cima valgono 3 punti, quelle rimaste sotto una scatola ne tolgono uno.

### Porte e passi dritti

Le tessere a più caselle possono avere delle **porte** nel bordo: una pedina esce da una tessera solo da lì. Dentro la
tessera la pedina va dritta finché non sbatte contro qualcosa, come una biglia in un labirinto.

```json
{
  "counters": {
    "seen": {"label": "Già passato", "scope": "zone"},
    "bones": {"label": "Ossi"}
  },
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "pile", "at": [7.2, 0.2, 1.6, 2], "label": "Stanze", "cards": {"tag": "room"}, "shuffle": true, "down": true, "counted": true},
      {"id": "next", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Cucina", "zone": "grid_c1_r1", "tags": ["room"]},
      {"id": "b", "label": "Cantina", "zone": "grid_c2_r1", "tags": ["room"]}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 12, "rows": 12, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Cucina", "cells": [["floor", "bone", "floor"], ["crate", "floor", "floor"], ["floor", "floor", "bone"]],
        "doors": [{"cell": [1, 0], "side": 0}, {"cell": [2, 2], "side": 1, "word": "gate"}]},
      {"zone": "grid_c2_r1", "label": "Cantina", "cells": [["floor", "floor", "floor"], ["bone", "crate", "floor"], ["floor", "floor", "floor"]],
        "doors": [{"cell": [0, 2], "side": 3}, {"cell": [2, 0], "side": 0}]}
    ]
  },
  "tokens": {"dog": {"label": "Cane", "size": 0.3}},
  "flow": {"players": "turns", "rounds": 6,
    "setup": [
      {"action": "move_cards", "from": "pile", "to": "next", "count": 1},
      {"action": "lay", "from": "next", "auto": true, "button": "Si comincia"},
      {"action": "touch", "groups": ["table"], "mark": false, "conditions": [{"type": "door"}],
        "do": [{"action": "put_token", "kind": "dog", "zone": "touched"}]}
    ],
    "turn": [
      {"action": "move_cards", "from": "pile", "to": "next", "count": 1},
      {"action": "lay", "from": "next", "must": true, "cover": [{"put": ["floor", "bone", "crate"], "on": ["floor", "bone"]}],
        "door": {"on": [{"type": "tile", "last": true}], "to": [{"type": "tile", "last": true}]},
        "skip": "Non ci sta", "skip_do": [{"action": "end", "result": "lost"}]},
      {"action": "touch", "groups": ["table"], "mark": false, "skip": "Resta qui", "conditions": [{"type": "any", "of": [
          {"type": "slide", "token": "dog", "stop": [{"type": "tile", "words": ["crate"]}], "if": [{"type": "counter", "counter": "seen", "max": 0}]},
          {"type": "door", "toward": {"token": "dog"}, "words": [""]}]}],
        "do": [
          {"action": "repeat", "while": [{"type": "compare", "value": {"zone_count": {"straight": {"token": "dog"}, "to": "touched"}}, "min": 1}], "do": [
            {"action": "move_token", "kind": "dog", "to": {"straight": {"token": "dog"}, "to": "touched", "count": 1}, "line": true},
            {"action": "set", "counter": "seen", "amount": 1, "zone": {"token": "dog"}},
            {"action": "if", "if": [{"type": "tile", "words": ["bone"], "zone": {"token": "dog"}}], "then": [{"action": "add", "counter": "bones", "amount": 1}]}
          ]},
          {"action": "if", "if": [{"type": "compare", "value": {"zone_count": {"straight": {"token": "dog"}, "to": "touched"}}, "max": 0}, {"type": "tile", "last": true, "zone": "touched"}],
            "then": [{"action": "move_token", "kind": "dog", "to": "touched"}]}
        ]}
    ]},
  "scoring": [{"type": "counter", "counter": "bones", "points": 1, "label": "Ossi"}]
}
```

Le porte:

- `doors` (di una tessera di `tiles` con `cells`): le porte della tessera, al massimo 16. Ogni porta ha `cell`, la casella
  della tessera come [colonna, riga] contate da 0, e `side`, il lato da cui si apre: 0 sopra, 1 a destra, 2 sotto, 3 a
  sinistra. Il lato deve stare sul bordo della tessera. `word` (facoltativa, di base `""`) dà un nome alla porta, per
  distinguere porte diverse. Le porte girano con la tessera; una porta coperta da un'altra tessera non c'è più.
- `lay` con `door`: `{"on": [<condizioni>], "to": [<condizioni>]}`: la tessera si può mettere solo dove almeno una sua
  porta sta sopra una casella in cui valgono le condizioni di `on` e dà su una casella, fuori dalla tessera, in cui valgono
  quelle di `to`. Le condizioni guardano il tavolo prima della tessera nuova.

Guardare le caselle (condizioni di una casella del tavolo):

- `{"type": "door", "toward": <posto>, "words": [""]}`: la casella si vede sulla sua tessera e ha una porta che dà sul
  posto, che deve starle accanto (per esempio `{"token": "dog"}`, la casella della pedina). Senza `toward` basta una porta
  qualsiasi; con `words` la porta deve avere una di quelle parole (`""` = una porta senza nome). Con
  `"outside": [<condizioni>]` la porta deve dare su una casella dove valgono quelle condizioni.
- `{"type": "slide", "token": "dog", "stop": [<condizioni>], "if": [<condizioni>]}`: la pedina arriva in questa casella
  andando dritta finché può, di almeno un passo. Si ferma prima del bordo della tessera in vista (anche delle porte: per
  passarle serve la condizione `door`), prima di una casella senza tessera, del bordo del tavolo e di una casella dove
  valgono `stop`. Ogni casella attraversata, l'ultima compresa, deve avere `if`, altrimenti in quel verso non si va.
  Con `"from_door": true` vale solo il verso che si allontana da una porta della casella di partenza. Con
  `"passing": true` vale per tutte le caselle in cui la pedina passa, non solo per quella dove si ferma: insieme a
  `outside` in `door`, una porta che dà su una casella della corsa (per girare in una porta senza prima sbattere contro niente).

Due scelte di caselle in più per le azioni e i valori (pagina **Effetti, azioni e poteri**):
`{"straight": <posto>, "to": <posto>}` sono le caselle in linea retta tra i due posti, senza il primo, fino al secondo
compreso, e `{"outside": <posto>}` sono le caselle su cui danno le porte della casella. Con `"count": 1` nel `move_token` la pedina fa un passo
alla volta, così si può guardare ogni casella in cui passa; con `"to": {"outside": "touched"}` cammina fino alla casella
davanti alla porta toccata.

Nell'esempio un cane corre tra le stanze. A ogni turno si pesca una stanza e la si mette sopra l'ultima, con una porta
sopra di lei; poi il cane corre dritto fino a una scatola o a un muro, senza ripassare dove è già stato, raccogliendo gli
ossi per strada, oppure passa da una porta senza nome nella stanza nuova.

### Segnalini sulle tessere

Chi gioca può mettere un suo segnalino su un pezzo della tessera appena messa (un ruscello, un boschetto, un prato), se
nella regione di quel pezzo non ce n'è già uno. Quando la regione si chiude, chi ci ha più segnalini prende i punti e i
segnalini tornano nella scorta. Servono le **Tessere** (più su) e un contatore per giocatore con la scorta dei segnalini.

```json
{
  "counters": {
    "flags": {"label": "Bandierine", "start": 4, "min": 0},
    "points": {"label": "Punti"}
  },
  "tiles": {
    "table": {"grid": "square", "columns": 9, "rows": 9},
    "shared": true,
    "list": [
      {"zone": "grid_c1_r1", "label": "Ruscello", "sides": ["water", "grass", "water", "grass"], "parts": [
        {"spots": [0, 2], "tags": ["stream"], "label": "Ruscello"},
        {"spots": [1], "tags": ["grass"], "label": "Prato"},
        {"spots": [3], "tags": ["grass"], "label": "Prato"}
      ]},
      {"zone": "grid_c2_r1", "label": "Boschetto", "sides": ["wood", "grass", "grass", "grass"], "parts": [
        {"spots": [0], "tags": ["grove", "fruit"], "label": "Boschetto", "at": [0.5, 0.2]},
        {"spots": [1, 2, 3], "tags": ["grass"], "label": "Prato", "touches": [0]}
      ]},
      {"zone": "grid_c3_r1", "label": "Pozzo", "sides": ["grass", "grass", "grass", "grass"], "parts": [
        {"spots": [], "around": true, "tags": ["well"], "label": "Pozzo"},
        {"spots": [0, 1, 2, 3], "tags": ["grass"], "label": "Prato"}
      ]}
    ]
  },
  "tables": {"bag": {"label": "Sacchetto", "draw": true, "scope": "shared", "rows": [
    {"tile": "grid_c1_r1", "copies": 6},
    {"tile": "grid_c2_r1", "copies": 6},
    {"tile": "grid_c3_r1", "copies": 2}
  ]}},
  "hands": {"hand": {"label": "Tessera", "from": "bag", "max": 1, "public": true}},
  "flow": {"players": "turns", "rounds": 6, "turn": [
    {"action": "table", "table": "bag", "into": "hand"},
    {"action": "lay", "hands": ["hand"], "must": true, "skip": "Non ci sta", "do": [
      {"action": "claim", "tags": ["stream", "grove", "well", "grass"], "supply": "flags", "skip": "Niente bandierina"},
      {"action": "settle", "tag": "stream", "counter": "points", "supply": "flags"},
      {"action": "settle", "tag": "grove", "points": 2, "bonus": {"fruit": 1}, "counter": "points", "supply": "flags"},
      {"action": "settle", "tag": "well", "counter": "points", "supply": "flags"}
    ]}
  ]},
  "scoring": [
    {"type": "counter", "counter": "points", "points": 1, "label": "Regioni chiuse"},
    {"type": "value", "value": {"claims": "stream", "closed": false}, "label": "Ruscelli aperti"},
    {"type": "value", "value": {"claims": "grove", "closed": false, "bonus": {"fruit": 1}}, "label": "Boschetti aperti"},
    {"type": "value", "value": {"claims": "well", "closed": false}, "label": "Pozzi aperti"},
    {"type": "value", "value": {"claims": "grass", "touching": "grove", "points": 3}, "label": "Prati"}
  ]
}
```

- Voci in più dei pezzi di `parts` (scritti come `{"spots": [...], "tags": [...]}`):
  - `label`: il nome del pezzo per chi gioca (nella riga che dice che cosa fare e nella cronologia); senza, la prima etichetta di `tags`.
  - `at`: `[x, y]`, dove sta il segnalino nella tessera dritta, da 0 a 1 (`[0.5, 0.5]` = in mezzo); senza, vicino ai
    punti dei lati del pezzo. Il segnalino gira con la tessera.
  - `around`: `true` per un pezzo con `spots` vuoto, che sta in mezzo alla tessera e non continua sulle vicine: è una
    regione da solo, comprende le tessere attorno (anche in diagonale sui quadrati) ed è chiusa quando tutte le caselle
    attorno hanno una tessera.
  - `touches`: i pezzi della stessa tessera che il pezzo tocca (il loro numero in `parts`, da 0), per `touching`.
- `{"action": "claim", "tags": [...], "supply": "flags"}` (nelle azioni `do` di un `lay`): se il contatore `supply` di
  chi gioca è almeno 1 e la tessera appena messa ha un pezzo con un'etichetta di `tags` nella cui regione non ci sono
  segnalini, il segnalino compare sul primo di quei pezzi; toccando la tessera passa al pezzo dopo, il pulsante
  (`button`, di base **Metti qui**) lo mette e toglie 1 da `supply`. `skip` è il pulsante per non metterlo. Se non c'è un
  pezzo libero, o la scorta è vuota, l'azione si salta. I segnalini hanno il colore di chi li ha messi.
- `{"action": "settle", "tag": "stream", "counter": "points"}` si fa da sola: ogni regione chiusa con un pezzo con
  l'etichetta `tag` e almeno un segnalino dà i suoi punti a chi ci ha più segnalini (a parità a tutti quelli pari), nel
  loro contatore `counter`; poi i segnalini della regione tornano a chi li aveva, nel contatore `supply`.
  - I punti di una regione: `points` (di base 1) per ogni sua tessera, più `bonus` (`{"fruit": 1}`) per ogni pezzo della
    regione con quell'etichetta. Con `touching` (solo nel valore) invece `points` per ogni regione chiusa con
    quell'etichetta che la regione tocca, attraverso i `touches` dei suoi pezzi.
- Il valore `{"claims": "stream"}` sono i punti, contati allo stesso modo, delle regioni con quell'etichetta dove chi
  gioca ha più segnalini (`closed`: `true` solo le chiuse, `false` solo le aperte); va nelle voci di punteggio per le
  regioni rimaste con i segnalini a fine partita.
- `public` (in `hands`): `true` = le carte o le tessere della mano non sono un segreto, quindi giocando in più sullo stesso
  dispositivo non si passa lo schermo coperto (**Passa a …**).
- `put_tile` (più giù, **Tessere da spostare**) mette anche una tessera normale in una casella del tavolo: serve per la
  tessera di partenza.

Nell'esempio a ogni turno si pesca una tessera e la si mette; poi si può mettere una bandierina sul ruscello, sul
boschetto, sul pozzo o su un prato della tessera. Un ruscello chiuso vale un punto per tessera, un boschetto chiuso due
più uno per frutto, un pozzo nove quando ha tessere tutto attorno. A fine partita contano anche le regioni ancora aperte
con le bandierine, e ogni prato vale 3 punti per ogni boschetto chiuso che tocca.

### Tessere di ognuno

Sul tavolo in comune (`shared`) ognuno può prenotare una casella con una tessera coperta e costruirci sopra dopo, con
una tessera scoperta: la tessera di prima torna in mano. Le tessere ricordano chi le ha messe.

```json
{
  "cards": {
    "table": {"columns": 8, "rows": 9, "places": [
      {"id": "hand", "at": [0.1, 7.1, 6.0, 1.8], "label": "Mano", "fan": 6, "private": true, "cards": {"tag": "plot"}, "shuffle": true}
    ]},
    "list": [
      {"id": "well", "label": "Pozzo", "zone": "grid_c1_r1", "tags": ["plot"]},
      {"id": "barn", "label": "Fienile", "zone": "grid_c2_r1", "tags": ["plot"]},
      {"id": "mill", "label": "Mulino", "zone": "grid_c3_r1", "tags": ["plot"]},
      {"id": "hut", "label": "Capanna", "zone": "grid_c4_r1", "tags": ["plot", "home"]}
    ]
  },
  "tiles": {
    "table": {"grid": "hex", "columns": 5, "rows": 5, "radius": 2, "at": [0.1, 0.1, 7.8, 6.8]},
    "shared": true,
    "turns": [0],
    "list": [
      {"zone": "grid_c1_r1", "label": "Pozzo", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["water"]},
      {"zone": "grid_c2_r1", "label": "Fienile", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["farm"]},
      {"zone": "grid_c3_r1", "label": "Mulino", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["farm"],
        "if": [{"type": "compare", "value": {"zone_count": {"around": "here", "if": [{"type": "tile", "tag": "water"}]}}, "min": 1}]},
      {"zone": "grid_c4_r1", "label": "Capanna", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["home"]}
    ]
  },
  "flow": {"players": "turns", "rounds": 6, "turn": [
    {"action": "choose", "options": [
      {"id": "plot", "label": "Prenota un posto", "do": [
        {"action": "lay", "from": "hand", "down": true, "seen": true, "anywhere": true, "conditions": [{"type": "tile", "empty": true}]}
      ]},
      {"id": "build", "label": "Costruisci", "do": [
        {"action": "lay", "from": "hand", "anywhere": true, "fits": true, "replaced": "hand", "conditions": [{"type": "tile", "mine": true, "down": true}]}
      ]},
      {"id": "home", "label": "Costruisci una capanna", "do": [
        {"action": "lay", "from": "hand", "tag": "home", "anywhere": true, "tile_if": false, "conditions": [{"type": "tile", "empty": true}]}
      ]}
    ]}
  ]},
  "scoring": [
    {"type": "value", "label": "Capanne in compagnia", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "mine": true, "tag": "home"},
      {"type": "compare", "value": {"variety": {"around": "here"}, "tags": ["water", "farm", "home"]}, "min": 2}]}}},
    {"type": "value", "label": "Pozzi", "value": {"sum": {"zone_count": {"around": "here", "if": [{"type": "tile", "mine": true, "down": false}]}},
      "zones": {"groups": ["table"], "if": [{"type": "tile", "tag": "water"}]}}},
    {"type": "majority", "label": "Viale", "points": 3, "ties": false,
      "value": {"zone_count": {"line": "2_2", "toward": "2_1", "if": [{"type": "tile", "mine": true, "down": false}]}}}
  ]
}
```

- `radius` (in `table` di `tiles`, solo con `hex`): il tavolo è l'esagono di caselle a non più di tanti passi da quella in
  mezzo, al posto di tutto il rettangolo.
- `back` e `if` (di una tessera di `list`): il dorso di quella tessera, al posto di quello di tutte, e le condizioni della
  casella dove la si può mettere scoperta (come in `playable`; `"here"` è la casella).
- `lay` con `seen`: `true` (insieme a `down`): chi gioca sceglie la tessera vedendola, poi va coperta.
- `lay` con `anywhere`: `true`: la tessera va in qualsiasi casella del tavolo dove valgono le `conditions`, anche lontana
  dalle altre o al posto di una già messa; quella tolta torna, come carta, nel posto `replaced` (davanti), oppure esce dal
  gioco. Una tessera scoperta va solo dove vale anche il suo `if`, tranne con `"tile_if": false`.
- `lay` con `fits`: `true`: si scelgono solo le tessere che hanno un posto; se nessuna ce l'ha l'azione si salta. Con `tag`
  (e `from`) si scelgono solo le carte con quell'etichetta. Con `quick`: `true` (senza `auto`) il tocco sulla casella mette
  subito la tessera, nel primo modo che va, senza il pulsante.
- Nella condizione `tile`, `mine`: `true` vuol dire che la tessera l'ha messa chi ha il foglio che si guarda (`false`: un
  altro, o il gioco). Di una tessera coperta si vede di chi è.

Nell'esempio a ogni turno si prenota un posto con una carta coperta, si costruisce su un proprio posto (il mulino solo
accanto a un pozzo) o si mette una capanna dove si vuole. Una capanna vale un punto se attorno ci sono almeno due tipi
di tessere; ogni pozzo dà un punto per ogni tessera propria accanto; chi ha più tessere sul viale che va dalla casella in
mezzo verso nord prende 3 punti, a pari merito nessuno.

### Un gioco intero

Da soli, sul foglio di prova degli esempi (pagina **Crea il tuo gioco**): si tira finché si osa. Ogni turno si tirano due dadi e la somma va nel bottino; con un
doppio si perdono il bottino e un fiato; fermandosi, ogni 5 di bottino fa avanzare la sequenza. Senza fiato si perde.
Nessuna riga di codice per questo gioco: è tutto qui.

```json
{
  "counters": {
    "stamina": {"label": "Fiato", "start": 5, "min": 0, "max": 5, "show": {"zones": ["penalty_1", "penalty_2", "penalty_3", "penalty_4", "penalty_5"], "count": "missing", "look": "cross"}},
    "pot": {"label": "Bottino", "reset": "turn", "show": {"zone": "score_b", "look": "number"}}
  },
  "flow": {
    "players": "turns",
    "rounds": 16,
    "dice": {"white": {"count": 2}},
    "turn": [
      {"action": "repeat", "do": [
        {"action": "roll", "dice": "white"},
        {"action": "if", "if": [{"type": "dice_double"}], "then": [
          {"action": "set", "counter": "pot", "amount": 0},
          {"action": "add", "counter": "stamina", "amount": -1, "log": "Doppio: bottino perso"},
          {"action": "stop"}
        ]},
        {"action": "add", "counter": "pot", "amount": {"dice": "white", "read": "sum"}},
        {"action": "choose", "text": "Bottino {counter:pot}: continui?", "options": [
          {"label": "Ancora", "do": []},
          {"label": "Mi fermo", "do": [{"action": "mark_next", "group": "sequence", "amount": {"counter": "pot", "divide": 5}}, {"action": "stop"}]}
        ]}
      ]},
      {"action": "mark_next", "group": "round"}
    ],
    "end": [{"if": [{"type": "counter", "counter": "stamina", "max": 0}], "result": "lost", "text": "Senza fiato"}]
  },
  "scoring": [{"label": "C", "type": "threshold", "group": "sequence", "values": [0, 2, 5, 9, 14, 20, 27, 35]}]
}
```

Il bottino torna a 0 a ogni turno (`reset`) e si vede scritto nella casella `score_b`; il fiato perso si barra sulle
caselle `penalty`. Il turno ripete tiro e scelta finché un doppio o **Mi fermo** non escono dalla ripetizione (`stop`);
poi si segna il round.


# Quando si segna una casella

> Questa pagina spiega la voce `playable`. Le regole di un gioco stanno nella sezione
> `rules` del `game.json`, il file che il programma per creare prepara per te (pagina **Il file del gioco e il foglio**).
>
> **Le regole le scrive un'IA?** Questa pagina è già nel testo che copi con **Copia per l'IA**: non devi
> dargliela a parte.
> Tutti i passi sono nella pagina **Scrivere le regole con un'IA**.

La voce `playable` dice quando una casella si può segnare a mano. Le condizioni si scrivono per gruppo (`groups`, per
tutte le sue caselle) o per casella (`zones`); valgono tutte insieme, quelle del gruppo e quelle della casella. Una
casella senza condizioni si può segnare sempre, con una mossa, finché è libera.

```json
{
  "playable": {
    "groups": {
      "grid_c1": [{"type": "in_order"}, {"type": "dice", "value": 1}]
    },
    "zones": {
      "grid_c1_r3": [{"type": "dice_double"}]
    }
  }
}
```

Nell'esempio, nella colonna `grid_c1` si segna la prima casella libera con un dado che fa 1; la sua terza casella
vuole in più un doppio. In partita le caselle che si possono segnare con i dadi del momento si illuminano di giallo.

## Ordine

- `never`: non si segna mai a mano, solo con gli effetti (tracciati, premi, penalità).
- `in_order`: solo la prima casella libera del gruppo.
- `after_last`: da sinistra a destra saltando: nessuna casella più avanti nel gruppo è segnata (quelle saltate sono
  perse).

```json
[{"type": "never"}]
```

## Dadi

- `dice`: serve un dado con il valore `value`. Facoltativi: `dice` (gli indici dei dadi che valgono, da 0; gli altri
  no), `sum` (quanti dadi sommati fanno il valore; `0` = tutti quelli che valgono), `symbol` (un dado o una carta con
  quel simbolo, anche senza `value`).
- `dice_double`: serve un doppio.
- `row_or_column`: un dado ha il numero della riga o della colonna della casella nella griglia del gruppo (righe e
  colonne contate dall'1, dall'alto e da sinistra). Facoltativi `dice` (quali dadi) e `anywhere` (`true`: se nella
  riga e nella colonna del dado non c'è una casella libera, il dado vale per tutte le caselle libere del gruppo).
- `nearest`: si aggiunge a `dice`. Se il numero di un dado non ha più caselle libere (es. la sua colonna è piena), il dado
  vale per il numero più vicino che ne ha; tra due ugualmente vicini, per quello con più caselle libere.

```json
[
  {"type": "dice", "value": 7, "sum": 2},
  {"type": "dice", "value": 3, "dice": [0]},
  {"type": "dice", "symbol": "Stella"},
  {"type": "row_or_column", "dice": [0], "anywhere": true}
]
```

Nell'esempio, una condizione per riga: la somma di due dadi fa 7; il primo dado (indice 0) fa 3; un dado o una carta
con il simbolo **Stella**; il primo dado dice la riga o la colonna.

## Altri gruppi

- `group_complete`: il gruppo `group` deve essere tutto segnato.
- `group_open`: il gruppo `group` **non** deve essere tutto segnato.
- `min_marked`: servono almeno `count` caselle segnate nel gruppo `group`.
- `max_marked`: nel gruppo (`group`, di base quello della casella) ci sono al massimo `count` caselle segnate (`0` = si
  segna una sola casella del gruppo).
- `rounds`: solo in quei round (`rounds`, contati con quelli di preparazione).
- `uncovered`: nessuna casella segnata dei gruppi `groups` nello stesso punto del foglio (caselle una sopra l'altra).

```json
[
  {"type": "group_complete", "group": "grid_c1"},
  {"type": "min_marked", "group": "sequence", "count": 3},
  {"type": "max_marked", "count": 0},
  {"type": "rounds", "rounds": [1, 2]},
  {"type": "uncovered", "groups": ["rock"]}
]
```

Nell'esempio, una condizione per riga: la colonna `grid_c1` deve essere piena; servono almeno 3 segni in `sequence`;
del gruppo si segna una casella sola; solo nei round 1 e 2; nello stesso punto non c'è una casella segnata di `rock`.

## Numeri da scrivere

Con `write` nella casella si scrive un numero invece di una croce:

- di base il valore di un dado; con `sum` e `dice` come per `dice`, la somma;
- `times`: il numero moltiplicato (es. `2` = il doppio);
- `face`: la somma dei dadi uguali a quella faccia;
- `combo`: se i dadi formano la combinazione si scrivono i punti `points` (o, senza, la somma dei dadi), altrimenti `0`
  (la casella si barra). Combinazioni: `pair` (coppia), `two_pairs` (doppia coppia), `three` (tris), `four` (quattro
  uguali), `all_same` (tutti uguali), `full` (tris e coppia), `small_straight` (scala di 4), `large_straight` (scala
  di 5);
- `change`: il numero si può cambiare fino a ±N (`change_symbol`: solo con un dado o una carta con quel simbolo).

Se i numeri possibili sono più d'uno, chi gioca sceglie. Insieme a `write` valgono queste condizioni sui numeri:

- `increasing`: i numeri scritti crescono lungo il gruppo: ognuno è più alto di quelli prima (mai uguale; si può
  saltare);
- `unique_with`: il numero è diverso da quelli scritti nelle caselle `zones`;
- `unique_column`: il numero è diverso da quelli scritti nella stessa colonna del foglio;
- `at_least`: il numero non è più basso di `value` (es. il valore stampato nella casella).

```json
[
  {"type": "write", "sum": 0},
  {"type": "increasing"},
  {"type": "write", "combo": "full", "points": 15},
  {"type": "at_least", "value": 4}
]
```

Nell'esempio: si scrive la somma di tutti i dadi, e i numeri del gruppo devono crescere; in un'altra casella si scrive
15 se i dadi fanno un full, se no 0; in un'altra ancora il numero scritto deve essere almeno 4.

## Caselle vicine e risorse

- `touches`: la casella deve toccare una casella segnata (con `group`: di quel gruppo) o essere una delle `zones` di
  partenza.
- `cluster`: una mossa segna tante caselle vicine del gruppo quante ne dice un dado (`dice`: quali dadi valgono). Si
  tocca la prima, poi si segnano le altre, sempre attaccate. Si può solo se ci stanno.
- `cost`: segnarla costa `amount` risorse della fila `group`: le risorse disponibili sono le caselle segnate e non
  ancora barrate, e segnando se ne barrano tante.

```json
[
  {"type": "touches", "zones": ["start_1"]},
  {"type": "cluster", "dice": []},
  {"type": "cost", "group": "coins", "amount": 2}
]
```

Nell'esempio, una condizione per riga: si parte da `start_1` e si continua accanto ai segni; una mossa segna tante
caselle attaccate quante ne dice un dado qualsiasi; segnare costa 2 monete della fila `coins`.

## Forme, percorsi e simboli

- `shape`: una mossa disegna una forma di una carta girata o di un dado (pagina **Il round**). Si tocca la prima casella,
  poi le altre della forma; la forma si può spostare e, se il mazzo lo permette, girare e capovolgere. Ogni casella
  prende il simbolo della carta.
- `path`: una mossa disegna il pezzo di percorso di un dado o di una carta, girato come sceglie chi gioca. Deve
  collegarsi con una linea dello stesso tipo a un pezzo vicino o stare in una delle `zones` di partenza, e non può
  toccare una linea di un altro tipo. Con `free`: `true` va dove si vuole.
- `draw`: una mossa disegna nella casella il simbolo di un dado (la scritta della faccia) o di una carta. Con `cross`
  il simbolo è quello di un altro dado (un dado dice dove, l'altro cosa). Con `setup` (un elenco di simboli) nel round
  di preparazione si sceglie tra quei simboli, ognuno una volta.
- `fits`: una forma intera ha posto, con `grid`, `shape`, `touching`, `turn` e `mirror` come nell'azione `place` (pagina
  **Il round**). Non guarda una casella: va bene nei pulsanti e negli `if` del `flow`, per esempio per scegliere solo un
  dado la cui forma ha posto: `{"type": "fits", "grid": "yard", "shape": "sprout", "touching": "marked"}`.
- `step`: la casella è a un passo dalla casella segnata per ultima tra quelle dei gruppi `from` (di base quelli di
  `grid`), come un segnalino che lascia la traccia. `grid`: i gruppi della griglia (righe e colonne dal disegno);
  `directions` (facoltativo): le direzioni, tra `"n"`, `"e"`, `"s"`, `"w"` (di base tutte); `distance` (facoltativo,
  un numero o un valore): quanti passi in linea retta (di base 1); `wrap` (facoltativo, un valore): se non è 0 i bordi
  opposti si toccano. Senza caselle segnate non vale. Esempio: `{"type": "step", "grid": "path", "directions": ["n", "s"]}`.
- `at`: la casella sta alla colonna `column` e alla riga `row` (due valori, per esempio due dadi) della griglia dei
  gruppi `grid` (righe e colonne dal disegno). Facoltativi: `columns` e `rows`, i numeri stampati sopra le colonne (da
  sinistra) e accanto alle righe (dall'alto), di base 1, 2, 3…; `any`, un valore che vale ogni colonna e ogni riga;
  `block`, un valore N: vale anche ogni altra casella del riquadro N × N (contato dall'alto a sinistra) di una casella
  giusta (0 = solo le caselle giuste). Senza `column` vale ogni colonna, senza `row` ogni riga. Esempio, il dado rosso
  dice la colonna e il blu la riga, numerate 1 2 3 2 1, e il 6 vale tutte:
  `{"type": "at", "grid": "yard", "column": {"die": "red"}, "row": {"die": "blue"}, "columns": [1, 2, 3, 2, 1], "rows": [1, 2, 3, 2, 1], "any": 6}`.

```json
[
  {"type": "shape"},
  {"type": "path", "zones": ["port_1"], "free": false},
  {"type": "draw", "cross": true, "setup": ["Torre", "Ponte"]}
]
```

Nell'esempio, una condizione per riga: una forma delle carte; un pezzo di percorso che parte da `port_1`; il simbolo
dell'altro dado, e nella preparazione una **Torre** e un **Ponte**.

## Valori e contatori

Queste condizioni guardano dei numeri: i contatori (pagina **Effetti, azioni e poteri**), le caselle segnate, il round.

- `counter`: il contatore `counter` è tra `min` e `max` (uno dei due o tutti e due, compresi; numeri o valori, es.
  `"min": {"counter": "goal"}`), oppure è uno dei numeri di `in`. È una scorciatoia di `compare` con
  `"value": {"counter": …}`: le due forme valgono uguale.
- `compare`: il valore `value` è tra `min` e `max` (numeri o valori), oppure è uno dei numeri di `in` (numeri o valori).
- `payable`: chi gioca può pagare il costo `cost`, un nome di `costs` (pagina **Il round**, **Pagare un costo**).
- `marked`: del gruppo `group` (o delle caselle `zones`) sono segnate almeno `min` caselle (con `max`: al massimo).
- `any`: vale almeno una delle condizioni di `of`; `all`: valgono tutte (serve dentro `any` e `not`); `not`: non ne
  vale nessuna. In `of` vanno le condizioni che
  guardano solo il foglio (ordine, altri gruppi, round, caselle vicine, valori e `dice_double`), non quelle che
  scelgono un dado o un numero da scrivere.

Un **valore** è un numero calcolato durante la partita. Si scrive come un numero oppure con una di queste voci:

- `counter`: il valore del contatore;
- `marked`: quante caselle del gruppo sono segnate;
- `available`: le risorse a disposizione di una fila (caselle segnate e non barrate, come per `cost`);
- `round` con `true`: il numero del round;
- `players` con `true`: quanti giocano (con `"in"` solo chi non è fuori dalla partita; pagina **Il round**, **Un giocatore fuori dalla partita**);
- `seat` con `true`: il posto al tavolo di chi gioca, da 0 (es. il secondo e il terzo partono con qualcosa in più);
- `option` con l'`id` di un'opzione della partita: il valore scelto nella preparazione (es. `{"option": "level"}`; pagina
  **Il file del gioco e il foglio**, **Opzioni della partita**);
- `formula` con il nome di una formula (sotto): un conto scritto una volta sola;
- `rank` con un altro valore: il posto in classifica, o il premio di quel posto (sotto, **Posto in classifica e premi**);
- `score` con `true`: i punti del foglio adesso (per le condizioni e la fine, non nelle voci di punteggio);
- `random` con due numeri o valori: un numero a caso tra i due, compresi (es. `{"random": [1, 3]}` al posto di una
  tabella che serve solo a tirare). Va nelle azioni del corso della partita, non nelle condizioni dei pulsanti (si
  tirerebbe ogni volta che si guardano). In **Impara a giocare** prende il primo numero del prossimo tiro di `throws`;
- una voce di punteggio che misura il foglio, es. `{"largest_region": ["field"]}` (la macchia più grande) o
  `{"per_unmarked": "trap"}` (le caselle vuote): pagina **I punti**, **Voci come valori**.

Facoltativi, in quest'ordine: `times` (per: un numero o un altro valore), `divide` (diviso, per difetto), `plus` (più:
un numero o un altro valore, es. `{"die": "jump", "plus": {"counter": "boots"}}`), `abs` con `true` (senza segno: −3
diventa 3), `mod` (il resto della divisione: con `"mod": 4` il valore va da 0 a 3), `min` (il valore non scende sotto) e
`max` (non sale sopra). Anche `mod`, `min` e `max` possono essere un altro valore: il più piccolo tra due contatori è
`{"counter": "coins", "max": {"counter": "room"}}`.

```json
{"action": "set", "counter": "gap", "amount": {"counter": "left", "plus": {"counter": "right", "times": -1}, "abs": true, "min": 1, "max": 6}}
```

Nell'esempio `gap` diventa la differenza tra `left` e `right`, senza segno, ma almeno 1 e al massimo 6.

Un conto che serve in più punti (un prezzo, un limite, una forza) si scrive una volta sola in `formulas`, una voce delle regole,
con un nome, e si legge con `{"formula": "<nome>"}` ovunque va un valore, o con `{formula:<nome>}` nei testi:

```json
{"formulas": {
  "price": {"counter": "level", "times": 2, "min": 1, "changes": [{"amount": -1, "if": [{"type": "marked", "group": "star", "min": 3}]}]},
  "hand_limit": 5
}}
```

Nell'esempio `price` è il doppio del livello, uno in meno con tre stelle segnate, mai sotto 1; `hand_limit` è 5. `changes` è un
elenco di aggiunte, ognuna con `amount` (un numero o un valore) e, se serve, `if`; `min` e `max` valgono alla fine, dopo le
aggiunte. Alla stessa formula possono aggiungere qualcosa le carte in gioco (pagina **Il round**, **Carte che valgono
finché sono in gioco**): per questo conviene scrivere come formula anche un numero fisso che una carta cambia. Una formula
si calcola dove la si legge, con la casella o la carta di quel momento, e può leggerne un'altra, mai sé stessa.

### Posto in classifica e premi

`rank` mette i giocatori in ordine per un valore, letto sul foglio di ognuno: chi è più avanti prende un premio, chi ha offerto di più
comincia, chi ha meno punti gioca per primo. Vale il posto: 1 per chi ne ha di più, poi 2, 3… Con il corso della partita (`flow`) si usa
in ogni momento, non solo alla fine. Facoltativi:

- `least`: quanto serve almeno per entrare in classifica (chi ha meno vale 0 e non prende premi), es. `1` = chi ha 0 è fuori;
- `low` con `true`: è primo chi ha **meno**;
- `then`: un elenco di valori che contano a parità, uno dopo l'altro (è avanti chi ne ha di più; con `"times": -1` chi ne ha meno);
- `prizes`: un elenco di numeri o valori, il premio del primo posto, del secondo… Il valore non è più il posto ma il premio (0 per i
  posti senza premio);
- `ties`, chi è pari in tutto: `"share"` (di base) ha lo stesso posto e i posti dopo si saltano (1, 1, 3); `"last"` ha l'ultimo dei
  posti occupati (2, 2, 3: con due primi pari nessuno prende il primo premio); `"split"`, solo con `prizes`, si divide i premi di quei
  posti, per difetto;
- `place` (al posto di `prizes` e `ties`): vale il **posto al tavolo**, da 0, di chi sta in quella posizione, −1 se non c'è nessuno; a parità
  in tutto è avanti chi siede prima. Serve dove va un giocatore: in `player`, in `next`, in un contatore.

```json
[
  {"action": "each", "zones": {"groups": ["region"]}, "do": [
    {"action": "add", "counter": "coins", "player": "all", "amount": {"rank": {"counter": "crew", "zone": "here"}, "least": 1, "ties": "split", "prizes": [6, 3]}}]},
  {"action": "add", "counter": "coins", "player": {"rank": {"counter": "power"}, "low": true, "then": [{"seat": true}], "place": 1}, "amount": 2}
]
```

Nell'esempio, per ogni regione, chi ci ha più squadre (almeno una) prende 6 monete e il secondo 3, a pari merito divise; poi 2 monete a
chi ha meno forza, a parità a chi siede più avanti nel giro. Con `"player": "all"` i premi si calcolano tutti prima di darli.

Nel corso della partita (`flow`, pagina **Il round**) un valore legge anche i dadi tirati nel turno (prima del tiro i
dadi valgono 0):

- `die`: l'unico dado del gruppo, solo per i gruppi di un dado; con `assign` il dado che si sta usando, e con
  `"read": "place"` il suo posto nel gruppo, da 1 (es. i primi due dadi di un gruppo danno cose diverse dagli altri).
- `dice` con `read`:
  - `"sum"`: la somma; `"best"`: il più alto; `"worst"`: il più basso;
  - `"count"`: quanti fanno almeno `at_least` e/o al massimo `at_most` (numeri o valori);
  - `"pairs"`: quante coppie;
  - `"tens"`: con due dadi, il primo le decine e il secondo le unità (da 11 a 66);
  - `"first"`: con `at_least` e/o `at_most` come `"count"`, il posto (da 1) del primo dado che ci sta, 0 se nessuno;
  - `"hand"`: la mano dei dadi come al poker (più è alto, migliore è la mano); si confronta con una mano scritta, es.
    `{"hand": [5, 5, 5, 2, 2]}`, con `compare`. `ranks` (facoltativo, uguale nella mano tirata e in quella scritta) è
    l'ordine dei tipi di mano dal migliore, tra `five`, `four`, `full`, `straight` (almeno cinque dadi tutti diversi e
    di fila), `three`, `two_pairs`, `pair` e `high`; a parità di tipo contano prima le facce ripetute di più, poi le
    più alte.
- `places` (posti da 1, es. `[1, 2]`): si leggono solo quei dadi del gruppo.

Altri valori, per meccaniche particolari:

- con le linee (`line`, pagina **Il round**): `isolated` con `by` (quante caselle segnate dei gruppi di `isolated` sono
  chiuse dalle linee tra le caselle di `by`: separate da ogni altra e con attorno solo linee; toccare il bordo in un
  punto va bene) e `unused` (quante caselle dei gruppi non reggono nessuna linea);
- con le pedine sul foglio: `tokens` (quante pedine, pagina **Pedine**, dove ci sono anche le loro condizioni `token`,
  `distance` e `reach`);
- con i contatori per casella e le mappe (pagina **Effetti, azioni e poteri**): `counter` con `zone`, `written`,
  `zone_count`, `spread` e `steps`; con le linee tracciate, `trail`;
- ciò che non cambia mai di una casella (un posto: una casella, `"touched"`, `"here"` o `{"token": …}`): `data` con
  `zone` (la proprietà fissa della casella, scritta nella sua voce `data`, pagina **Il file del gioco e il foglio**; senza
  `zone` la casella che si controlla o quella appena toccata) o con `card` (quella della carta davanti al posto);
  `column` e `row` (la colonna e la riga della casella nel suo gruppo, da 1, ricavate dal disegno) e `index` (il posto
  della casella nel suo gruppo, da 1). Una proprietà che non c'è vale 0. Es. `{"data": "cost", "card": "market_2"}`,
  `{"column": "touched"}`.

Esempi: `{"die": "red"}`, `{"dice": "white", "read": "sum", "plus": 1}`,
`{"dice": "white", "read": "count", "at_least": 5}`.

```json
[
  {"type": "counter", "counter": "coins", "min": 3},
  {"type": "compare", "value": {"marked": "star", "divide": 2, "plus": 1}, "min": 2},
  {"type": "marked", "zones": ["bonus_star_1", "bonus_star_2"], "max": 0},
  {"type": "any", "of": [{"type": "dice_double"}, {"type": "marked", "group": "star", "min": 3}]}
]
```

Nell'esempio, una condizione per riga: servono almeno 3 monete; metà delle stelle segnate, più uno, fa almeno 2;
nessuna delle prime due caselle `bonus_star` è segnata; serve un doppio oppure almeno 3 stelle segnate.

## Il motivo dei tocchi a vuoto

Se chi gioca tocca una casella che non si può segnare, la riga che dice che cosa fare dice il perché, con le parole della
condizione che manca. I nomi dei gruppi nelle frasi sono i `label` dei gruppi: vale la pena scriverli.


# Effetti, azioni e poteri

> Questa pagina spiega le voci `effects`, `counters`, `actions` e `powers`. Le regole di un gioco stanno nella sezione
> `rules` del `game.json`, il file che il programma per creare prepara per te (pagina **Il file del gioco e il foglio**).
>
> **Le regole le scrive un'IA?** Questa pagina è già nel testo che copi con **Copia per l'IA**, tranne
> la parte sui contatori. Se l'IA chiede anche quella, copiala con **Copia una parte del manuale…** (scheda
> **Regole** del programma per creare).
> Tutti i passi sono nella pagina **Scrivere le regole con un'IA**.

## Effetti a catena

Un effetto fa qualcosa da solo quando succede un evento: la voce `effects` è un elenco di effetti, ognuno con
l'evento (`when`) e le azioni (`do`).

```json
{
  "effects": [
    {"when": "group_completed", "group": "grid_c1", "do": [{"action": "mark", "zone": "star_c1"}, {"action": "mark_next", "group": "sequence"}]},
    {"when": "round_ended", "do": [{"action": "mark_next", "group": "round"}]},
    {"when": "passed", "do": [{"action": "mark_next", "group": "penalty"}]},
    {"when": "dice_double", "do": [{"action": "extra_move", "amount": 1}]}
  ]
}
```

Gli eventi:

- `zone_marked`: si segna una casella (con `zone`: quella casella; con `group`: una casella del gruppo).
- `group_completed`: il gruppo `group` è tutto segnato.
- `count_reached`: le caselle segnate arrivano a `count`; si contano quelle con l'etichetta `tag`, quelle del gruppo
  `group` o quelle elencate in `zones` (una sola delle tre).
- `round_ended`: finisce un round.
- `round_started`: appena lanciati i dadi; con `rounds` (es. `[3, 6, 9]`) solo in quei round, contati senza la
  preparazione.
- `passed`: chi gioca conferma senza aver fatto mosse; con `roller`: `true` solo se è chi ha lanciato.
- `dice_double`: all'inizio del round, se i dadi hanno un doppio.
- `symbol_used`: una mossa ha usato un dado o una carta con il simbolo `symbol`.
- `counter_changed`: cambia un contatore (sotto, **Contatori**).
- `zone_touched`: nel corso della partita (`flow`) chi gioca tocca una casella con l'azione `touch`, anche quando il
  tocco non la segna (con `zone` o `group` come `zone_marked`): così ogni casella fa la sua cosa, anche toccata più
  volte.
- `signal`: nel corso della partita (`flow`) un'azione `signal` ha dato il segnale con lo stesso nome (voce `signal`). Serve
  per ciò che il gioco chiama con un nome suo, come **hai costruito** o **hai vinto uno scontro**.

Ogni effetto può avere `if`: le condizioni che non guardano una casella (contatori, valori, caselle segnate, `any`,
`all`, `not`…); se non valgono l'effetto non fa niente. Esempio: `{"when": "zone_marked", "zone": "gem_3", "if":
[{"type": "counter", "counter": "lamp", "min": 1}], "do": [{"action": "mark_next", "group": "treasure"}]}` dà un
tesoro solo con la lampada accesa.

Le azioni (`action`):

- `mark`: segna la casella `zone`.
- `mark_next`: segna la prossima casella libera del gruppo `group` (con `amount`: le prossime N). Con `write` nelle caselle segnate si scrive un valore
  (**Valori e contatori**, pagina **Quando si segna una casella**), come in un segnapunti a numeri: es. `"write": {"dice": "roll", "read": "best"}`.
  Con `"spent": true` le caselle segnate si barrano subito (es. un mostro scappato in una fila di mostri).
- `spend`: barra `amount` risorse della fila `group` (un numero o un valore; di base 1): le prime caselle segnate e
  non ancora barrate, come la condizione `cost`. Se sono meno, barra quelle che ci sono.
- `mark_at`: segna la casella della griglia `grid` (un gruppo o un elenco) alla colonna `column` e alla riga `row`
  (numeri o valori, da 1; righe e colonne dal disegno del foglio). Se c'è già un segno non succede niente.
- `extra_move`: `amount` mosse in più in questo round.
- `close`: a fine round chiude il gruppo `group` per tutti: dopo nessuno lo segna più.
- `add`, `set`: cambiano un contatore (sotto, **Contatori**).
- `signal`: dà il segnale `signal`, un nome scelto da chi crea (es. `{"action": "signal", "signal": "harvest"}`): scattano gli
  effetti che lo aspettano, quelli del gioco e quelli delle carte in gioco (pagina **Il round**, **Carte che valgono finché
  sono in gioco**).
- `bonus`: un segno in omaggio da scegliere tra le caselle dei gruppi `targets`. Non consuma mosse né dadi e si usa
  subito, prima di confermare. `label` è il suo nome (es. **Stella**); `ignore` sono le condizioni che non contano
  (es. `["dice"]`); con `symbol` la casella prende quel simbolo; con `after_moves`: `true` si sceglie dopo aver fatto
  le mosse del round.

```json
{"when": "count_reached", "tag": "star", "count": 3, "do": [{"action": "bonus", "label": "Stella", "targets": ["grid_c1", "grid_c2"], "ignore": ["dice", "in_order"]}]}
```

Nell'esempio, quando un giocatore ha segnato 3 caselle con l'etichetta `star` riceve una **Stella**: segna una casella
qualsiasi delle colonne `grid_c1` o `grid_c2`, senza dado e senza seguire l'ordine.

Gli effetti si concatenano: una casella segnata da un effetto può completare un gruppo, che fa scattare un altro
effetto. Una catena che non finirebbe mai (un contatore che si aumenta da solo) si ferma da sé.

## Contatori


Un contatore è un numero che l'app tiene per ogni giocatore: monete, vite, mosse rimaste. Ha un nome nel file
(la chiave), un valore di partenza e, se servono, un minimo e un massimo. Sul foglio si vede come chi gioca lo
segnerebbe a matita.

```json
{
  "counters": {
    "coins": {"label": "Monete", "start": 0, "max": 9, "show": {"zone": "score_b", "look": "number"}},
    "lives": {"label": "Vite", "start": 5, "min": 0, "max": 5, "show": {"zones": ["penalty_1", "penalty_2", "penalty_3", "penalty_4", "penalty_5"], "count": "missing", "look": "cross"}}
  }
}
```

- `label`: il nome per chi gioca; `start`: il valore di partenza (di base 0); `min`, `max`: i limiti, facoltativi. Un
  valore che andrebbe oltre si ferma al limite.
- `show` (facoltativo): come si vede sul foglio.
  - Con `zones` (caselle in fila) e `count`: `"value"` (di base: segnate le prime tante caselle quanto il valore),
    `"missing"` (segnate quelle che mancano al massimo, es. le vite perse barrate; serve `max`) o `"position"`
    (segnata solo la casella del valore, come un segnalino su un tracciato; la prima casella vale `min`, di base 0)
    o `"log"` (un registro, come un conto tenuto a matita: la prima casella ha il valore di partenza stampato e si
    barra al primo cambio, poi ogni valore nuovo si scrive nella casella dopo e quello prima si barra; finite le
    caselle restano scritti gli ultimi; non con `scope` né con `seats`).
    `look` è il segno: `cross` (di base), `circle`, `fill`, `strike`, `dot`, `star` o `cube` (un cubetto colorato,
    come su un tracciato: va bene con `color` e `position`); oppure un elenco, un segno per casella della fila (la
    stessa casella può tornare: con `"zones": ["target_a", "target_a"]` e `"look": ["circle", "cross"]` a 1 la casella
    si cerchia, a 2 si cerchia e si barra). Con `die` il valore lo tiene un dado disegnato, come sul tavolo: fino a 6
    nella prima casella di `zones`, da 7 a 12 nella seconda, e così via (solo con `count` `"value"`, non con `seats`).
  - Con `zone` (una casella): il valore scritto dentro (`look`: `number`); con `when`: `"end"` solo a partita finita.
  - Con `seats` al posto di `zones`: una fila per posto al tavolo (tutte lunghe uguali), ognuno vede il suo valore
    nella sua fila (es. le schede dei personaggi su un tabellone comune). `from` (con `position`): il valore della prima
    casella, se non è `min`. `color`: il colore del segno, al posto di quello del giocatore.
- `public` (facoltativo): `true` = sul foglio di ognuno si vede anche il valore degli altri, ognuno nel colore di chi
  lo ha (con `seats`, nelle caselle del suo posto).
- `scope` (facoltativo, solo con `flow`): `"player"` (di base, uno per giocatore) o `"shared"` (uno solo per tutto il
  tavolo, per esempio una riserva comune). C'è anche `"zone"`, uno per casella, che non chiede il `flow`: è spiegato sotto,
  in **Contatori per casella**.
- `reset` (facoltativo, solo con `flow`): `"turn"` o `"round"`, il contatore torna a `start` all'inizio di ogni turno
  o di ogni round (valori che durano un turno), senza far scattare `counter_changed`.
- `keep` (facoltativo, solo con `"scope": "shared"` e senza `reset`): `true` = il gioco ricorda il valore da una partita
  all'altra. È spiegato sotto, in **Ricordare da una partita all'altra**.
- `choice` (facoltativo): `true` = il contatore ricorda soltanto che cosa ha scelto chi gioca (per esempio quale carta ha il bordo
  colorato). Cambiarlo non è una mossa: **Annulla** non lo guarda e la scelta si cambia dal tavolo. Mai per un valore che conta nel gioco.

I contatori cambiano con due azioni degli effetti: `add` aggiunge `amount` al contatore `counter` (un numero negativo
toglie), `set` lo porta ad `amount`. Con `player` (solo con `flow`) cambia il contatore di un altro giocatore (pagina **Il round: dadi, carte e fine della partita**, **Un altro
giocatore**); con `"player": "all"` lo cambia a ogni giocatore, e `amount` si calcola sul foglio di ognuno (es.
`{"action": "add", "counter": "coins", "player": "all", "amount": {"marked": "star"}}`: ognuno prende una moneta per
ogni stella che ha segnato lui). `amount` è un numero o un valore (pagina **Quando si segna una casella**, **Valori e
contatori**). Quando un contatore cambia scatta l'evento `counter_changed`, con `counter`; con `at_least` e `at_most`
solo quando il valore ci arriva (prima non c'era, ora sì).

```json
[
  {"when": "zone_marked", "group": "star", "do": [{"action": "add", "counter": "coins", "amount": 2}]},
  {"when": "group_completed", "group": "sequence", "do": [{"action": "set", "counter": "lives", "amount": 5}]},
  {"when": "counter_changed", "counter": "coins", "at_least": 9, "do": [{"action": "mark_next", "group": "sequence"}]}
]
```

Nell'esempio ogni stella segnata dà 2 **Monete**; completando la sequenza le **Vite** tornano 5; quando le monete
arrivano a 9 si segna la prossima casella della sequenza.

I contatori valgono anche nelle condizioni (`counter`, `compare`) e nei punti (voce `counter`). Le risorse si
possono tenere in due modi: con una fila di caselle da segnare e barrare (condizione `cost`) o con un contatore. Scegli il
primo se sul foglio c'è quella fila, il secondo se basta un numero.

### Ricordare da una partita all'altra

Serve per le campagne e per i premi che si sbloccano: quale capitolo si gioca, una chiave trovata, il tesoro messo da parte.
Con `"keep": true` una partita nuova comincia dal valore con cui è finita quella prima. `start` vale solo la prima volta.

```json
{
  "counters": {
    "chapter": {"label": "Capitolo", "scope": "shared", "start": 1, "min": 1, "max": 5, "keep": true},
    "silver_key": {"label": "Chiave d'argento", "scope": "shared", "min": 0, "max": 1, "keep": true}
  }
}
```

- Il valore si ricorda quando la partita **finisce**, anche se si perde. Una partita lasciata a metà non cambia niente.
  Aumenta il contatore prima dell'azione `end`.
- Per ciò che si ha o non si ha usa un contatore da 0 a 1, come la chiave. Le condizioni `counter` e le azioni `add` e `set`
  sono le solite: nella preparazione (`setup`) un `if` guarda che cosa è già sbloccato.
- Ognuno ha i suoi progressi sul proprio dispositivo. Online valgono quelli di chi ospita la partita.
- **Impara a giocare** e le prove di **Controlla** partono sempre da `start`.
- Chi gioca non deve segnare niente. Quando c'è qualcosa di ricordato, nella pagina del gioco compare **Azzera i progressi**,
  che elenca i `label` dei contatori: scrivi nomi che si capiscono da soli.

### Contatori per casella

Con `"scope": "zone"` il contatore ha un valore per ogni casella del foglio, non per giocatore: il terreno disegnato in
un esagono della mappa, quante volte si è passati da un incrocio, una casella già visitata. Il valore di partenza è
`start`; `start_zones` dà il valore di alcune caselle già stampate sul foglio (es. `{"cell_c3": 2}`). Non vanno insieme a
`reset`, `public` e `hidden`. Con `shared`: `true` (solo con `flow`, a turno) i valori sono gli stessi per tutti i
giocatori, come su una mappa comune.

```json
{
  "counters": {
    "soil": {"label": "Terreno", "scope": "zone", "start": 0, "start_zones": {"cell_c3": 2},
      "show": {"look": ["stamp", "stamp", "text"], "stamps": ["legend_a", "legend_b", ""], "texts": ["", "", "X"]}}
  }
}
```

- `show` (facoltativo): come si vede nelle caselle il cui valore è almeno 1 e diverso da quello di partenza (le caselle
  stampate restano come sono). `look` è un segno per tutti i valori o un elenco, un segno per valore (il primo per 1,
  il secondo per 2…): `cross`, `circle`, `fill`, `strike`, `dot`, `star`, `outline` (il contorno della casella),
  `die` (un dado con quel valore; con `faces`, il nome di un altro contatore per casella, il numero del dado è il
  valore di quello nella stessa casella e questo valore sceglie solo segno e colore),
  `stamp` (ricopia la casella della legenda di `stamps` per quel valore, com'è disegnata sul foglio) o `text` (scrive
  la voce di `texts` per quel valore, o il numero; con `"look": ["text"]` e senza `texts` si scrive ogni numero
  diverso da quello di partenza, anche 0 e sotto zero). `color`: un colore, o uno per valore, al posto di quello del
  giocatore. `area` (`[x, y, larghezza, altezza]` in parti della casella, da 0 a 1): i segni `text`, `cross`, `circle`,
  `star`, `outline`, `stamp`, `die` e `dot` solo in quella parte (con `outline`, il bordo di quella parte: es. la riga che vale adesso).

Le azioni `add` e `set` dicono quale casella con `zone` (un posto, sotto) o `zones` (una scelta di caselle, sotto);
senza, la casella appena toccata. Con più caselle `amount` può essere un elenco: la prima casella prende il valore
numero `from` dell'elenco (di base 0, anche un valore come un dado), le altre i seguenti, ricominciando dall'inizio
quando l'elenco finisce. Nelle condizioni e nei valori `counter` guarda la casella che si sta controllando (in
`touch`, `playable`, nei bersagli di `assign`), oppure quella di `zone`. Il valore `written` conta le caselle con un
valore diverso da quello di partenza (es. un punto per ogni casella disegnata).

```json
[
  {"action": "set", "counter": "soil", "zones": {"around": {"token": "scout"}}, "amount": [1, 2, 1, 3, 1, 2], "from": {"die": "map"}},
  {"action": "add", "counter": "soil", "zone": "touched", "amount": 1}
]
```

Nell'esempio le caselle attorno alla pedina `scout` prendono, in senso orario, i valori dell'elenco a partire da quello
del dado `map`; la casella toccata aumenta di 1.

### Contatori che seguono un pezzo

I danni di una creatura, il carico di un camion, le cariche di un attrezzo: il numero è del pezzo, non della casella, e
va dove va lui. È un contatore con `"scope": "zone"` e in più `with`:

- `"with": "cards"`: ogni carta ha il suo valore. Il posto vuol dire la carta davanti; con `"here"` e `"this"`, dove si
  parla di una carta precisa (nel `do` di `each` con `cards`, nell'`if` che sceglie una carta, negli effetti di una carta), vuol dire
  quella, anche in mezzo alle altre. Il valore resta girando la carta e passa con lei a un altro giocatore. `places` (facoltativo) è
  l'elenco dei posti in cui il valore dura: quando la carta sta altrove torna a `start`, così gli scarti non vanno azzerati a mano;
- `"with": ["<tipo>", …]`: ogni pedina di quei tipi (`tokens`) ha il suo. Il posto vuol dire la prima di quelle pedine sulla
  casella; `{"token": "<tipo>"}` la trova ovunque sia. Una pedina tolta perde il suo valore, una nuova parte da `start`.

```json
{
  "counters": {
    "wear": {"label": "Usura", "scope": "zone", "with": "cards", "places": ["bench"], "min": 0,
      "show": {"look": "text", "color": "#a02010", "area": [0.62, 0.7, 0.34, 0.26]}},
    "load": {"label": "Carico", "scope": "zone", "with": ["cart"], "min": 0, "max": 4, "show": {"look": "text", "when": "always"}}
  }
}
```

Si leggono e si cambiano come ogni contatore per casella (`add`, `set`, `counter`, `total`, `written`…). Dove non c'è un pezzo che lo porta
il valore è quello di partenza e non cambia. `show` è quello dei contatori per casella, con in più `"when": "always"` per vedere anche il valore di
partenza. Sulle carte si vede nella parte `area` di quelle scoperte sul tavolo; sulle pedine è una targhetta con il numero o la voce di
`texts` (`look` è `text`, senza `area`). Non vanno con `start_zones`, `shared` (nei posti in comune il valore delle carte è già di tutti; per le
pedine lo dice il loro `shared`) né con l'azione `fall`.

```json
[
  {"action": "add", "counter": "load", "zone": {"token": "cart"}, "amount": 1},
  {"action": "each", "cards": {"groups": ["bench"]}, "if": [{"type": "compare", "value": {"counter": "wear"}, "min": {"data": "strength"}}],
    "do": [{"action": "move_cards", "card": "here", "from": "here", "to": "scrap"}]}
]
```

Nell'esempio il carro prende 1 carico, ovunque sia; poi ogni carta del banco con tanta usura quanta è la sua resistenza va tra i rottami.

### Posti e scelte di caselle

Le azioni e i valori che guardano le caselle di una mappa (contatori per casella, pedine) usano i collegamenti tra le
caselle (`links`, pagina **Il file del gioco e il foglio**). Un **posto** è una casella sola: il suo nome, `"touched"` (la casella appena
toccata), `"here"` (dentro una condizione, la casella che si sta controllando) o `{"token": "..."}` (dove sta la prima
pedina del tipo; con `with` e `without` la prima con quelle etichette, es. `{"token": "scout", "with": ["chosen"]}`). Una **scelta** è un elenco di caselle, in
ordine:

- un elenco di caselle scritte, oppure un posto;
- `{"around": ...}`: le caselle vicine al posto; con `"steps": [2, 3]` quelle da 2 a 3 passi. Prima le più vicine e,
  a pari passi, in senso orario a partire da quella più a nord. Con `if` (condizioni come in `playable`) solo quelle
  dove valgono;
- `{"zones": [...]}` o `{"groups": [...]}` con `if`: le caselle dove valgono le condizioni;
- `{"path": ..., "to": {"zones": [...]}}` (o `groups`): la strada più corta dal posto (compreso) alla casella più
  vicina tra quelle;
- `{"column": ...}`: il posto e le sue vicine sopra e sotto (con `if`, solo quelle dove valgono);
- `{"sight": ...}`: le caselle che si vedono dal posto in linea retta, in ogni direzione dei collegamenti, fino al bordo
  (il posto non c'è). Con `stop` (condizioni) lo sguardo si ferma alla prima casella dove valgono, che resta fuori; con
  `if` contano solo le caselle dove valgono. Senza `stop`, su una griglia collegata di lato, sono tutte le altre caselle
  della stessa riga e della stessa colonna;
- `{"straight": ..., "to": ...}`: le caselle in linea retta tra i due posti, nella stessa riga o colonna, senza il primo e
  fino al secondo compreso; nessuna se non sono in linea. `to` può essere anche una scelta di caselle: allora fino alla
  prima di loro che sta in linea. Con `count` le prime N, a partire dal primo posto;
- `{"box": ..., "columns": N, "rows": M}`: le caselle della griglia del posto a non più di N colonne e M righe da lui,
  riga per riga, il posto compreso (con `if`, solo quelle dove valgono). `"columns": 1, "rows": 1` = il posto e le otto
  attorno, anche in diagonale; `"columns": 99, "rows": 0` = tutta la sua riga;
- `{"outside": ...}`: le caselle su cui danno le porte della tessera in vista nel posto (pagina **Il round: dadi, carte e
  fine della partita**, **Porte e passi dritti**);
- `{"corners": ...}`: i punti d'incontro attorno a una tessera (pagina **Il round: dadi, carte e fine della partita**, **Angoli delle tessere e pedine in
  cammino**); in un gioco senza tessere, le caselle collegate che stanno sugli angoli del posto (per esempio gli incroci
  attorno a un triangolo del sentiero);
- `{"line": ..., "toward": ...}`: le caselle in linea retta da un bordo all'altro che passano dal posto `line` e dalla sua
  vicina `toward` (tutti e due un posto o una scelta, di cui vale la prima casella), in ordine; se le due caselle non
  sono vicine, solo il posto. Es. la fila scelta da chi gioca, segnata con un contatore per casella: `{"line": "middle",
  "toward": {"groups": ["map"], "if": [{"type": "counter", "counter": "arrow", "min": 1}]}}`.

Ogni scelta fatta con un dizionario può avere anche `from` (un valore: la casella da cui si comincia, da 1, poi le
seguenti ricominciando dalla prima) e `count` (un valore: solo le prime tante). L'ordine è: si gira l'elenco con `from`, si
tolgono le caselle dove `if` non vale, si prendono le prime `count`. Con `from` e `count` si sceglie anche una casella per
numero, senza `if`: `{"groups": ["beds"], "from": {"counter": "turn"}, "count": 1}`. Es. tre caselle vuote di una fila a
partire da quella del dado: `{"zones": ["ring_1", "ring_2", "ring_3", "ring_4"], "if": [{"type": "counter", "counter":
"filled", "max": 0}], "from": {"die": "start"}, "count": 3}`.

I valori (pagina **Quando si segna una casella**, **Valori e contatori**) che guardano posti e scelte:

- `zone_count`: quante caselle ha una scelta; per esempio le vicine ancora vuote:
  `{"zone_count": {"around": {"token": "scout"}, "if": [{"type": "counter", "counter": "soil", "max": 0}]}}`;
  o, in una condizione, quante lampade illuminano la casella che si controlla, se i muri fermano la luce:
  `{"zone_count": {"sight": "here", "stop": [{"type": "counter", "counter": "wall", "min": 1}], "if": [{"type": "counter",
    "counter": "lamp", "min": 1}]}}`;
- `spread`: quante caselle di una scelta si possono prendere insieme senza mai due nella stessa riga o colonna (es. per
  sapere se c'è ancora posto per una torre in ogni riga);
- `steps` con `to`: quanti passi dal posto alla casella più vicina tra quelle (-1 se non ci si arriva);
- con un contatore per casella e una scelta in `zones`, `total`: la somma dei valori delle caselle, es.
  `{"total": "digit", "zones": ["top_1", "top_2"]}`;
- allo stesso modo `number`: le cifre delle caselle lette in ordine come un numero (3, 1 e 5 fanno 315), es.
  `{"number": "digit", "zones": ["top_1", "top_2", "top_3"]}`;
- `lowest` e `highest`: il valore più basso e quello più alto tra le caselle della scelta (0 se non ce n'è nessuna), es. il
  vaso con meno acqua: `{"lowest": "water", "zones": {"groups": ["beds"], "if": [{"type": "counter", "counter": "seed",
  "min": 1}]}}`;
- `sum` con una scelta in `zones`: la somma di un valore calcolato in ogni casella della scelta, che dentro il valore è
  `"here"`. Es. un punto ogni due caselle segnate attorno a ogni pozzo: `{"sum": {"zone_count": {"around": "here", "if":
  [{"type": "counter", "counter": "seed", "min": 1}]}, "divide": 2}, "zones": {"groups": ["beds"], "if": [{"type":
  "counter", "counter": "well", "min": 1}]}}`;
- con le tessere, `variety` con `tags`: quante etichette dell'elenco ci sono tra le tessere scoperte della scelta, es.
  quanti colori diversi attorno alla casella: `{"variety": {"around": "here"}, "tags": ["red", "blue", "green"]}`.

### Misure sulla mappa

L'azione `measure` scrive in un contatore per casella una misura presa da una o più caselle di partenza: i passi che
servono per arrivarci o che cosa si vede. Si fa il conto una volta sola; le condizioni e le scelte che vengono dopo leggono il
contatore, anche su mappe grandi.

```json
[
  {"action": "measure", "counter": "walk", "from": {"token": "scout"}, "what": "steps", "first": "side", "if": [{"type": "counter", "counter": "puddle", "max": 0}]},
  {"action": "measure", "counter": "seen", "from": {"token": "scout"}, "what": "sight"},
  {"action": "measure", "counter": "clear", "from": {"token": "scout"}, "what": "sight", "block": [{"type": "counter", "counter": "hedge", "min": 1}]}
]
```

- `counter`: un contatore con `"scope": "zone"`. Le caselle dove non si arriva, o che non si vedono, tornano al suo `start`:
  per i passi conviene `"start": -1`.
- `from`: un posto o una scelta di caselle.
- `"what": "steps"` (anche se non si scrive): quanti passi sui collegamenti, 0 nelle caselle di partenza. Con `if` si entra
  solo nelle caselle dove le condizioni valgono; con `"first": "side"` il primo passo non può essere in diagonale. Con
  `"lines": true` i passi sono sulle linee tracciate (`line`, pagina **Il round**) invece che sui collegamenti; con `stop`
  (condizioni) nelle caselle dove valgono si arriva ma non si va oltre (quelle di partenza non fermano mai): per esempio
  una rete di strade che non attraversa i villaggi degli altri.
- `climb` (solo con i passi), es. `{"counter": "level", "up": 1, "down": 2}`: un passo sale al massimo di `up` e scende al
  massimo di `down` nei valori di quel contatore per casella, per esempio le altezze delle tessere (pagina **Il round**,
  **Tessere da spostare**). `up` e `down` possono essere valori calcolati, sulla casella da cui parte il passo.
- `cost` (solo con i passi): quanto costa entrare in ogni casella, al posto di 1. Di solito è un dato della casella
  (`{"data": "terrain"}`: 1 il prato, 2 il bosco) o un contatore per casella; 0 è un passo gratis. Con `across` un passo tra due
  caselle precise, in tutti e due i versi, costa in più: un fiume, un passo di montagna, un pedaggio. Il contatore riceve il costo
  della strada che costa meno.
- `"what": "sight"`: 1 nelle caselle che si vedono da quelle di partenza, che invece restano fuori. Una casella si vede se
  almeno una linea dritta da un suo angolo a un angolo dell'altra non attraversa nessun muro (`walls`, pagina **Il file del
  gioco e il foglio**); caselle segnate e pedine non fermano lo sguardo. Con `block` (condizioni) fermano lo sguardo anche le
  caselle dove valgono, come una siepe o un edificio: una casella non si vede se la linea dritta tra i centri delle due
  caselle ne attraversa una (sfiorarne il bordo non conta); quelle caselle invece si vedono.

Nell'esempio la pedina `scout` evita le pozzanghere: un tocco con la condizione `{"type": "counter", "counter": "walk",
"min": 1, "max": 4}` la porta al massimo a quattro passi, e con `seen` almeno a 1 solo dove vede; `clear` vale 1 solo
dove in mezzo non c'è una siepe.

Quando il terreno conta, il contatore dice quanti punti movimento servono:

```json
{"action": "measure", "counter": "walk", "from": {"token": "scout"}, "cost": {"data": "terrain"}, "across": [{"between": ["field_4", "field_9"], "cost": 2}]}
```

Il tocco che muove la pedina chiede `{"type": "counter", "counter": "walk", "min": 1, "max": {"counter": "energy"}}`, e nel suo `do`
si toglie quel costo prima di spostarla: `{"action": "add", "counter": "energy", "amount": {"counter": "walk", "zone": "touched",
"times": -1}}`.

**Colpi su una griglia.** Con `"what": "aim"` la misura dice, per ogni casella di una griglia, quanto costa colpirla da una
casella di partenza e mandarla fino a un'uscita del bordo, come una biglia spinta verso una buca. Serve ai giochi dove
un tiro è più difficile se è lungo, se ci sono cose in mezzo o se l'angolo è stretto.

```json
[
  {"action": "measure", "what": "aim", "counter": "effort", "obstacles": "in_way", "from": {"zones": ["pond_1", "pond_2", "pond_3", "pond_4", "pond_5", "pond_6"], "if": [{"type": "counter", "counter": "frog", "min": 1}]},
    "zones": {"groups": ["pond"], "if": []}, "block": [{"type": "counter", "counter": "leaf", "min": 1}],
    "exits": {"pond_1": "nw", "pond_3": "ne", "pond_4": "sw", "pond_6": "se"},
    "costs": {"before": 2, "after": 1, "exit": 1, "straight": -1, "square": 1, "bank": 1}}
]
```

- `from`: la prima casella della scelta è quella che colpisce. `zones`: la griglia (righe e colonne si ricavano dal disegno);
  un passo va in una delle otto caselle attorno.
- `block`: le condizioni delle caselle che stanno in mezzo (quella che colpisce non sta mai in mezzo).
- `exits`: le uscite, ognuna una casella del bordo con la direzione in cui si esce: `n` (in alto), `ne`, `e` (a destra),
  `se`, `s` (in basso), `sw`, `w` (a sinistra), `nw`. Senza `exits` si misura solo fino alla casella colpita.
- Il costo di base sono i passi dalla casella che colpisce a quella colpita e da lì all'uscita, per la strada più corta che
  non esce da una riga o da una colonna per poi tornarci. `costs` aggiunge (o toglie, con un numero negativo): `before`
  per ogni casella in mezzo nel primo tratto, `after` per ognuna nel secondo (l'uscita compresa), `exit` per l'uscita,
  `square` se la casella colpita parte a 90° (e allora il primo tratto dev'essere libero), `straight` se le tre sono in
  fila dritta, di lato o in diagonale, con l'uscita nella stessa direzione e niente in mezzo. La casella colpita non torna
  mai indietro: la direzione del suo primo passo non fa meno di 90° con quella da cui arriva il colpo.
- `bank`: vale anche un colpo di sponda, per una strada qualsiasi tra caselle libere, con questo costo in più (senza
  `square` né `straight`).
- `clear`: `true` = solo i colpi senza niente in mezzo. Senza, il colpo che costa meno (a pari costo, quello con meno cose
  in mezzo).
- `obstacles` (facoltativo): un altro contatore per casella, dove si scrive quante caselle stanno in mezzo nel colpo scelto.
  Dove non c'è un colpo, i due contatori tornano al loro `start`: per il costo conviene un numero alto, es. `"start": 99`.

Nell'esempio la rana colpisce le altre caselle dello stagno; un tocco con la condizione `{"type": "counter", "counter":
"effort", "max": 6}` sceglie solo i colpi che costano al massimo 6, e il valore `{"counter": "in_way", "zone": "touched"}`
dice quante foglie c'erano in mezzo.

### Valori che si avvicinano

L'azione `approach` sposta i valori di uno o più contatori per casella verso un posto, un passo alla volta sui
collegamenti, per la strada più corta: inseguitori che si avvicinano a chi gioca, acqua che scende verso uno scolo.

```json
[
  {"action": "approach", "counters": ["wolf", "crow"], "to": {"token": "scout"}, "steps": 1, "if": [{"type": "counter", "counter": "rock", "max": 0}]}
]
```

- `counter` (uno) o `counters` (più d'uno): contatori con `"scope": "zone"`. In ogni casella si sposta ciò che c'è oltre il
  valore di partenza; arrivando si somma a ciò che c'è già.
- `to`: un posto o una scelta di caselle (la più vicina). Lì i valori restano.
- `steps` (un numero o un valore, di base 1): quanti passi fa ogni valore.
- `if` (facoltativo): si passa solo dalle caselle dove le condizioni valgono; da dove `to` non si raggiunge non si
  muove niente.

Nell'esempio lupi e corvi fanno un passo verso la pedina `scout`, mai attraverso le caselle con un masso.

### Linee come una rete

Le linee tracciate tra le caselle (azione `line`, pagina **Il round**) fanno una rete: due caselle unite da una linea sono a un passo.

```json
[
  {"action": "line", "from": "touched", "to": {"around": "touched", "hour": 12, "counterclockwise": true, "if": [{"type": "distance", "zones": "touched", "lines": true, "at_least": 2}]}, "color": "#2a6fb0"},
  {"action": "set", "counter": "harvest", "amount": {"trail": {"token": "scout"}, "worth": "fruit", "stop": [{"type": "counter", "counter": "fence", "min": 1}]}}
]
```

- L'azione `line` con `from` e `to` al posto di `ends` traccia da sé una linea dalla prima casella della scelta `from`
  (di solito un posto) alla prima casella della scelta `to`; se una delle due manca, o se la linea c'è già, non succede
  niente. `color` (facoltativo) è il colore della linea, al posto di quello del giocatore; con `"linked": true` la linea
  si traccia solo se le due caselle sono collegate; con `"erase": true` si cancella la linea che c'è. È la stessa azione
  delle linee che tocca chi gioca: le linee sono le stesse e valgono gli stessi valori (`isolated`, `unused`, `trail`).
  `draw_line` è il nome di prima della linea che si traccia da sé, e si legge ancora.
- In `around`, `"lines": true` conta i passi sulle linee tracciate invece che sui collegamenti. `hour` (da 1 a 12, come
  su un orologio: 12 in alto, 3 a destra) dice da quale direzione si comincia a girare e `"counterclockwise": true` fa girare
  in senso antiorario: serve per le regole come **la prima vicina libera, partendo dall'alto**.
- La condizione `distance` (pagina **Pedine**) con `"lines": true` conta i passi allo stesso modo: le caselle che le linee non
  raggiungono sono lontanissime.
- `{"trail": <posto>, "worth": "<contatore per casella>"}` è il percorso migliore lungo le linee che comincia dal posto e
  non passa mai due volte dalla stessa casella: quello con la somma più alta di quel contatore (senza `worth`, quello con
  più caselle). Con `stop` (condizioni) si arriva alle caselle dove valgono ma non si va oltre. Come valore è il totale, la
  casella di partenza compresa; come scelta sono le caselle del percorso in ordine. Nella scelta, con `last` (condizioni),
  c'è solo l'ultima casella del percorso dove valgono; se i percorsi migliori sono più d'uno, una per ognuno (solo quelle
  più vicine alla fine).

Nell'esempio, dalla casella toccata parte un sentiero blu verso la prima vicina non ancora unita a lei, girando in senso
antiorario dall'alto; poi il contatore `harvest` prende la frutta del sentiero migliore che comincia dalla pedina
`scout`, senza superare gli steccati.

## Azioni con un limite per round

Nei giochi dove ogni round si fanno cose diverse (es. **raccogli** una volta e **costruisci** una volta), la voce
`actions` divide le mosse: ogni mossa a mano appartiene all'azione del suo gruppo, con un numero di mosse per round.
Con le azioni si segnano a mano solo le caselle dei loro gruppi (le altre con effetti, segni in omaggio e poteri).

```json
{
  "actions": [
    {"name": "collect", "label": "Raccogli", "groups": ["fruit", "wood"], "per_round": 1, "mandatory": false},
    {"name": "build", "label": "Costruisci", "groups": ["house"], "per_round": 1, "mandatory": true, "after": "collect"}
  ]
}
```

- `name`: il nome nel file (unico); `label`: il nome per chi gioca.
- `groups`: i gruppi dell'azione (un gruppo sta in una sola azione).
- `per_round`: quante mosse di questa azione in un round.
- `mandatory`: `true` = a fine round bisogna averla fatta, se c'era una casella possibile.
- `after` (facoltativo): il nome di un'azione scritta prima nell'elenco, che va fatta per prima. Finché quella ha una
  casella possibile questa aspetta. Senza `after` le azioni si fanno nell'ordine che si vuole.

Nel round, `on_double` dice quali azioni col doppio ignorano i dadi (`free`) o non si fanno (`skip`).

## Poteri

Un potere è un segno da spendere: ogni casella segnata e non ancora spesa del gruppo `group` è un potere a
disposizione. Usarlo vale una mossa (se non è `free`): si segna una casella dei gruppi `targets` senza guardare le
condizioni elencate in `ignore`. La casella del potere resta segnata e viene barrata (spesa).

```json
{
  "powers": [
    {"group": "star", "label": "Jolly", "targets": ["grid_c1", "grid_c2", "grid_c3", "grid_c4", "grid_c5", "grid_c6"], "ignore": ["dice"]}
  ]
}
```

Facoltativi:

- `free`: `true` = non consuma la mossa.
- `when`: `"any"` (di base), `"double"` (solo col doppio) o `"no_double"` (mai col doppio).
- `effect`: invece di segnare una casella fa altro:
  - `extra_action`: una mossa in più dell'azione `action`; con `free_action` l'azione indicata ignora i dadi in
    questo round;
  - `skip_action`: l'azione `action` non si fa in questo round;
  - `replace`: toglie l'ultimo segno del round tra i `targets` e dà un segno in omaggio tra i `targets`;
  - `reroll`: chi lancia ha un rilancio in più;
  - `extra_die`: una mossa in più, anche con un dado già usato (con le azioni, dell'azione `action`);
  - `set_die`: il dado `die` (indice, da 0) vale per chi lo usa il numero che sceglie, in questo round.

```json
[
  {"group": "potion", "label": "Pozione", "effect": "reroll", "targets": []},
  {"group": "key", "label": "Chiave", "effect": "set_die", "die": 0, "targets": []}
]
```

Nell'esempio, ogni **Pozione** segnata vale un rilancio in più; ogni **Chiave** segnata fa scegliere il valore del
primo dado.

In partita i poteri disponibili sono pulsanti accanto alle azioni.


# I punti

> Questa pagina spiega le voci `scoring`, `tiebreak` e `lowest_wins`. Le regole di un gioco stanno nella sezione
> `rules` del `game.json`, il file che il programma per creare prepara per te (pagina **Il file del gioco e il foglio**).
>
> **Le regole le scrive un'IA?** Questa pagina è già nel testo che copi con **Copia per l'IA**: non devi
> dargliela a parte.
> Tutti i passi sono nella pagina **Scrivere le regole con un'IA**.

La voce `scoring` è l'elenco delle voci di punteggio: i punti di un giocatore sono la loro somma. Ogni voce ha un
`type`, un `label` (il nome della voce nel riquadro dei punti, di solito la lettera stampata sul foglio) e i dati del
suo tipo. I punti si vedono durante la partita voce per voce (**Info**) e a fine partita.

**Un gioco senza punti** non ha la voce `scoring`: si vince o si perde e basta (con la fine del corso della partita,
sezione **Il corso della partita** della pagina **Il round: dadi, carte e fine della partita**, o con l'obiettivo delle pedine). Allora l'app non mostra punti né i migliori
punteggi, e la fine dice **Vittoria** o **Sconfitta**. Non aggiungere punti che il regolamento non ha.
Se i punti ci sono solo in tanti, ogni voce ha `"if": [{"type": "compare", "value": {"players": true}, "min": 2}]`: da soli il
gioco non mostra punti e finisce con **Vittoria** o **Sconfitta**.

```json
{
  "scoring": [
    {"label": "B", "type": "per_complete_group", "groups": ["grid_c1", "grid_c2"], "points": 3},
    {"label": "C", "type": "threshold", "group": "sequence", "values": [0, 2, 5, 9, 14, 20, 27, 35]},
    {"label": "E", "type": "per_marked", "group": "penalty", "points": -3}
  ]
}
```

Una voce che parla di un gruppo, con `only_complete`: `true`, vale solo se il gruppo è completo.

Con `if` (le condizioni che non guardano una casella, come negli `if` degli effetti, pagina **Effetti, azioni e poteri**) la voce vale solo se le condizioni
valgono a fine partita; altrimenti non compare. Per esempio gli obiettivi tirati all'inizio: ognuno è una voce con
`"if": [{"type": "marked", "zones": ["goal_2"], "min": 1}]`.

Con `box` (una casella) i punti della voce si scrivono a matita in quella casella a fine partita (più voci con la
stessa casella si sommano); `score_box`, accanto a `scoring`, è la casella del totale. Queste caselle non si segnano
a mano: in `playable` il loro gruppo è `never`.

## Caselle segnate

- `per_marked`: `points` per ogni casella segnata del gruppo `group` (o delle caselle `zones`). Punti negativi per le
  penalità.
- `per_unmarked`: `points` per ogni casella rimasta vuota del gruppo `group` (o delle `zones`).
- `per_available`: `points` per ogni casella segnata e non barrata (es. le risorse rimaste).
- `per_complete_group`: `points` per ogni gruppo completo tra `groups`.
- `largest_region`: `points` per ogni casella della macchia più grande: caselle segnate dei gruppi `groups` (anche
  quelle stampate) attaccate di lato, nella griglia di quei gruppi.
- `threshold`: il valore di `values` che corrisponde all'ultima casella segnata del gruppo (la prima casella = il primo
  valore).
- `count_table`: il valore di `values` che corrisponde a quante caselle del gruppo sono segnate (1 = il primo; oltre
  l'ultimo vale l'ultimo). Con `groups` al posto di `group` la tabella vale per ogni gruppo e i punti si sommano (es.
  10 punti per ogni riquadro tutto segnato).
- `counter`: i punti del contatore `counter` (pagina **Effetti, azioni e poteri**): `points` per ogni unità, oppure `values` come in
  `count_table` (il valore 1 = il primo; oltre l'ultimo vale l'ultimo, 0 o meno non dà punti).
- `first_complete`: per ogni gruppo di `groups` completato, `first` punti a chi l'ha completato per primo (anche in
  tanti nello stesso round), `later` a chi dopo. Con `sets` (elenchi di caselle, es. le colonne) ogni elenco conta come
  un gruppo.
- `times_lowest`: per ogni casella segnata di `group`, i punti del gruppo che ne ha meno tra `groups` (i punti di un
  gruppo sono la somma delle altre voci che lo nominano).

```json
[
  {"label": "Frutta", "type": "count_table", "group": "fruit", "values": [1, 3, 6, 10, 15]},
  {"label": "Colonne", "type": "first_complete", "groups": [], "sets": [["a_1", "a_2", "a_3"], ["b_1", "b_2", "b_3"]], "first": 5, "later": 2},
  {"label": "Gufi", "type": "times_lowest", "group": "owl", "groups": ["fruit", "wood", "stone"]}
]
```

Nell'esempio: 1, 3, 6, 10 o 15 punti per 1, 2, 3, 4 o 5 frutti segnati; 5 punti a chi completa per primo la colonna
`a` o la colonna `b`, 2 a chi dopo; ogni gufo vale i punti del gruppo che ne fa meno tra frutta, legno e pietra.

## Valori e maggioranze

- `value`: i punti sono il valore `value` (pagina **Quando si segna una casella**), es. i pezzi rimasti per il loro prezzo.
- `majority`: `points` a chi ha il valore `value` più alto di tutti (e più di 0); a pari merito i punti si dividono
  (per difetto), con `"split": false` li prende intero ognuno, con `"ties": false` non li prende nessuno. Da soli:
  `points` se il valore arriva ad `alone` (di base 1).

Con un premio anche per il secondo e il terzo, o dato durante la partita, c'è il valore `rank` (pagina **Quando si segna una casella**, **Posto in
classifica e premi**): `{"type": "value", "value": {"rank": {"marked": "star"}, "least": 1, "prizes": [10, 6, 3]}}`.

```json
[
  {"label": "Biscotti venduti", "type": "value", "value": {"marked": "cookie", "times": {"counter": "price"}}},
  {"label": "Più stelle", "type": "majority", "value": {"marked": "star"}, "points": 10, "alone": 5}
]
```

Nell'esempio: ogni biscotto segnato vale il prezzo del contatore; 10 punti a chi ha più stelle (da soli con almeno 5).

## Voci come valori

Le voci che misurano il foglio (`per_marked`, `per_unmarked`, `per_available`, `per_complete_group`, `largest_region`,
`threshold`, `count_table`, `sum_values`, `last_value`, `sum_bonus`, `per_symbol`, `largest_area`, `areas`,
`full_lines`, `networks`, `longest_path`, `open_ends`, `route`, `route_count`, `fenced_areas`, `largest_fenced_area`)
sono anche **valori**: si scrivono `{"<type>": {…}}` (i dati della voce) ovunque va un valore (condizioni `compare`,
contatori, testi, la voce `value`). Valgono i punti che darebbe la voce; senza `points`, le voci che contano qualcosa
per `points` valgono 1 per ogni cosa contata (caselle, aree, righe). Al posto dei dati basta il gruppo (un testo, per
`group`) o l'elenco dei gruppi (per `groups`). Nei dati non vanno `type`, `label`, `if` e `box`. Le voci restano valide
anche come prima, e danno gli stessi punti del loro valore:
`{"type": "largest_region", "groups": ["a"], "points": 2}` vale come
`{"type": "value", "value": {"largest_region": ["a"], "times": 2}}`. Il valore di `row_areas` è
`{"sum_values": <fila del tracciato>}`; `first_complete` e `times_lowest` restano solo voci.

```json
[
  {"label": "Macchia", "type": "value", "value": {"largest_region": ["field"], "times": 2}},
  {"label": "Bonus", "type": "value", "value": {"per_unmarked": "trap", "times": -1, "min": -5}}
]
```

Nell'esempio: 2 punti per ogni casella della macchia più grande di `field`; -1 per ogni casella vuota di `trap`, al
massimo -5. Per una condizione: `{"type": "compare", "value": {"largest_region": ["field"]}, "min": 4}`.

## Numeri scritti

- `sum_values`: la somma dei numeri scritti nel gruppo `group`.
- `last_value`: l'ultimo numero scritto nel gruppo `group`.
- `sum_bonus`: `points` se la somma dei numeri scritti nei gruppi `groups` arriva ad `at_least`.

```json
[
  {"label": "Totale", "type": "sum_values", "group": "row_1"},
  {"label": "Bonus", "type": "sum_bonus", "groups": ["row_1", "row_2"], "at_least": 40, "points": 10}
]
```

Nell'esempio: i numeri della prima riga si sommano; se le prime due righe insieme fanno almeno 40 ci sono 10 punti in
più.

## Simboli e aree

Per i giochi dove le caselle prendono un simbolo (forme delle carte, simboli dei dadi):

- `per_symbol`: `points` per ogni casella con il simbolo `symbol`; con `touching` (un simbolo o un gruppo) solo quelle
  accanto a una casella con quel simbolo o di quel gruppo; con `touching_all` (un elenco) solo quelle accanto a tutti.
- `largest_area`: `points` per ogni casella dell'area più grande di caselle vicine con il simbolo `symbol`.
- `areas`: `points` per ogni area di almeno `size` caselle vicine con il simbolo `symbol`.
- `full_lines`: `points` per ogni riga o colonna tutta segnata della griglia dei gruppi `groups`; `lines` è `"rows"`,
  `"columns"` o `"both"`.
- `row_areas`: punti scritti a ogni fine round su un tracciato (`track`): la somma dei dadi dice quale riga della
  griglia (`groups`) conta (`rows`: le somme di ogni riga, dall'alto); ogni area di caselle vicine con lo stesso simbolo
  che tocca la riga dà la somma dei punti stampati nelle sue caselle (`values`: casella → punti); `symbols`: i simboli
  che contano (vuoto = tutti). La voce vale la somma dei numeri scritti sul tracciato.

```json
[
  {"label": "Foreste", "type": "largest_area", "symbol": "Foresta", "points": 1},
  {"label": "Torri", "type": "per_symbol", "symbol": "Torre", "points": 2, "touching": "Ponte"},
  {"label": "Righe", "type": "full_lines", "groups": ["map"], "points": 5, "lines": "both"}
]
```

Nell'esempio: 1 punto per ogni casella della foresta più grande; 2 punti per ogni torre accanto a un ponte; 5 punti per
ogni riga o colonna piena della mappa.

## Percorsi

- `networks`: per ogni rete (caselle collegate tra loro dai percorsi) i punti di `values` secondo quante uscite tocca
  (`exits`: le caselle d'uscita; 1, 2, 3… uscite; oltre l'ultimo vale l'ultimo).
- `longest_path`: `points` per ogni casella del percorso più lungo del tipo di linea `line`, senza ripassare.
- `open_ends`: `points` (di solito negativi) per ogni linea che finisce verso una casella vicina senza collegarsi
  (verso il bordo no).
- `route`: i capolinea sono caselle segnate dei gruppi `ends` riconosciute dal simbolo; la coppia `from`–`to` vale
  `points` se collegata, più `per_cell` per ogni casella del percorso più corto; con `bonus` (un gruppo) e
  `bonus_points`, punti in più se il percorso più corto passa da una casella coperta da quel gruppo.
- `route_count`: i punti di `values` secondo quanti capolinea (dei gruppi `ends`) sono collegati a una casella
  segnata del gruppo `to_group`.

```json
[
  {"label": "Reti", "type": "networks", "exits": ["exit_1", "exit_2", "exit_3"], "values": [0, 4, 8, 12]},
  {"label": "Sentiero", "type": "longest_path", "line": "Sentiero", "points": 1},
  {"label": "Errori", "type": "open_ends", "points": -1},
  {"label": "1-2", "type": "route", "ends": ["port"], "from": "1", "to": "2", "points": 4, "per_cell": 0, "bonus": "", "bonus_points": 0}
]
```

Nell'esempio: una rete vale 0, 4, 8 o 12 punti se tocca 1, 2, 3 o più uscite; 1 punto per casella del sentiero più
lungo; −1 per ogni linea lasciata a metà; 4 punti se il porto **1** e il porto **2** sono collegati.

## Recinzioni

Per i fogli con tratti tra i punti (caselle con il segno `line`) che chiudono aree:

- `fenced_areas`: le aree chiuse dai tratti segnati del gruppo `group`; ognuna vale il valore di `values` secondo
  quante caselle del gruppo `items` (es. alberi stampati) ci sono dentro (1, 2, 3…; nessuna = 0). Facoltativi
  `walls` (gruppi di tratti sempre chiusi, es. una siepe stampata) e `border` (`true` = il bordo della griglia chiude).
- `largest_fenced_area`: `points` per ogni quadretto dell'area chiusa più grande (con `group`, `walls`, `border`).

```json
{"label": "Aree", "type": "fenced_areas", "group": "fence", "items": "tree", "values": [1, 3, 6, 10], "walls": [], "border": true}
```

Nell'esempio un'area chiusa con 1, 2, 3 o più alberi dentro vale 1, 3, 6 o 10 punti; il bordo del foglio conta come
chiuso.

## Spareggio

`tiebreak` è un elenco di voci come quelle di `scoring`, che non si sommano: a parità di punti vince chi ne fa di
più, nell'ordine. Se sono pari anche lì, il posto è lo stesso.

```json
{"tiebreak": [{"label": "Area più grande", "type": "largest_fenced_area", "group": "fence", "points": 1}]}
```

## Vince il punteggio più basso

Con `"lowest_wins": true` nelle regole vince chi fa meno punti, e i migliori punteggi vanno dal più basso. Serve ai
giochi che contano qualcosa da tenere basso: errori, tempo, danni. Lo spareggio resta com'è: a parità vince chi ne fa di
più.

Chi perde con una fine del corso della partita che ha `"score": false` non entra nei migliori punteggi e in classifica
va dopo gli altri: così una partita persa presto non diventa il punteggio migliore.

```json
{"lowest_wins": true, "scoring": [{"label": "Errori", "type": "counter", "counter": "errors", "points": 1}]}
```


# Pedine


> Questa pagina spiega le voci `pieces` e `tokens`. Le regole di un gioco stanno nella sezione
> `rules` del `game.json`, il file che il programma per creare prepara per te (pagina **Il file del gioco e il foglio**).
>
> **Le regole le scrive un'IA?** Se il gioco ha le pedine, l'IA ti chiederà questa pagina: copiala con **Copia
> una parte del manuale…** (scheda **Regole** del programma per creare) e incollala nella chat.
> Tutti i passi sono nella pagina **Scrivere le regole con un'IA**.

Per i giochi da tabellone su un foglio comune: tutti giocano sullo stesso foglio e le pedine stanno sulle caselle, una
per casella. Le pedine si muovono lungo i collegamenti tra le caselle (`links` del foglio, pagina **Il file del gioco e il foglio**). Di solito si gioca a turno
e senza dadi:

```json
{
  "round": {"dice": 0, "turns": "roller", "must_move": true},
  "players": {"min": 2, "max": 2},
  "pieces": {
    "kinds": [
      {"name": "Pedina rossa", "color": "#c0392b", "owner": 1, "start": ["field_1", "field_2"], "move": "slide", "no_trap": true},
      {"name": "Pedina blu", "color": "#3f7fc4", "owner": 2, "start": ["field_9", "field_10"], "move": "slide", "no_trap": true},
      {"name": "Segnalino", "color": "#8a5bb0", "owner": 0, "start": ["track_1"], "move": "track", "track": "track", "capture": {"to": "out"}}
    ],
    "goal": {"group": "home", "count": 5, "idle": 30}
  }
}
```

Nell'esempio si gioca in due: ognuno ha due pedine, che scivolano in linea retta lungo i collegamenti; un segnalino di nessuno gira
da solo sul gruppo `track` e porta nel gruppo `out` le pedine che circonda; vince chi porta per primo 5 pedine nel
gruppo `home`, e la partita finisce anche dopo 30 round senza arrivi.

Ogni tipo di pedina (`kinds`):

- `name` e `color`: il nome e il colore.
- `owner`: il giocatore a cui appartiene (1 = il primo); `0` = di nessuno, si muove da sola.
- `start`: le caselle dove comincia, una pedina per casella.
- `move`: come si muove:
  - `slide`: chi la possiede la porta in linea retta lungo i collegamenti finché la linea finisce o trova un'altra
    pedina, senza saltare né piegare; con `no_trap`: `true` la mossa non vale se lascia del tutto bloccata un'altra
    pedina che prima si poteva muovere;
  - `track`: dopo ogni mossa di un giocatore avanza da sola lungo il gruppo `track` (in giro, in senso orario) di tante
    caselle quante ne ha fatte la pedina appena mossa.
- `capture` (facoltativo), con `to` (un gruppo): quando si ferma e su ogni angolo della sua casella c'è una pedina, quelle
  pedine vanno nelle prime caselle libere del gruppo `to`.

`goal` (facoltativo): la partita finisce, a fine turno, quando un giocatore ha `count` sue pedine nelle caselle del
gruppo `group`; ogni sua pedina lì vale un punto. Con `idle` finisce anche quando per tanti round di fila nessuna
pedina ci arriva. Se nessuno può muovere, la partita finisce sempre.

In partita chi ha il turno tocca una sua pedina, poi la casella dove va. Lo stesso, e altro, si fa anche con le pedine
di `tokens` (sotto, **Pedine come su un tabellone**).

## Pedine sul foglio di ognuno (`tokens`)

Nei giochi con il corso della partita (`flow`, pagina **Il round**) ognuno può avere delle pedine sul suo foglio: si
mettono, si spostano sui collegamenti (`links`, pagina **Il file del gioco e il foglio**) e possono avere delle etichette (per esempio **ferma**). Si
salvano e si annullano con i segni del foglio.

```json
{
  "tokens": {
    "explorer": {"label": "Esploratore", "color": "#2e6fd6"},
    "boulder": {"label": "Masso", "color": "#7a6a5a", "shape": "square", "size": 0.12, "dim": ["stuck"]}
  },
  "flow": {
    "dice": {"move": {"count": 1, "label": "Passi"}, "slope": {"count": 1, "label": "Pendio", "color": "#444444"}},
    "setup": [
      {"action": "put_token", "kind": "explorer", "zone": "gate"},
      {"action": "put_token", "kind": "boulder", "until": 3, "random": {"groups": ["path"], "conditions": [{"type": "distance", "zones": ["gate"], "at_least": 2}]}}
    ],
    "anytime": [
      {"label": "Blocca un masso", "if": [{"type": "counter", "counter": "wedges", "min": 1}], "do": [
        {"action": "touch", "groups": ["path"], "mark": false, "skip": "Lascia stare", "conditions": [{"type": "token", "kind": "boulder", "without": ["stuck"]}, {"type": "distance", "token": "explorer", "at_most": 2}], "do": [{"action": "tag_token", "kind": "boulder", "zone": "touched", "add": "stuck"}, {"action": "add", "counter": "wedges", "amount": -1}]}
      ]}
    ],
    "turn": [
      {"action": "tag_token", "kind": "boulder", "remove": "stuck"},
      {"action": "roll", "dice": "move"},
      {"action": "touch", "groups": ["path"], "mark": false, "conditions": [{"type": "reach", "token": "explorer", "steps": {"die": "move"}, "line": true, "through": {"groups": ["path"], "free_of": ["boulder"]}}], "do": [{"action": "move_token", "kind": "explorer", "to": "touched", "trail": true}]},
      {"action": "roll", "dice": "slope"},
      {"action": "move_tokens", "kind": "boulder", "value": {"die": "slope"}, "chain": true, "still": ["stuck"], "plan": true},
      {"action": "choose", "options": [{"label": "Fai rotolare i massi"}]},
      {"action": "move_tokens", "kind": "boulder", "value": {"die": "slope"}, "chain": true, "still": ["stuck"], "hit": "explorer", "hit_tag": "hit"},
      {"action": "add", "counter": "bumps", "amount": {"tokens": "boulder", "with": ["hit"]}},
      {"action": "tag_token", "kind": "boulder", "remove": "hit"}
    ]
  }
}
```

Nell'esempio l'esploratore parte dalla casella `gate` e tre massi vanno a caso sul sentiero, ad almeno due passi
dall'ingresso. A ogni turno l'esploratore va dritto di tanti passi quanti ne dice il dado, solo sul sentiero e mai
sopra un masso, e segna le caselle che attraversa. Poi il dado del pendio: si vede dove rotoleranno i massi, si tocca
**Fai rotolare i massi** e ogni masso segue le frecce del foglio per quella faccia; chi arriva sull'esploratore si
ferma prima e conta un urto. Con un cuneo, **Blocca un masso** tiene fermo per il turno un masso vicino.

Ogni tipo di pedina (la chiave è il suo nome): `label`, `color`, `shape` (`circle`, di base, o `square`, un cubetto),
`size` (la grandezza rispetto alla casella, di base 0.13) e `dim` (etichette che la fanno vedere più chiara). Con
`"color": "player"` la pedina ha il colore di chi la ha; con `"public": true` sul foglio di ognuno si vedono anche
quelle degli altri (un tabellone comune dove ognuno muove la sua pedina). Con `picture` (una casella del foglio) dentro la
pedina tonda c'è quel disegno.

Le condizioni sulle caselle (in `touch`, nei bersagli di `assign` e in `playable`), con `with` e `without` (etichette
che la pedina deve avere o non avere):

- `token`: sulla casella c'è una pedina (del tipo `kind`, se c'è).
- `distance`: i passi sui collegamenti dalla pedina più vicina del tipo `token` (o dalle caselle di `zones` o `groups`)
  sono almeno `at_least` e/o al massimo `at_most` (numeri o valori). Con `"zones": "touched"` si contano dalla casella
  appena toccata, anche senza pedine (per esempio il secondo di due posti vicini). Senza pedine `at_least` vale sempre.
  Con `"lines": true` i passi sono le linee tracciate tra le caselle (pagina **Effetti, azioni e poteri**, **Linee come una rete**).
- `reach`: la pedina `token` arriva qui in `steps` passi (un valore), con `line` in linea dritta; entra solo nelle
  caselle dei gruppi di `through` (`groups`) e mai dove c'è una pedina dei tipi `free_of`. Con `up_to` arriva in
  al massimo `steps` passi; con `stop` (`zones` o `groups`) non va oltre quelle caselle (ci si ferma, come in un
  rifugio).

Le azioni (anche negli effetti), per le pedine del tipo `kind`; `"touched"` è la casella appena toccata:

- `put_token`: una pedina sulla casella `zone`; con `random` (`groups` o `zones` e `conditions`) ne mette a caso finché
  sono `until`, dove le condizioni valgono (se non c'è posto, su una casella libera qualsiasi).
- `move_token`: la prima pedina del tipo (con `with` e `without`) va sulla casella `to` (un posto o la prima casella di
  una scelta, pagina **Effetti, azioni e poteri**); con `trail` si segnano le caselle attraversate, con `line` si traccia una linea
  dalla casella di prima a quella nuova. Con `map` al posto di `to` (una tabella: per ogni casella, quella dove si va)
  tutte le pedine del tipo vanno dove dice la tabella per la casella in cui sono, e quelle senza voce restano lì: es.
  un nastro che porta avanti ogni pedina di una casella,
  `{"action": "move_token", "kind": "crate", "map": {"belt_1": "belt_2", "belt_2": "belt_3"}}`.
- `remove_token`: toglie le pedine del tipo (con `with` e `without`; con `zone`, solo quelle su quella casella).
- `tag_token`: `add` dà un'etichetta, `remove` la toglie, alle pedine del tipo (solo quella su `zone`, se c'è).
- `move_tokens`: ogni pedina del tipo, nell'ordine in cui è stata messa, va dove porta la freccia della sua casella
  per `value` (le frecce stanno in `arrows` del foglio, pagina **Il file del gioco e il foglio**); con `chain` continua finché la casella
  dove arriva ha la freccia per lo stesso valore nella stessa direzione. Si ferma davanti a un'altra pedina; quelle con
  un'etichetta di `still` restano ferme. Se trova la pedina di tipo `hit` si ferma prima e prende l'etichetta `hit_tag`. Con
  `plan` non si muove niente: sul foglio si vedono in rosso le strade che faranno (finché non si muovono davvero).

Il valore `tokens` conta le pedine del tipo (con `with` e `without`); con `near` solo quelle a non più di `within`
passi (di base 1) da una pedina di quel tipo, con `zones` o `groups` solo quelle in quelle caselle.

## Pedine come su un tabellone

Con le pedine di `tokens` e il corso della partita si fa tutto ciò che fa `pieces` (sopra), e lo si può cambiare: per
un gioco nuovo conviene così. Le voci che servono:

- `"shared": true` in un tipo di pedina: le pedine di quel tipo sono le stesse sul foglio di tutti; chi gioca le sposta
  per tutti (solo a turno). La preparazione (`setup`) la fa ognuno al suo primo turno: le pedine comuni si mettono solo
  se non ci sono già, con un `if` come nell'esempio.
- `reach` con `"slide": true`: la pedina arriva qui scivolando, in linea retta lungo i collegamenti finché la linea
  finisce o trova un'altra pedina, senza saltare né piegare (`steps`, `line`, `up_to` e `stop` non servono). Con
  `no_trap` (tipi di pedina) una meta non vale se dopo una pedina di quei tipi, che prima si poteva muovere, resta del
  tutto ferma.
- Il valore `{"slides": "red"}` conta le mete che hanno, scivolando, le pedine del tipo (con `with`, `without`,
  `no_trap` e `through` come sopra); con `zone` (un posto) solo quella lì, per esempio `"here"`: si toccano solo le
  pedine che possono muovere. Con 0 per tutti nessuno può muovere: una fine nel `flow`.
- `move_token` con `track` (un gruppo) e `steps` (un valore): le pedine del tipo che stanno sul gruppo avanzano di tanti
  passi, in giro in senso orario.
- `move_token` con `from` (una scelta di caselle) e `to` (una scelta): le pedine (del tipo `kind`, se c'è, se no di ogni
  tipo) che stanno sulle caselle di `from` vanno, una dopo l'altra, nelle prime caselle libere di `to`; se non ce ne
  sono più, nell'ultima.

```json
{
  "tokens": {
    "red": {"label": "Pedina rossa", "color": "#c0392b", "shared": true},
    "blue": {"label": "Pedina blu", "color": "#3f7fc4", "shared": true},
    "runner": {"label": "Segnalino", "color": "#8a5bb0", "shared": true}
  },
  "counters": {"steps": {"label": "Passi"}},
  "flow": {
    "setup": [{"action": "if", "if": [{"type": "compare", "value": {"tokens": "runner"}, "max": 0}], "then": [
      {"action": "put_token", "kind": "red", "zone": "field_1"},
      {"action": "put_token", "kind": "blue", "zone": "field_9"},
      {"action": "put_token", "kind": "runner", "zone": "track_1"}]}],
    "turn": [
      {"action": "touch", "groups": ["field"], "mark": false, "conditions": [{"type": "token", "kind": "red"}, {"type": "compare", "value": {"slides": "red", "zone": "here", "no_trap": ["red", "blue"]}, "min": 1}], "do": [{"action": "tag_token", "kind": "red", "zone": "touched", "add": "chosen"}]},
      {"action": "touch", "groups": ["field"], "mark": false, "conditions": [{"type": "reach", "token": "red", "with": ["chosen"], "slide": true, "no_trap": ["red", "blue"]}], "do": [
        {"action": "set", "counter": "steps", "amount": {"zone_count": {"straight": {"token": "red", "with": ["chosen"]}, "to": "touched"}}},
        {"action": "move_token", "kind": "red", "with": ["chosen"], "to": "touched"},
        {"action": "tag_token", "kind": "red", "remove": "chosen"}]},
      {"action": "move_token", "kind": "runner", "track": "track", "steps": {"counter": "steps"}},
      {"action": "if", "if": [{"type": "compare", "value": {"zone_count": {"corners": {"token": "runner"}, "if": [{"type": "token"}]}}, "min": {"zone_count": {"corners": {"token": "runner"}}}}], "then": [{"action": "move_token", "from": {"corners": {"token": "runner"}}, "to": {"groups": ["out"]}}]}
    ]
  }
}
```

Nell'esempio le pedine sono di tutti. Chi gioca tocca una sua pedina rossa che può muovere (prende l'etichetta
`chosen`), poi dove va scivolando, ma mai dove lascerebbe ferma un'altra pedina; i passi fatti (le caselle in linea
retta fino a lì, valore `zone_count` della scelta `straight`) fanno avanzare il segnalino sul gruppo `track`. Se ogni
angolo della casella del segnalino ha una pedina, quelle pedine vanno nel gruppo `out`. In due, il secondo giocatore fa
lo stesso con le pedine blu: un `case` sul valore `seat` (pagina **Il round**) sceglie le azioni di ognuno. Le fini si
scrivono in `end` con i valori: per esempio i suoi punti in un contatore, `{"tokens": "red", "groups": ["out"]}`.


# Impara a giocare


**Impara a giocare** è una partita guidata che insegna il gioco un passo alla volta. Chi gioca la apre dalla
pagina del gioco, con il pulsante **Impara a giocare**.

Ogni passo è un fumetto con una frase. Se il passo chiede una mossa (lanciare, segnare una casella, confermare,
scegliere), si va avanti quando chi gioca la fa; se è solo da leggere, si va avanti con **Avanti**. La casella, il dado
o il pulsante da toccare hanno un bordo giallo che respira; un dado uguale, con lo stesso numero (o la stessa scritta in vista) e lo stesso colore, va
bene lo stesso. Durante la partita
guidata si può fare solo la mossa del passo, e i dadi danno sempre i numeri che hai scritto tu: così le frasi
corrispondono sempre a ciò che si vede. L'ultimo passo è da leggere, e con **Fine** si torna al menu del gioco. La
partita guidata non si salva e non conta nei migliori punteggi.

I passi si scrivono nella voce `tutorial` del `game.json`, il file del gioco (pagina **Il file del gioco e il
foglio**). Scrivili dopo le regole, perché usano le caselle del foglio. Può scriverli anche un'IA: copia questa pagina
con **Copia una parte del manuale…** (programma per creare, scheda **Regole**), incollala nella chat e chiedi di
scrivere il `tutorial`.

```json
{
  "tutorial": {
    "players": 1,
    "seed": 1,
    "steps": [
      {"text": "Benvenuto! Ogni round si lanciano 2 dadi e con un dado si segna una casella."},
      {"text": "Nella griglia ogni colonna ha un numero.", "show": ["grid_c3"]},
      {"text": "Tocca i dadi per lanciarli.", "do": "roll", "dice": [3, 5]},
      {"text": "È uscito un 3: segna la prima casella della colonna 3.", "do": "mark", "zone": "grid_c3_r1"},
      {"text": "Tocca **Confermo** per chiudere il round.", "do": "confirm"},
      {"text": "Qui vedi i tuoi punti, voce per voce.", "at": "score"},
      {"text": "Ora sai giocare: tocca **Fine** e comincia una partita vera."}
    ]
  }
}
```

- `players`: quanti giocano, tutti sullo stesso dispositivo (di base il minimo del gioco).
- `seed`: il seme del caso, per tutto quello che i passi non scrivono.
- `sheet`: con più fogli, il `name` di quello su cui si gioca (di base il primo).
- `options`: le opzioni della partita (pagina **Il file del gioco e il foglio**, **Opzioni della partita**), es.
  `{"level": 1}`: la partita guidata le ha sempre, qualunque cosa sia scelta nella preparazione (quelle che mancano hanno
  il valore di partenza).
- `steps`: i passi, in ordine.

Ogni passo:

- `text`: la frase del fumetto. I pulsanti e i nomi citati vanno in grassetto, tra `**`, con le stesse
  parole dell'app: il pulsante di conferma si chiama **Confermo** (**Confirm** nell'app in inglese).
- `do`: cosa deve fare chi gioca: `""` o niente (solo da leggere), `"roll"` (lanciare), `"mark"` (segnare),
  `"confirm"` (confermare), `"choose"` (premere un pulsante di scelta, nel corso della partita).
- `dice`: con `"roll"`, i valori dei dadi (altrimenti dal seme).
- `zone`: con `"mark"`, la casella da toccare; `value`: il numero da scrivere (o il numero della scelta) se ce n'è più
  d'uno.
- `choice`: con `"choose"`, il pulsante da premere (il suo `id`, o `"pick:2"` e `"hold:2"` per il terzo dado del
  pannello: si conta da 0); `throws`: gli esiti dei tiri che la scelta fa, in ordine
  (`[[5, 2], [3]]`). `throws` va anche con `"mark"` e `"confirm"`, se fanno partire un tiro (per esempio i dadi che si
  tirano da soli al turno dopo).
- `player`: il giocatore che fa la mossa o di cui si guarda il foglio (di base 0, il primo).
- `show`: caselle o gruppi da far vedere sul foglio.
- `at`: dove punta il fumetto fuori dal foglio: `dice` (i dadi), `confirm` (il pulsante di conferma), `score` (i
  punti), `menu` (il menu), `players` (i giocatori), `choices` (i pulsanti delle scelte),
  `resources` (le risorse), `goals` (la linguetta degli obiettivi).

**Controlla** gioca i passi uno per uno e dice quelli che non vanno (una casella che non si può segnare con quei dadi,
una scelta che non c'è). Avvisa anche se il tutorial manca, se fa giocare un terzo turno, se con più pulsanti accesi la
frase non nomina quello giusto, se un pulsante o un posto del foglio non è mai spiegato e se una spiegazione è infilata tra
due virgole. Non può dire se il tutorial si capisce: per quello c'è la prova alla fine di questa pagina.

## Un tutorial completo e chiaro

**Il tutorial sostituisce il regolamento.** Chi lo finisce gioca una partita intera senza leggere altro e senza dubbi. Se una
regola manca o si può capire in due modi, il gioco non è finito. Non rimandare mai al regolamento.

**Tutto va spiegato bene, anche i casi rari.** Il tutorial insegna ciò che vale sempre. Ciò che riguarda una carta precisa, un caso
raro o le partite in tanti lo spiega il gioco nel momento in cui serve (**Le spiegazioni al momento giusto**, più sotto). Una
regola che non sta né qui né lì manca.

L'ordine:

- prima di tutto chi sei, che cosa vuoi ottenere e chi hai contro. Se c'è un avversario finto, di' che nessuno lo comanda, quali
  pezzi sono suoi, che cosa fa e come ti ostacola;
- poi com'è fatto un turno, in poche parole;
- poi si gioca un turno intero, al massimo due. Ogni cosa si spiega quando compare sullo schermo. Se il gioco ha due tipi di turno
  o di incontro, falli giocare tutti e due: quello che si fa con le mani si ricorda, quello che si legge soltanto no;
- poi un fumetto dice che per la prima partita si sa quello che serve e che cosa resta da vedere;
- poi quello che il turno giocato non ha mostrato e che serve in ogni partita: gli altri pulsanti, gli altri posti del foglio,
  ogni risorsa. Mai una carta dopo l'altra: di' dove si legge che cosa fa una carta, quando arriva;
- alla fine come finisce la partita, tutti i modi di vincere e di perdere e, se ci sono, come si contano i punti con un
  esempio.

Come si scrive un fumetto:

- **una sola idea**, su una sola parte dello schermo, con la freccia lì. Due idee sono due fumetti. Deve stare sullo schermo di un
  telefono accanto a ciò che indica, senza coprirlo;
- **prima l'idea, poi il nome**. Descrivi la cosa con parole comuni e dalle il nome in una frase sua. Sì: **I pezzi grigi sono di
  un avversario finto. Si chiama Rivale.** No: **I pezzi grigi sono del Rivale, un avversario finto, e restano fermi.**;
- **niente incisi**: mai una spiegazione tra due virgole, tra parentesi o tra due trattini. Se serve spiegare una parola, fai una frase
  in più;
- **ogni parola del gioco si spiega prima di usarla**: che cos'è, a che cosa serve, come si ottiene e come si perde. Vale anche per
  le icone e per i numeri stampati;
- **ogni mossa ha un perché**: che cosa cambia se la fai, che cosa perdi se scegli altro, perché qui conviene. Dopo la mossa, un
  fumetto mostra che cosa è cambiato sullo schermo;
- **di' dove finisce ogni cosa**: una risorsa che avanza resta o si perde? E quando? Di' anche su chi o su che cosa si può usare e che
  cosa succede se non si può;
- **una cosa, un nome solo**: lo stesso nome nei fumetti, sui pulsanti e nell'aiuto. Se una parola stampata vuol dire due cose,
  dillo e chiama la seconda in un altro modo;
- **tante icone chiedono una pagina di aiuto**: disegno, nome stampato e che cosa fa, una riga per icona. Il tutorial le spiega una
  volta e dice quale pulsante apre l'aiuto;
- **di' che cosa si vede davvero**: se nell'app si sceglie tra due pulsanti, non dire di girare una carta. Se due riquadri sono
  la stessa carta, dillo;
- di' sempre che cosa toccare con le parole che si vedono: il nome del pulsante tra `**`, il numero del dado, o la scritta della
  sua faccia se i dadi hanno `faces` (e il colore, se due dadi hanno lo stesso numero);
- i numeri dicono da dove vengono (**è uscito 3 sul dado nero**, non **colonna 3**), e i punti hanno un esempio
  (**ogni casella segnata vale 1 e una fila completa 5 in più**);
- ogni fumetto si capisce da solo, senza ricordare quello prima;
- le cose si chiamano sempre con la parola stampata sul foglio, sulle carte o sulle tessere, nella lingua in cui è
  stampata, così chi legge la trova. Solo quelle: le parole comuni che non sono stampate (mano, mazzo, turno, soldi) si scrivono
  nella lingua del tutorial (**hai tre carte in mano**, non **hai tre carte nella HAND**);
- le stesse regole valgono per le scritte che il tutorial fa vedere: nomi dei gruppi, dei pulsanti e dei poteri;
- frasi semplici che scorrono, come le diresti a voce a un amico. Niente parole che si capiscono in due modi e niente parole di
  contesto che il gioco non usa (**oggi** in un gioco senza giorni).

## Le spiegazioni al momento giusto

Chi comincia non può ricordare trenta carte che non ha ancora visto. Tre cose stanno quindi fuori dal tutorial: ciò che fa **una
carta precisa**, un **caso raro**, una regola che vale **solo in tanti**. Si scrivono nella voce `hints` del `game.json`, accanto a
`tutorial`. Ogni spiegazione è un fumetto che compare la prima volta che serve, durante una partita vera. Chi gioca tocca **Ho
capito** e quella non torna più. Dal menu della partita, alla voce **Spiegazioni**, le rilegge tutte, le spegne o le fa comparire
di nuovo.

```json
{
  "hints": [
    {"title": "Quattro stelle", "text": "Hai segnato quattro stelle. Con tutte le stelle prendi il premio della fila.",
     "if": [{"type": "marked", "group": "star", "min": 4}], "show": ["star"]},
    {"title": "Si gioca in tanti", "text": "Ognuno segna sul suo foglio. Tocca un nome per guardare il foglio di un altro.",
     "if": [{"type": "compare", "value": {"players": true}, "min": 2}], "at": "players"}
  ]
}
```

- `title`: il nome della spiegazione, diverso da quello delle altre. Si legge in cima al fumetto e nel menu.
- `text`: la frase, scritta con le stesse regole dei fumetti del tutorial.
- `if`: quando compare. È un elenco di condizioni che non guardano una casella (pagina **Quando si segna una casella**). Devono
  valere tutte.
- `choice`: nel corso della partita, l'`id` di un pulsante. La spiegazione compare la prima volta che si può premere. Serve almeno
  una voce tra `if` e `choice`. Se ci sono tutte e due, devono valere insieme.
- `show` e `at`: che cosa indica il fumetto, come nei passi del tutorial.

Dove va ogni cosa:

- come si vince, com'è fatto un turno, costi, risorse, posti del foglio, simboli: nel tutorial;
- come si legge una carta: nel tutorial, presto, facendolo fare su una carta vera;
- che cosa fa una carta precisa o un'icona: in `hints`, quando quella carta arriva;
- un caso raro: in `hints`, quando succede. Il testo dice che cosa è successo, perché e che cosa si può fare;
- una regola che vale solo in due o in tanti: in `hints`, con la condizione sul numero di giocatori.

**Mai dare per scontato.** Un'informazione esce dal tutorial solo se il gioco la spiega da solo, completa, nel momento in cui
serve. Prima scrivi la spiegazione in `hints`, poi togli il fumetto.

## La prova prima di finire

Prima fai l'elenco delle regole. Rileggi il regolamento e scrivi una riga per ogni regola, risorsa, simbolo, pulsante, posto del
foglio, caso raro e modo in cui la partita finisce. Accanto a ogni riga scrivi il numero del fumetto o il titolo della
spiegazione che la contiene. Una riga vuota è un testo da aggiungere.

Poi fai leggere **solo i fumetti e le spiegazioni** a chi non conosce il gioco: una persona, o un'altra IA in una conversazione nuova, senza
regolamento. Deve rispondere a queste domande:

- chi sei, chi hai contro e che cosa fa;
- come si vince e in quali modi si perde;
- che cosa si fa in un turno, passo per passo;
- a che cosa serve ogni cosa che si vede sullo schermo, come si ottiene e come si perde;
- perché ogni mossa del turno guidato conviene;
- che cosa succede in ogni caso raro dell'elenco;
- quali parole o frasi non sono chiare.

Confronta le risposte con il regolamento. Dove la risposta è sbagliata, incerta o manca, riscrivi il fumetto e rifai la prova
con un lettore nuovo. Il tutorial è finito quando non resta nessun dubbio.

I testi del tutorial, come i nomi dei gruppi, restano nella lingua in cui li scrivi.


# Scrivere le regole con un'IA

Un'IA (un assistente come Claude) può scrivere le regole del gioco al posto tuo. Questa pagina vale per qualsiasi IA con
cui parli in una **chat**: copi un testo dal programma per creare e lo incolli nella chat, poi copi la risposta e la
incolli nel programma.

Se invece hai un'IA che apre i tuoi file e avvia i programmi, come Claude Code, può creare tutto il gioco: i passi sono
nella pagina **Un'IA che crea il gioco da sola**.

Prima prova il modo più semplice: in una chat che usa i file allegati, come ChatGPT o Claude, l'IA può creare tutto il gioco
da sola se le alleghi il kit, il foglio e il regolamento. I passi sono nella pagina **Crea un gioco** del sito. Questa pagina
serve quando la chat non può avviare programmi.

## Cosa ti serve e dove si trova


- **Il programma per creare**, One Page Tabletop Creator: è gratis e separato dall'app con cui si gioca. Lo apri dal sito,
  nella pagina **Crealo tu, passo per passo**: **Apri nel browser** o **Scarica per Windows**. Tutti i pulsanti nominati in questa
  pagina sono nel programma.
- **Il foglio del gioco**: un'immagine o un PDF sul tuo computer.
- **Le regole del gioco**: il regolamento, anche in PDF, oppure una spiegazione con parole tue.
- **La chat di un'IA**, aperta in un'altra finestra o in un'altra scheda del browser.

Il manuale per l'IA non devi cercarlo: è già nel testo che copi dal programma.

## Dove sono le cose nel programma


Nella prima schermata ci sono **Crealo tu**, con il pulsante **Nuovo gioco**, e l'elenco **I tuoi giochi**. Quando apri un gioco, in alto
compaiono cinque schede:

- **Caselle**: il tuo foglio, con le caselle da segnare. **Trova** cerca le caselle; **Gruppo…** dà un nome a quelle che
  hai scelto.
- **Regole**: i pulsanti per scambiare i testi con l'IA. Dall'alto in basso:
  - **Copia per l'IA**: copia il testo da incollare nella chat;
  - **Copia una parte del manuale…**: serve se l'IA ti chiede una parte del manuale che non ha;
  - **Salva il foglio numerato…**: salva un'immagine del foglio con le caselle numerate, per un'IA che può vedere le
    immagini;
  - **Incolla le regole…**: qui incolli la risposta dell'IA.
- **Controlla**: gli errori, gli avvisi e **Le regole in frasi**. Il pulsante **Copia per l'IA** di questa scheda copia anche
  gli errori, così l'IA può correggerli.
- **Prova**: **Gioca una partita** e **Fai giocare il computer**.
- **Condividi**: **Crea il file .optgame**, cioè il gioco finito da mandare agli altri.

## I passi, uno per uno


1. **Nel programma, prima schermata**: tocca **Nuovo gioco**, scegli il foglio e dai un nome al gioco.
2. **Nel programma, scheda Caselle**: tocca **Trova**. Per togliere le caselle di troppo toccale con **Scegli**, poi tocca
   **Elimina**; quelle che mancano aggiungile con **Bacchetta** o **Rettangolo**. Poi scegli le caselle che vanno insieme (una
   riga, una colonna, un tracciato) e dai loro un nome chiaro con **Gruppo…**: l'IA userà quei nomi. Se la tua IA può vedere
   le immagini, puoi far sistemare a lei le caselle e i gruppi, e passare subito al passo 3.
3. **Nel programma, scheda Regole**: tocca **Copia per l'IA**. Il testo copiato contiene il manuale, le caselle e i gruppi
   del tuo foglio. Se la tua IA può vedere le immagini, tocca anche **Salva il foglio numerato…**.
4. **Nella chat**: incolla il testo e, se l'hai salvato, allega il foglio numerato. Poi allega o incolla il regolamento. Se
   non ce l'hai, spiega il gioco con parole tue: quanti giocano, cosa si fa in un round, come si segna ogni parte del
   foglio, quali premi ci sono, come si fanno i punti e quando finisce la partita. Qui sotto trovi un esempio.
5. **Nella chat**: l'IA risponde con le regole nel formato del programma (la sezione `rules`) e con un elenco in frasi.
   Leggi l'elenco: se una regola è sbagliata, scrivilo all'IA. Quando è tutto giusto, copia l'intera risposta.
6. **Nel programma, scheda Regole**: tocca **Incolla le regole…**. Si apre una finestra con la risposta che hai copiato; se è
   vuota, incollala tu. Tocca **Usa queste regole**: il programma le salva e apre la scheda **Controlla**.
7. **Nel programma, scheda Controlla**: leggi gli errori e **Le regole in frasi**. Se ci sono errori, o una frase è diversa
   dal regolamento, tocca **Copia per l'IA** in questa scheda, incolla il testo nella chat e spiega che cosa non va. Poi
   ripeti i passi 5 e 6.
8. **Nel programma, scheda Prova**: gioca una partita. Se qualcosa non funziona come dovrebbe, spiegalo all'IA nella chat e
   ripeti i passi 5 e 6. Quando il gioco è a posto, apri la scheda **Condividi** e tocca **Crea il file .optgame**.

Un esempio di come spiegare il gioco nella chat (passo 4):

> Ecco il mio gioco. Si gioca da 1 a 4. Ogni round chi lancia tira due dadi e tutti usano gli stessi dadi. La griglia
> ha sei colonne, gruppi da `grid_c1` a `grid_c6`: con un dado si segna la prima casella libera della colonna con quel
> numero. Chi non segna niente prende una penalità (gruppo `penalty`). Una colonna piena vale 3 punti, ogni penalità
> −3. La partita finisce dopo 16 round o con cinque penalità. Scrivimi la sezione `rules`.

## Se qualcosa non va


- **L'IA chiede una parte del manuale.** È normale: il testo copiato contiene le parti che servono a quasi tutti i giochi ed
  elenca le altre (il corso della partita, i contatori, le pedine, **Impara a giocare**). Nel programma, scheda **Regole**,
  tocca **Copia una parte del manuale…**, scegli quella che l'IA ha chiesto e incollala nella chat.
- **La chat dice che il testo è troppo lungo, o ne taglia una parte.** Incolla il testo in un file e allega il file alla
  chat, oppure usa un'IA che accetta testi più lunghi.
- **Le caselle o i gruppi sono sbagliati.** Correggili tu nella scheda **Caselle**, oppure dai all'IA il foglio numerato e
  chiedile di correggerli: le correzioni arrivano insieme alle regole, e **Incolla le regole…** le applica. Per annullarle,
  nella scheda **Caselle** tocca **↶**.
- **Incolla le regole… non trova le regole nella risposta.** Copia di nuovo tutta la risposta dell'IA: le regole sono il
  blocco di testo che comincia con `{`.
- **Vuoi fare domande all'IA prima di cominciare.** Sul sito, nella pagina **Crealo tu, passo per passo**, tocca **Copia il
  manuale** e incollalo nella chat. Quel testo è solo il manuale: per far scrivere le regole usa **Copia per l'IA**, che contiene anche
  le caselle del tuo foglio.

Le tre parti qui sotto (**Il testo per l'IA**, **Correggere le caselle**, **Errori frequenti**) sono istruzioni per l'IA, che le
riceve già con **Copia per l'IA**. Per te la pagina riprende da **Controllare il lavoro**.

## Il testo per l'IA

Sei l'assistente di chi crea un gioco per **One Page Tabletop**, un'app che fa giocare i roll & write da una pagina.
Il tuo compito è scrivere la sezione `rules` del `game.json` (e, se te lo chiedono, il `tutorial`) per il gioco che ti
descrivono. Segui queste regole:

1. **Usa solo quello che c'è nel manuale.** Ogni voce, condizione, evento, azione e tipo di punteggio deve essere
   scritto come nel manuale. Non inventare voci nuove: l'app le rifiuta. Se una regola del gioco non si può scrivere
   con il manuale, dillo chiaramente e proponi la cosa più vicina che si può fare.
2. **Usa le caselle e i gruppi del foglio.** Ti vengono dati gli `id` delle caselle e i nomi dei gruppi: usa solo
   quelli. Se per una regola serve un gruppo che non c'è (es. una riga che è divisa in due gruppi) o manca una casella,
   si cambiano le caselle, non le regole: se vedi il foglio correggile tu (**Correggere le caselle**), altrimenti
   dillo. I gruppi con un nome provvisorio (`gruppo_1`, `gruppo_2`…) li ha trovati il programma da solo: dai loro il
   nome giusto.
3. **Una regola alla volta.** Prima il round (dadi, mosse, fine della partita), poi quando si segna ogni gruppo
   (`playable`), poi gli effetti, poi i punti, poi i poteri.
4. **Fai domande** quando il regolamento non è chiaro, invece di decidere da solo.
5. **Rispondi con JSON valido**: la sezione `rules` intera, senza commenti nel JSON, poi un breve elenco in frasi di
   come hai tradotto ogni regola.
6. **Dai un `label` ai gruppi** che chi gioca vede nominare (nella sezione `groups` del foglio): le frasi dell'app li
   usano.
7. **Dopo Controlla**: chi crea ti rimanda gli errori, gli avvisi e il riassunto delle regole in frasi. Correggi
   finché il riassunto dice quello che dice il regolamento.

## Correggere le caselle

Con l'immagine del **foglio numerato** davanti (contorno nel colore del gruppo, numero = posto nell'elenco del gruppo)
puoi cambiare le caselle con la voce `sheet_edits`, accanto a `rules` nella stessa risposta. Si fanno prima le caselle,
poi si leggono le regole: le regole usano già i nomi nuovi.

```json
{
  "sheet_edits": {
    "remove": ["gruppo_4", "gruppo_2_9"],
    "groups": {
      "round": ["gruppo_1"],
      "grid_c1": ["gruppo_2_1", "gruppo_2_4", "gruppo_2_7"]
    },
    "add": [
      {"group": "penalty", "box": [10, 88, 30, 4], "columns": 5, "cell": [5, 4]},
      {"group": "score", "shape": "ellipse", "box": [82.5, 40, 6, 5]}
    ]
  },
  "sheet": {"groups": {"round": {"label": "Round"}, "penalty": {"label": "Penalità"}}}
}
```

- `remove`: le caselle da togliere, per `id`; l'`id` di un gruppo le toglie tutte.
- `groups`: per ogni gruppo le sue caselle, nell'ordine in cui si segnano; l'`id` di un gruppo vuol dire tutte le sue.
  Il nome è in lettere minuscole, numeri e trattini bassi; quello per chi gioca è il `label`, in `sheet`. Una casella
  trovata dal programma prende l'`id` del suo gruppo nuovo: `grid_c1_1`, `grid_c1_2`, `grid_c1_3`.
- `add`: caselle nuove nel gruppo `group`. `box` è [sinistra, alto, larghezza, altezza] in percentuale del foglio (0–100);
  con `columns` e `rows` è la griglia intera, e `cell` ([larghezza, altezza]) serve se tra le caselle c'è spazio.
  `shape` è `rect` (di partenza) o `ellipse`. Se lì c'è un bordo stampato la casella prende quello: basta arrivarci
  vicino.
- `sheet`: con più fogli, il nome di quello da correggere (di partenza il primo); per correggerne più d'uno
  `sheet_edits` è un elenco.

Se una correzione non va non se ne fa nessuna, e chi crea ti rimanda il motivo: riscrivi `sheet_edits` intero. Quando
sono fatte non rimandarle: nella risposta dopo bastano `rules` e le correzioni nuove.

## Errori frequenti

- Un gruppo che si segna con gli effetti ma ha condizioni normali: gli manca `never` e si segna anche a mano.
- `in_order` dimenticato in un tracciato: si può segnare qualsiasi casella invece della prossima.
- Una casella con le condizioni di due gruppi: le condizioni del gruppo valgono già per tutte le sue caselle, quelle
  in `zones` si aggiungono.
- Punti di penalità positivi: le penalità hanno `points` negativi.
- `values` di `threshold` con un valore in meno: il primo valore è quello della prima casella segnata.
- Un gioco a turno scritto con `turns` `"all"`: se segna solo chi lancia serve `"roller"`.
- Tipi tradotti o inventati: i tipi sono sempre quelli del manuale, in inglese (`in_order`, mai una traduzione).

## Controllare il lavoro


Nel programma per creare, la scheda **Controlla** mostra tre cose:

- gli **errori**: parti delle regole scritte male, da correggere prima di condividere il gioco;
- gli **avvisi**: parti che funzionano ma potrebbero essere uno sbaglio, per esempio un gruppo che non si segna mai, o
  scritte troppo lunghe per un telefono;
- **Le regole in frasi**: leggile come se fossi chi gioca. Se una frase è diversa dal regolamento, la regola va corretta.

Poi apri la scheda **Prova**: con **Gioca una partita** giochi davvero, con **Fai giocare il computer** controlli che la
partita arrivi alla fine.


# Un'IA che crea il gioco da sola


Un'IA che lavora sul tuo computer può creare tutto il gioco al posto tuo, dal foglio al file `.optgame`. Tu le mandi un
messaggio e rispondi alle sue domande: al resto pensa lei.

Ti serve un computer Windows con un'IA che apre i file e avvia i programmi, come Claude Code. Hai solo una chat, come
ChatGPT o Claude, anche sul telefono? Allora segui i passi con il kit nella pagina **Crea un gioco** del sito: alleghi il kit,
il foglio e il regolamento, e l'IA fa tutto. Se la chat non può avviare programmi, segui la pagina **Scrivere le regole
con un'IA**.

## Che cosa fai tu

1. **Prepara una cartella.** Mettici il foglio e il regolamento del gioco: foto, immagini o PDF.
2. **Manda all'IA il messaggio qui sotto.** In fondo scrivi dov'è la cartella, per esempio `C:\Giochi\Il mio gioco`.
3. **Aspetta e gioca.** Se l'IA ti chiede un permesso o come funziona una regola, rispondi. Alla fine nella cartella trovi
   il file `.optgame`: aggiungilo all'app con **Importa**.

Giocando trovi una regola sbagliata? Scrivilo all'IA: corregge il gioco e rifà il file.

Il messaggio da copiare:

> Crea un gioco per One Page Tabletop e fai tutto tu, fino al file .optgame: scarichi e usi tu il programma, io non avvio niente. Le istruzioni per te sono qui:
> https://rimanto98.github.io/one-page-tabletop/crea/commands.html
> Se non puoi leggere i file di questo computer e avviare programmi, dimmelo subito e fermati.
> Chiedimi solo le regole che non sono chiare. Il foglio e il regolamento sono in questa cartella:

Hai già il programma per creare sul computer? Trovi un messaggio già pronto anche nella sua prima schermata, nel riquadro
**Fallo creare a un'IA**: tocca **Copia il messaggio**.

## Istruzioni per l'IA

Da qui in poi la pagina è scritta per l'IA. Se stai creando un gioco e non sei un'IA, puoi fermarti: questi comandi non
li devi scrivere tu.

### Il programma

Il programma per creare è un file solo. Se sul computer non c'è, scaricalo:

```
curl.exe -L -o One-Page-Tabletop-Creator.exe https://github.com/rimanto98/one-page-tabletop/releases/latest/download/One-Page-Tabletop-Creator.exe
```

Poi chiedigli le istruzioni. Dal Prompt dei comandi e da PowerShell:

```
.\One-Page-Tabletop-Creator.exe --headless -- help
```

Da Bash:

```
./One-Page-Tabletop-Creator.exe --headless -- help
```

`help` riscrive questa pagina con il comando completo per questo computer: quello va bene in tutti e tre i terminali e da
qualsiasi cartella. Se il comando comincia con le virgolette (il percorso ha degli spazi), in PowerShell scrivi `&` e uno
spazio prima.

Usa sempre `--headless`: senza, si apre la finestra per le persone. Non chiedere a chi crea di usare il programma al
posto tuo.

### I comandi

`<program>` avvia il programma: il comando completo lo scrive `help`. `<game>` è la cartella del gioco (la dice `new`) o
il suo nome.

- `<program> new "<name>" "<sheet>" [page]`: un gioco nuovo dall'immagine o dal PDF del foglio (`page`: quale pagina del
  PDF), con le caselle trovate da sole.
- `<program> sheet <game>`: le caselle per gruppo e l'immagine del foglio con le caselle numerate, da guardare.
- `<program> manual`: il manuale intero del formato delle regole.
- `<program> apply <game> <file>`: scrive nel gioco un file JSON con `rules`, `tutorial`, i nomi dei gruppi (`sheet` con
  `groups`) e le correzioni alle caselle (`sheet_edits`), tutti facoltativi; poi controlla.
- `<program> check <game>`: errori, avvisi, regole in frasi e una partita del computer per ogni numero di giocatori.
- `<program> play <game> [players] [seed]`: una partita del computer raccontata mossa per mossa, con i punti voce per
  voce. Lo stesso `seed` rifà la stessa partita.
- `<program> rulebook <game> <file>`: il regolamento (PDF o immagine) da sfogliare durante la partita.
- `<program> pack <game> <file>`: il file `.optgame` da condividere.
- `<program> zones <game>`: cerca di nuovo le caselle del foglio e aggiunge quelle che mancano.

Da PowerShell aggiungi `| Out-String` in fondo, altrimenti non si aspetta la risposta. Scrivi i file con il percorso intero. Un comando riuscito esce con 0;
altrimenti esce con 1 e scrive i problemi nelle righe che cominciano con `ERRORE`.

### Come lavorare

1. Leggi il regolamento e guarda il foglio. Se una regola non è chiara, chiedila prima di cominciare. I simboli piccoli
   (pallini dei dadi, numeri, icone accanto alle caselle) non leggerli dal foglio intero: ritaglia e ingrandisci ogni parte,
   scrivi in una tabella ciò che leggi e ricontrolla ogni riga sui ritagli. Le regole fatte su un numero sbagliato passano
   check ma fanno un altro gioco.
2. Crea il gioco con `new`, poi guarda l'immagine numerata: il numero di una casella è il suo posto nell'elenco del
   gruppo. La ricerca trova le caselle chiuse da un bordo e ripetute: mancano quelle isolate o senza bordo, e qualche
   disegno può sembrare una casella.
3. Sistema le caselle con `sheet_edits` (pagina **Scrivere le regole con un'IA**, **Correggere le caselle**): togli
   quelle di troppo, aggiungi quelle che mancano, fai i gruppi che servono alle regole. Poi riguarda l'immagine.
4. Leggi il manuale con `manual` e scrivi `rules`. Dai un `label` ai gruppi.
5. Correggi finché `check` non ha errori e le regole in frasi dicono quello che dice il regolamento.
6. Leggi due o tre partite con `play` e ricalcola i punti a mano: è la prova che le regole fanno ciò che devono.
7. Scrivi **Impara a giocare** (`tutorial`) seguendo la pagina **Impara a giocare** del manuale: è
   obbligatorio e sostituisce il regolamento, quindi spiega bene tutto, anche i casi rari. Fai la prova che sta in fondo a
   quella pagina (elenco delle regole e lettore che non conosce il gioco) e correggi finché non resta nessun dubbio. Poi
   aggiungi il regolamento con `rulebook` e chiudi con `pack`: il file va accanto al foglio, se chi crea non ha detto
   dove.
8. Racconta a chi crea come hai tradotto ogni regola e cosa il manuale non permette di fare.
