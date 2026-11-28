---
title: Muzyka, książki i gry
description: Zmiana nazw i porządkowanie albumów, utworów, książek i gier w czystej bibliotece.
order: 4
---

Te strony działają jak strona [Filmy](/pl/guide/movies): należy upuścić pliki, sprawdzić listę, wybrać miejsce docelowe przyciskiem **Zmień folder**, a potem kliknąć przycisk na dole (**Uporządkuj utwory**, **Uporządkuj książki**, **Uporządkuj gry**). Elementy, których S.O.K nie jest pewny, czekają na scenie na odpowiedź; **To nie to** i **Zostaw ten plik** działają tak samo.

> **Ważne:** domyślnie pliki są **przenoszone**, a nie kopiowane (zob. tryb plików w [Ustawienia → Zachowanie](/pl/guide/settings#zachowanie)). Porządki można cofnąć na końcu strony albo na stronie [Historia](/pl/guide/history).

## Muzyka

**Obsługiwane formaty:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

Strona **Muzyka** pokazuje okładki. Albumy i pojedyncze utwory można upuścić razem: utwory z folderu albumu tworzą jeden album, wyszukiwany jako album, a pojedynczy utwór jest wyszukiwany jako utwór. Zdanie pod tytułem mówi, ile albumów znaleziono (*W 2 albumach.*).

Kliknięcie okładki pokazuje album na scenie, z utworami i ich długością. Gdy S.O.K nie jest pewny, scena pyta **Co to jest?**: należy wyszukać album lub tytuł, opcjonalnie z wykonawcą, i kliknąć właściwy wynik.

S.O.K bierze wykonawcę, album i rok albumu znalezionego w sieci, a tytuł i numer każdego utworu z jego tagów (lub z nazwy, na przykład `01 - Tytuł.mp3` albo `Wykonawca - Album - 01 - Tytuł.mp3`). Pojedynczy utwór jest rozpoznany, gdy wynik ma jego tytuł i, jeśli plik je podaje, jego wykonawcę i album. Utwór znaleziony tylko na składankach zawsze czeka na odpowiedź: właściwe wydanie trzeba wybrać samodzielnie.

Utwory korzystają z [formatu muzyki](/pl/guide/settings#nazwy-plików), domyślnie `{artist} - {album}/{track} - {title}`. Znak `/` tworzy folder:

```text
Muzyka/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
**Bazy danych:** Deezer i MusicBrainz (bezpłatne), Spotify (z połączeniem) i Last.fm (z kluczem osobistym).

## Książki

**Obsługiwane formaty:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

S.O.K odczytuje autora i tytuł z nazw plików takich jak:

- `Autor - Tytuł.epub`
- `Autor - Tytuł (2023).epub`
- `Autor - [Seria 01] - Tytuł.epub`

Książka jest rozpoznana, gdy wynik ma jej tytuł i autora. Rok nie jest porównywany: często jest to rok pierwszego wydania.

Każda książka trafia do folderu autora, potem do folderu książki, i dostaje nazwę według [formatu książek](/pl/guide/settings#nazwy-plików):

```text
Książki/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```
**Bazy danych:** Google Books i Open Library (bezpłatne).

## Gry

**Obsługiwane formaty:** obrazy dysków (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) i ROM-y z kartridży (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Pliki jednej gry, na przykład `.cue` i jego pliki `.bin` albo kilka płyt, tworzą jeden wiersz. Wyszukiwanie pomija tagi nazwy (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Gry są porządkowane według platformy, rozpoznawanej po tagu `[SNES]` w nazwie, po rozszerzeniu albo po nazwie folderu, na przykład `PS1`. Gra z jednego pliku zachowuje tagi swojej nazwy, na których opierają się kolekcje ROM-ów, i korzysta z [formatu gier](/pl/guide/settings#nazwy-plików). Gra z kilku plików dostaje własny folder i zachowuje nazwy plików, bo `.cue` wymienia swoje pliki `.bin` z nazwy:

```text
Gry/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Bazy danych:** RAWG (z bezpłatnym kluczem) i IGDB (z połączeniem). Zob. [Ustawienia → Źródła](/pl/guide/settings#źródła).
