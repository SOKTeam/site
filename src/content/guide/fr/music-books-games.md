---
title: Musique, livres et jeux
description: Renommez et rangez albums, morceaux, livres et jeux dans une bibliothèque propre.
order: 4
---

Ces pages fonctionnent comme la page [Films](/fr/guide/movies) : déposez vos fichiers, vérifiez la liste, choisissez la destination avec **Changer de dossier**, puis cliquez sur la touche du bas (**Ranger les pistes**, **Ranger les livres**, **Ranger les jeux**). Les éléments dont S.O.K n'est pas sûr attendent votre avis sur la scène ; **Ce n'est pas ça** et **Laisser ce fichier** fonctionnent de la même façon.

> **Important :** par défaut, les fichiers sont **déplacés**, pas copiés (voir le mode de fichier dans [Réglages → Comportement](/fr/guide/settings#comportement)). Vous pouvez annuler un rangement à la fin de la page ou depuis la page [Historique](/fr/guide/history).

## Musique

**Formats pris en charge :** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

La page **Musique** montre des pochettes. Déposez albums et morceaux isolés ensemble : les pistes d'un dossier d'album forment un album, cherché comme un album, et un morceau seul est cherché comme un morceau. La phrase sous le titre indique combien d'albums ont été trouvés (*Réunies en 2 albums.*).

Cliquez sur une pochette pour voir l'album sur la scène, avec ses pistes et leur durée. Quand S.O.K n'est pas sûr, la scène demande **Qu'est-ce que c'est ?** : cherchez l'album ou le titre, avec l'artiste si vous voulez, et cliquez sur le bon résultat.

S.O.K prend l'artiste, l'album et l'année de l'album trouvé en ligne, et le titre et le numéro de chaque piste dans ses tags (ou dans son nom, comme `01 - Titre.mp3` ou `Artiste - Album - 01 - Titre.mp3`). Un morceau isolé est reconnu quand un résultat a son titre et, si le fichier les donne, son artiste et son album. Un morceau trouvé seulement sur des compilations attend toujours votre avis : choisissez vous-même la bonne édition.

Les pistes suivent le [format de la musique](/fr/guide/settings#noms-de-fichiers), `{artist} - {album}/{track} - {title}` par défaut. Le `/` crée un dossier :

```text
Musique/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

**Bases de données :** Deezer et MusicBrainz (gratuites), Spotify (avec une connexion) et Last.fm (avec une clé personnelle).

## Livres

**Formats pris en charge :** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

S.O.K lit l'auteur et le titre dans des noms de fichiers comme :

- `Auteur - Titre.epub`
- `Auteur - Titre (2023).epub`
- `Auteur - [Série 01] - Titre.epub`

Un livre est reconnu quand un résultat a son titre et son auteur. L'année n'est pas comparée : c'est souvent celle de la première édition.

Chaque livre va dans un dossier pour l'auteur, puis un pour le livre, et prend le [format des livres](/fr/guide/settings#noms-de-fichiers) :

```text
Livres/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```

**Bases de données :** Google Books et Open Library (gratuites).

## Jeux

**Formats pris en charge :** images disque (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) et ROM de cartouches (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Les fichiers d'un même jeu, comme un `.cue` et ses `.bin` ou plusieurs disques, forment une seule ligne. La recherche laisse de côté les tags du nom (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Les jeux sont rangés par plateforme, trouvée grâce à un tag `[SNES]` dans le nom, à l'extension, ou à un nom de dossier comme `PS1`. Un jeu d'un seul fichier garde les tags de son nom, sur lesquels s'appuient les collections de ROM, et suit le [format des jeux](/fr/guide/settings#noms-de-fichiers). Un jeu de plusieurs fichiers a son propre dossier et garde ses noms de fichiers, puisqu'un `.cue` cite ses `.bin` par leur nom :

```text
Jeux/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```

**Bases de données :** RAWG (avec une clé gratuite) et IGDB (avec une connexion). Voir [Réglages → Sources](/fr/guide/settings#sources).
