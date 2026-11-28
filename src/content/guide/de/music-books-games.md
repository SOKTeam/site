---
title: Musik, Bücher und Spiele
description: Benennen Sie Alben, Titel, Bücher und Spiele um und sortieren Sie sie in eine saubere Bibliothek.
order: 4
---

Diese Seiten funktionieren wie die Seite [Filme](/de/guide/movies): Legen Sie Ihre Dateien ab, prüfen Sie die Liste, wählen Sie das Ziel mit **Ordner ändern** und klicken Sie dann auf die Taste unten (**Titel sortieren**, **Bücher sortieren**, **Spiele sortieren**). Die Elemente, bei denen sich S.O.K nicht sicher ist, warten auf der Bühne auf Ihre Antwort; **Das ist er nicht** und **Datei liegen lassen** funktionieren genauso.

> **Wichtig:** Standardmäßig werden die Dateien **verschoben**, nicht kopiert (siehe den Dateimodus unter [Einstellungen → Verhalten](/de/guide/settings#verhalten)). Sie können eine Sortierung am Ende der Seite oder auf der Seite [Verlauf](/de/guide/history) rückgängig machen.

## Musik

**Unterstützte Formate:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

Die Seite **Musik** zeigt Cover. Legen Sie Alben und einzelne Titel zusammen ab: Die Titel eines Albumordners bilden ein Album und werden als Album gesucht, ein einzelner Titel wird als Titel gesucht. Der Satz unter dem Titel sagt, wie viele Alben gefunden wurden (*In 2 Alben.*).

Klicken Sie auf ein Cover, um das Album auf der Bühne zu sehen, mit seinen Titeln und ihrer Länge. Ist sich S.O.K nicht sicher, fragt die Bühne **Was ist es?**: Suchen Sie das Album oder den Titel, wenn Sie wollen mit dem Interpreten, und klicken Sie auf das richtige Ergebnis.

S.O.K übernimmt Interpret, Album und Jahr des online gefundenen Albums, und Titel und Nummer jedes Stücks aus seinen Tags (oder aus seinem Namen, etwa `01 - Titel.mp3` oder `Interpret - Album - 01 - Titel.mp3`). Ein einzelner Titel ist erkannt, wenn ein Treffer seinen Titel hat und, falls die Datei sie nennt, seinen Interpreten und sein Album. Ein Titel, der nur auf Compilations gefunden wird, wartet immer auf Sie: Wählen Sie die richtige Veröffentlichung selbst.

Die Titel folgen dem [Musikformat](/de/guide/settings#dateinamen), standardmäßig `{artist} - {album}/{track} - {title}`. Der `/` erstellt einen Ordner:

```text
Musik/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
**Datenbanken:** Deezer und MusicBrainz (kostenlos), Spotify (mit einer Verbindung) und Last.fm (mit einem persönlichen Schlüssel).

## Bücher

**Unterstützte Formate:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

S.O.K liest Autor und Titel aus Dateinamen wie:

- `Autor - Titel.epub`
- `Autor - Titel (2023).epub`
- `Autor - [Reihe 01] - Titel.epub`

Ein Buch ist erkannt, wenn ein Treffer seinen Titel und seinen Autor hat. Das Jahr wird nicht verglichen: Oft ist es das der Erstausgabe.

Jedes Buch kommt in einen Ordner für den Autor, dann in einen für das Buch, und wird nach dem [Buchformat](/de/guide/settings#dateinamen) benannt:

```text
Bücher/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```
**Datenbanken:** Google Books und Open Library (kostenlos).

## Spiele

**Unterstützte Formate:** Disc-Images (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) und Modul-ROMs (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Die Dateien eines Spiels, etwa eine `.cue` und ihre `.bin`-Dateien oder mehrere Discs, bilden eine Zeile. Die Suche lässt die Tags des Namens weg (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Spiele werden nach Plattform sortiert, erkannt an einem Tag `[SNES]` im Namen, an der Endung oder an einem Ordnernamen wie `PS1`. Ein Spiel aus einer Datei behält die Tags seines Namens, auf die sich ROM-Sammlungen stützen, und folgt dem [Spielformat](/de/guide/settings#dateinamen). Ein Spiel aus mehreren Dateien bekommt einen eigenen Ordner und behält seine Dateinamen, da eine `.cue` ihre `.bin`-Dateien beim Namen nennt:

```text
Spiele/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Datenbanken:** RAWG (mit einem kostenlosen Schlüssel) und IGDB (mit einer Verbindung). Siehe [Einstellungen → Quellen](/de/guide/settings#quellen).
