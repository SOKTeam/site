---
title: Music, books and games
description: Rename and sort albums, tracks, books and games into a clean library.
order: 4
---

These pages work like the [Movies](/guide/movies) page: drop your files, check the list, choose the destination with **Change folder**, then click the key at the bottom (**Sort the tracks**, **Sort the books**, **Sort the games**). The items S.O.K is not sure of wait for your answer on the scene; **This is not it** and **Leave this file** work the same way.

> **Important:** by default, files are **moved**, not copied (see the file mode in [Settings → Behavior](/guide/settings#behavior)). You can undo a rename from the end of the page or from the [History](/guide/history) page.

## Music

**Supported formats:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

The **Music** page shows covers. Drop albums and single tracks together: the tracks of an album folder make one album, searched as an album, and a track on its own is searched as a track. The sentence under the title says how many albums it found (*In 2 albums.*).

Click a cover to see the album on the scene, with its tracks and their length. When S.O.K is not sure, the scene asks **Which one is it?**: search the album or the title, with the artist if you want, and click the right result.

S.O.K takes the artist, album and year of the album found online, and the title and number of each track from its tags (or from its name, such as `01 - Title.mp3` or `Artist - Album - 01 - Title.mp3`). A single track is recognized when a match has its title and, when the file gives them, its artist and album. A track found only on compilations always waits for you: pick the right release yourself.

Tracks follow the [music format](/guide/settings#file-names), `{artist} - {album}/{track} - {title}` by default. The `/` makes a folder:

```text
Music/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

**Databases:** Deezer and MusicBrainz (free), Spotify (with a connection) and Last.fm (with a personal key).

## Books

**Supported formats:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

S.O.K reads the author and title from file names such as:

- `Author - Title.epub`
- `Author - Title (2023).epub`
- `Author - [Series 01] - Title.epub`

A book is recognized when a match has its title and author. The year is not compared: it is often the year of the first edition.

Each book goes into a folder for the author, then one for the book, and is named with the [book format](/guide/settings#file-names):

```text
Books/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```

**Databases:** Google Books and Open Library (free).

## Games

**Supported formats:** disc images (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) and cartridge ROMs (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

The files of one game, such as a `.cue` and its `.bin` files or several discs, make one line. The search leaves out the tags of the name (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Games are sorted by platform, found from a `[SNES]` tag in the name, the extension, or a folder name such as `PS1`. A game of one file keeps the tags of its name, which ROM collections rely on, and follows the [game format](/guide/settings#file-names). A game of several files gets its own folder and keeps its file names, since a `.cue` lists its `.bin` files by name:

```text
Games/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```

**Databases:** RAWG (with a free key) and IGDB (with a connection). See [Settings → Sources](/guide/settings#sources).
