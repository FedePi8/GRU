# GRU · Torre di container

Gioco per cellulare: una gru fa oscillare un container, tu tocchi lo schermo per sganciarlo e costruisci la torre più alta possibile tenendola in equilibrio. Un solo container perso e il turno finisce.

Funziona come **app installabile (PWA)**: si apre a schermo intero, ha la sua icona e dopo il primo avvio gira anche senza internet.

## Pubblicarlo su GitHub Pages

1. Su [github.com](https://github.com) crea un nuovo repository **pubblico**, per esempio `gru`.
2. Nel repository scegli **Add file → Upload files** e trascina **tutti i file e le cartelle di questo zip** (`index.html` deve stare nella cartella principale, insieme a `fonts/`, `icons/`, `manifest.webmanifest`, `sw.js`). Poi **Commit changes**.
3. Vai in **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**, branch **main**, cartella **/ (root)** e premi **Save**.
4. Dopo uno o due minuti il gioco è online all’indirizzo `https://TUO-NOME-UTENTE.github.io/gru/`.

## Installarlo sul telefono come app

- **iPhone (Safari):** apri l’indirizzo, tocca **Condividi** e poi **Aggiungi alla schermata Home**.
- **Android (Chrome):** apri l’indirizzo, tocca il menu **⋮** e poi **Installa app** (o **Aggiungi a schermata Home**).

L’icona GRU compare tra le app; il gioco si apre a schermo intero e funziona anche offline.

## Aggiornare il gioco

Se modifichi i file, cambia anche il numero in `sw.js` (`const CACHE = 'gru-v4'` → `'gru-v5'`), così i telefoni scaricano la nuova versione invece di quella salvata.

## Cosa c’è dentro

| File | A cosa serve |
|---|---|
| `index.html` | Tutto il gioco: grafica, fisica, musica e suoni generati dal codice |
| `manifest.webmanifest` | Nome, icone e colori dell’app installata |
| `sw.js` | Service worker: installazione e gioco offline |
| `icons/` | Icone dell’app (Android, iPhone, maskable) |
| `fonts/` | Caratteri Saira (licenza SIL Open Font, vedi `fonts/OFL.txt`) |

## Come si gioca

- Tocca lo schermo (o premi Spazio su computer) per sganciare il container.
- Se il baricentro esce dall’appoggio la torre crolla; se un container cade, il turno finisce.
- **Perfetto** quando lo centri: 3 di fila rallentano la gru, 5 di fila stabilizzano la torre.
- **Eventi casuali:** raffica (la gru oscilla molto più veloce), pioggia o bufera (i container appoggiati male scivolano), nebbia, gru difettosa.
- **Container d’oro:** ogni 12 piani; appoggialo per avere 3 container di quiete.
- **Scenari:** Porto al tramonto, Metropoli neon, Porto artico (sul ghiaccio i container scivolano sempre se non sono perfetti). Ognuno ha la sua musica.
- **Difficoltà:** Normale o Esperto. Il record è salvato per ogni scenario e difficoltà.
- **Lingue:** italiano, inglese, francese, tedesco, spagnolo, cinese e arabo (da destra a sinistra). Al primo avvio usa la lingua del telefono; si cambia dal pulsante con il globo nella schermata iniziale.

Si gioca anche aprendo `index.html` direttamente, ma l’installazione come app e il gioco offline funzionano solo quando il sito è servito in **https** (come su GitHub Pages).
