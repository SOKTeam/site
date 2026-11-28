---
title: Preguntas frecuentes y solución de problemas
description: Respuestas a las preguntas habituales y soluciones a los problemas comunes.
order: 7
---

## General

### ¿S.O.K es gratuito?

Sí. S.O.K es libre y gratuito, con licencia MIT. El código fuente está en [GitHub](https://github.com/SOKTeam/S.O.K).

### ¿S.O.K puede funcionar en un NAS o un servidor doméstico?

Sí: [S.O.K Server](/es/guide/server) es una imagen Docker con una interfaz web. Ordena sus descargas con enlaces duros, para que los torrents sigan compartiéndose, y puede ordenar solo las nuevas descargas.

### ¿S.O.K copia o mueve mis archivos?

Por defecto los **mueve**: tras un orden, los archivos ya no están en la carpeta de origen. En [Ajustes → Comportamiento](/es/guide/settings#comportamiento), el modo de archivo puede **copiarlos**, o crear **enlaces duros**: el original se queda donde está (un torrent sigue compartiéndose) sin ocupar más espacio. Revise los nuevos nombres en la lista antes de ordenar. Si algo salió mal, haga clic en **Deshacer el orden** al final de la página, o deshágalo desde la página [Historial](/es/guide/history).

### ¿Mi biblioteca es compatible con Plex, Jellyfin o Kodi?

Sí. Los nombres y carpetas por defecto (`Serie/Temporada 1/Serie S01E01 Título.mkv`, `Película (Año).mkv`) siguen las convenciones que esperan estos servidores multimedia.

### ¿Hace falta una cuenta o una clave de API?

No, no para películas, series, música y libros: TMDB y TVDB vienen con una clave integrada, y Deezer, MusicBrainz, Google Books y Open Library son gratuitos. Los juegos necesitan una clave personal gratuita (RAWG) o una conexión (IGDB). Vea [Ajustes → Fuentes](/es/guide/settings#fuentes).

### ¿S.O.K necesita conexión a internet?

Sí, para consultar las bases de datos. Renombrar y mover los archivos se hace en su ordenador.

## Problemas

### «No se ha reconocido ningún archivo multimedia»

- Compruebe que la carpeta contiene archivos en un [formato compatible](/es/guide/tv-shows#antes-de-empezar). El mensaje enumera las extensiones que S.O.K acepta.
- Los archivos comprimidos, los programas y los documentos de texto solo se aceptan en la página de su tipo.

### La búsqueda no encuentra mi medio

- Busque el título original, o el título en el idioma elegido en los *Ajustes*.
- En la página *Películas*, añada el año al texto de búsqueda: `Dune 2021`.
- Compruebe su conexión a internet.

### Un nombre de archivo se lee mal

El título, el año o el número de pista que aparece no es el correcto: S.O.K no sabe cómo se llaman sus archivos. Añada un patrón en [Ajustes → Formatos de entrada](/es/guide/settings#formatos-de-entrada) y compruébelo con un nombre de archivo.

### Se encontró la serie o la película equivocada

Elija su línea, haga clic en **No es esto** en la escena, escriba otro título y haga clic en el resultado correcto. El nuevo nombre se actualiza al momento.

### Algunos episodios no se reconocen

El nombre del archivo no tiene un número de temporada y de episodio que S.O.K sepa leer. Describa cómo se llaman sus archivos en [Ajustes → Formatos de entrada](/es/guide/settings#formatos-de-entrada), por ejemplo `{title} - Episode {episode}`, o renombre el archivo para que contenga `S01E02` o `1x02`. Después añada la carpeta de nuevo.

### La tecla para ordenar está en gris

Todavía no hay nada reconocido, o la página no tiene destino: haga clic en **Cambiar de carpeta** y elija uno, o fíjelo en [Ajustes → Destinos](/es/guide/settings#destinos).

### «1 archivo no se pudo mover.»

El archivo aparece como *no se movió* en la lista. Las causas más frecuentes:

- **Un archivo está abierto en otro programa** (un reproductor, por ejemplo). Ciérrelo y vuelva a ordenar.
- **No tiene permiso** para escribir en la carpeta de destino.
- **El disco de destino está lleno o se desconectó** durante el movimiento.

> Cuando ya existe un archivo con el mismo nombre en el destino, S.O.K deja el suyo donde está, siempre que *Omitir duplicados* esté activado (lo está por defecto). Si está desactivado, el archivo se sustituye; para conservar una copia del archivo sustituido, active *Copia de seguridad antes de renombrar* en [Ajustes → Comportamiento](/es/guide/settings#comportamiento).

### Archivos dejados en su sitio tras deshacer

Estos archivos se movieron o borraron después del orden, u otro archivo tiene ahora su nombre anterior. S.O.K nunca sustituye un archivo. Vea [Historial y deshacer](/es/guide/history#lo-que-hace-deshacer).

### Un servicio muestra «Por configurar»

Este servicio necesita una clave o una conexión. Configúrelo en [Ajustes → Fuentes](/es/guide/settings#fuentes), o elija otro servicio en *Se busca primero*.

### Windows dice que el instalador no es seguro

Windows SmartScreen avisa de los programas que aún no conoce. Haga clic en **Más información** y luego en **Ejecutar de todas formas**. Descargue siempre S.O.K desde la página [Descargar](/es/download) o desde las [versiones de GitHub](https://github.com/SOKTeam/S.O.K/releases).

### macOS dice que S.O.K no se puede abrir

S.O.K aún no está notarizado por Apple, así que macOS lo bloquea la primera vez. Cierre el mensaje, vaya a **Ajustes del Sistema → Privacidad y seguridad** y haga clic en **Abrir igualmente** junto al mensaje sobre S.O.K. Vea [Primeros pasos](/es/guide/getting-started#macos).

### No pasa nada al abrir la AppImage en Linux

- Compruebe que el archivo puede ejecutarse como programa: *Propiedades → Permitir ejecutar el archivo como un programa*, o `chmod +x` en un terminal. Vea [Primeros pasos](/es/guide/getting-started#linux).
- Compruebe que ha descargado la versión correcta para su procesador (`uname -m` muestra `x86_64` para Intel/AMD y `aarch64` para ARM).
- Iníciela desde un terminal para ver el error. Si menciona FUSE, iníciela con `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## ¿Sigue atascado?

[Abra una issue en GitHub](https://github.com/SOKTeam/S.O.K/issues) y describa lo que hizo, lo que esperaba y lo que pasó. Añada su versión de S.O.K (aparece en *Ajustes → Acerca de*).
