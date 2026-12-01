---
title: FAQ e risoluzione dei problemi
description: Risposte alle domande frequenti e soluzioni ai problemi comuni.
order: 7
---

## Generale

### S.O.K è gratuito?

Sì. S.O.K è libero e gratuito, con licenza MIT. Il codice sorgente è su [GitHub](https://github.com/opalehq/S.O.K).

### S.O.K può funzionare su un NAS o un server domestico?

Sì: [S.O.K Server](/it/guide/server) è un'immagine Docker con un'interfaccia web. Riordina i Suoi download con collegamenti fisici, così i torrent continuano a essere condivisi, e può sistemare da solo i nuovi download.

### S.O.K copia o sposta i miei file?

Per impostazione predefinita li **sposta**: dopo un riordino, i file non sono più nella cartella di origine. In [Impostazioni → Comportamento](/it/guide/settings#comportamento), la modalità file può **copiarli**, o creare **collegamenti fisici**: l'originale resta dov'è (un torrent continua a essere condiviso) senza occupare altro spazio. Controlli i nuovi nomi nell'elenco prima di sistemare. Se qualcosa è andato storto, clicchi su **Annulla il riordino** alla fine della pagina, o lo annulli dalla pagina [Cronologia](/it/guide/history).

### La mia libreria è compatibile con Plex, Jellyfin o Kodi?

Sì. I nomi e le cartelle predefiniti (`Serie/Stagione 1/Serie S01E01 Titolo.mkv`, `Film (Anno).mkv`) seguono le convenzioni attese da questi media server.

### Servono un account o una chiave API?

No, non per film, serie, musica e libri: TMDB e TVDB hanno una chiave integrata, e Deezer, MusicBrainz, Google Books e Open Library sono gratuiti. I giochi richiedono una chiave personale gratuita (RAWG) o una connessione (IGDB). Veda [Impostazioni → Fonti](/it/guide/settings#fonti).

### S.O.K ha bisogno di una connessione internet?

Sì, per interrogare i database. La rinomina e lo spostamento dei file avvengono sul Suo computer.

## Problemi

### «Nessun file multimediale riconosciuto»

- Verifichi che la cartella contenga file in un [formato supportato](/it/guide/tv-shows#prima-di-iniziare). Il messaggio elenca le estensioni accettate da S.O.K.
- Archivi, programmi e documenti di testo sono accettati solo nella pagina del loro tipo.

### La ricerca non trova il mio media

- Cerchi il titolo originale, o il titolo nella lingua scelta nelle *Impostazioni*.
- Nella pagina *Film*, aggiunga l'anno al testo di ricerca: `Dune 2021`.
- Verifichi la Sua connessione internet.

### Un nome di file viene letto male

Il titolo, l'anno o il numero di traccia mostrato non è quello giusto: S.O.K non sa come sono nominati i Suoi file. Aggiunga un modello in [Impostazioni → Formati di ingresso](/it/guide/settings#formati-di-ingresso) e lo verifichi con un nome di file.

### È stata trovata la serie o il film sbagliato

Scelga la sua riga, clicchi su **Non è questo** sulla scena, scriva un altro titolo e clicchi sul risultato giusto. Il nuovo nome si aggiorna subito.

### Alcuni episodi non vengono riconosciuti

Il nome del file non ha un numero di stagione e di episodio che S.O.K sappia leggere. Descriva come sono nominati i Suoi file in [Impostazioni → Formati di ingresso](/it/guide/settings#formati-di-ingresso), per esempio `{title} - Episode {episode}`, oppure rinomini il file in modo che contenga `S01E02` o `1x02`. Poi aggiunga di nuovo la cartella.

### Il tasto per sistemare è grigio

Non è ancora stato riconosciuto nulla, oppure la pagina non ha una destinazione: clicchi su **Cambia cartella** e ne scelga una, o la imposti in [Impostazioni → Destinazioni](/it/guide/settings#destinazioni).

### «1 file non è stato spostato.»

Il file è segnato *non spostato* nell'elenco. Le cause più frequenti:

- **Un file è aperto in un altro programma** (un lettore multimediale, per esempio). Lo chiuda e sistemi di nuovo.
- **Non ha il permesso** di scrivere nella cartella di destinazione.
- **Il disco di destinazione è pieno o è stato scollegato** durante lo spostamento.

> Quando nella destinazione esiste già un file con lo stesso nome, S.O.K lascia il Suo dov'è, finché *Salta duplicati* è attivo (lo è per impostazione predefinita). Se è disattivato, il file viene sostituito; per conservare una copia del file sostituito, attivi *Backup prima della rinomina* in [Impostazioni → Comportamento](/it/guide/settings#comportamento).

### File lasciati al loro posto dopo un annullamento

Questi file sono stati spostati o eliminati dopo il riordino, oppure un altro file ha ora il loro vecchio nome. S.O.K non sostituisce mai un file. Veda [Cronologia e annullamento](/it/guide/history#cosa-fa-lannullamento).

### Un servizio mostra «Da configurare»

Questo servizio ha bisogno di una chiave o di una connessione. Lo configuri in [Impostazioni → Fonti](/it/guide/settings#fonti), oppure scelga un altro servizio in *Cercato per primo*.

### Windows dice che il programma di installazione non è sicuro

Windows SmartScreen avvisa per i programmi che non conosce ancora. Clicchi su **Ulteriori informazioni**, poi su **Esegui comunque**. Scarichi sempre S.O.K dalla pagina [Download](/it/download) o dalle [versioni su GitHub](https://github.com/opalehq/S.O.K/releases).

### macOS dice che S.O.K non può essere aperto

S.O.K non è ancora autenticato da Apple, quindi macOS lo blocca la prima volta. Chiuda il messaggio, poi vada in **Impostazioni di Sistema → Privacy e sicurezza** e clicchi su **Apri comunque** accanto al messaggio su S.O.K. Veda [Primi passi](/it/guide/getting-started#macos).

### Non succede nulla quando apro l'AppImage su Linux

- Verifichi che il file possa essere eseguito come programma: *Proprietà → Consenti l'esecuzione del file come programma*, oppure `chmod +x` in un terminale. Veda [Primi passi](/it/guide/getting-started#linux).
- Verifichi di aver scaricato la versione giusta per il Suo processore (`uname -m` stampa `x86_64` per Intel/AMD, `aarch64` per ARM).
- La avvii da un terminale per vedere l'errore. Se cita FUSE, la avvii con `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## Ancora bloccato?

[Apra una issue su GitHub](https://github.com/opalehq/S.O.K/issues) e descriva cosa ha fatto, cosa si aspettava e cosa è successo. Aggiunga la Sua versione di S.O.K (mostrata in *Impostazioni → Informazioni*).
