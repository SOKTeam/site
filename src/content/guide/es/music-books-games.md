---
title: Música, libros y juegos
description: Renombre y ordene álbumes, canciones, libros y juegos en una biblioteca limpia.
order: 4
---

Estas páginas funcionan como la página [Películas](/es/guide/movies): suelte sus archivos, revise la lista, elija el destino con **Cambiar de carpeta** y haga clic en la tecla de abajo (**Ordenar las canciones**, **Ordenar los libros**, **Ordenar los juegos**). Los elementos de los que S.O.K no está seguro esperan su respuesta en la escena; **No es esto** y **Dejar este archivo** funcionan igual.

> **Importante:** por defecto, los archivos se **mueven**, no se copian (vea el modo de archivo en [Ajustes → Comportamiento](/es/guide/settings#comportamiento)). Puede deshacer un orden al final de la página o desde la página [Historial](/es/guide/history).

## Música

**Formatos compatibles:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

La página **Música** muestra portadas. Suelte álbumes y canciones sueltas juntos: las pistas de una carpeta de álbum forman un álbum, que se busca como álbum, y una canción sola se busca como canción. La frase bajo el título indica cuántos álbumes se encontraron (*En 2 álbumes.*).

Haga clic en una portada para ver el álbum en la escena, con sus pistas y su duración. Cuando S.O.K no está seguro, la escena pregunta **¿Qué es?**: busque el álbum o el título, con el artista si quiere, y haga clic en el resultado correcto.

S.O.K toma el artista, el álbum y el año del álbum encontrado en línea, y el título y el número de cada pista de sus etiquetas (o de su nombre, como `01 - Título.mp3` o `Artista - Álbum - 01 - Título.mp3`). Una canción suelta está reconocida cuando un resultado tiene su título y, si el archivo los indica, su artista y su álbum. Una canción encontrada solo en recopilatorios siempre espera su respuesta: elija usted la edición correcta.

Las pistas siguen el [formato de música](/es/guide/settings#nombres-de-archivo), `{artist} - {album}/{track} - {title}` por defecto. La `/` crea una carpeta:

```text
Música/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
**Bases de datos:** Deezer y MusicBrainz (gratuitas), Spotify (con una conexión) y Last.fm (con una clave personal).

## Libros

**Formatos compatibles:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

S.O.K lee el autor y el título en nombres de archivo como:

- `Autor - Título.epub`
- `Autor - Título (2023).epub`
- `Autor - [Serie 01] - Título.epub`

Un libro está reconocido cuando un resultado tiene su título y su autor. El año no se compara: a menudo es el de la primera edición.

Cada libro va a una carpeta para el autor, luego a una para el libro, y recibe el [formato de libros](/es/guide/settings#nombres-de-archivo):

```text
Libros/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```
**Bases de datos:** Google Books y Open Library (gratuitas).

## Juegos

**Formatos compatibles:** imágenes de disco (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) y ROM de cartuchos (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Los archivos de un mismo juego, como un `.cue` y sus `.bin` o varios discos, forman una sola línea. La búsqueda deja fuera las etiquetas del nombre (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Los juegos se ordenan por plataforma, encontrada gracias a una etiqueta `[SNES]` en el nombre, a la extensión o a un nombre de carpeta como `PS1`. Un juego de un solo archivo conserva las etiquetas de su nombre, en las que se basan las colecciones de ROM, y sigue el [formato de juegos](/es/guide/settings#nombres-de-archivo). Un juego de varios archivos tiene su propia carpeta y conserva sus nombres de archivo, ya que un `.cue` cita sus `.bin` por su nombre:

```text
Juegos/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Bases de datos:** RAWG (con una clave gratuita) e IGDB (con una conexión). Vea [Ajustes → Fuentes](/es/guide/settings#fuentes).
