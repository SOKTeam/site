---
title: Musica, libri e giochi
description: Rinomini e ordini album, brani, libri e giochi in una libreria pulita.
order: 4
---

Queste pagine funzionano come la pagina [Film](/it/guide/movies): trascini i Suoi file, controlli l'elenco, scelga la destinazione con **Cambia cartella**, poi clicchi sul tasto in basso (**Sistema i brani**, **Sistema i libri**, **Sistema i giochi**). Gli elementi di cui S.O.K non è sicuro aspettano la Sua risposta sulla scena; **Non è questo** e **Lascia questo file** funzionano allo stesso modo.

> **Importante:** per impostazione predefinita i file vengono **spostati**, non copiati (veda la modalità file in [Impostazioni → Comportamento](/it/guide/settings#comportamento)). Può annullare un riordino alla fine della pagina o dalla pagina [Cronologia](/it/guide/history).

## Musica

**Formati supportati:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

La pagina **Musica** mostra copertine. Trascini album e brani singoli insieme: le tracce di una cartella di album formano un album, cercato come album, e un brano da solo viene cercato come brano. La frase sotto il titolo indica quanti album sono stati trovati (*In 2 album.*).

Clicchi su una copertina per vedere l'album sulla scena, con le sue tracce e la loro durata. Quando S.O.K non è sicuro, la scena chiede **Che cos'è?**: cerchi l'album o il titolo, con l'artista se vuole, e clicchi sul risultato giusto.

S.O.K prende l'artista, l'album e l'anno dell'album trovato online, e il titolo e il numero di ogni traccia dai suoi tag (o dal suo nome, come `01 - Titolo.mp3` o `Artista - Album - 01 - Titolo.mp3`). Un brano singolo è riconosciuto quando un risultato ha il suo titolo e, se il file li indica, il suo artista e il suo album. Un brano trovato solo in compilation aspetta sempre la Sua risposta: scelga Lei l'edizione giusta.

Le tracce seguono il [formato della musica](/it/guide/settings#nomi-dei-file), `{artist} - {album}/{track} - {title}` per impostazione predefinita. La `/` crea una cartella:

```text
Musica/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
**Database:** Deezer e MusicBrainz (gratuiti), Spotify (con una connessione) e Last.fm (con una chiave personale).

## Libri

**Formati supportati:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

S.O.K legge l'autore e il titolo da nomi di file come:

- `Autore - Titolo.epub`
- `Autore - Titolo (2023).epub`
- `Autore - [Serie 01] - Titolo.epub`

Un libro è riconosciuto quando un risultato ha il suo titolo e il suo autore. L'anno non viene confrontato: spesso è quello della prima edizione.

Ogni libro va in una cartella per l'autore, poi in una per il libro, e prende il [formato dei libri](/it/guide/settings#nomi-dei-file):

```text
Libri/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```
**Database:** Google Books e Open Library (gratuiti).

## Giochi

**Formati supportati:** immagini disco (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) e ROM di cartucce (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

I file di uno stesso gioco, come un `.cue` e i suoi `.bin` o più dischi, formano una sola riga. La ricerca tralascia i tag del nome (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

I giochi vengono ordinati per piattaforma, trovata grazie a un tag `[SNES]` nel nome, all'estensione o a un nome di cartella come `PS1`. Un gioco di un solo file conserva i tag del suo nome, su cui si basano le collezioni di ROM, e segue il [formato dei giochi](/it/guide/settings#nomi-dei-file). Un gioco di più file ha una cartella propria e conserva i suoi nomi di file, poiché un `.cue` cita i suoi `.bin` per nome:

```text
Giochi/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Database:** RAWG (con una chiave gratuita) e IGDB (con una connessione). Veda [Impostazioni → Fonti](/it/guide/settings#fonti).
