---
title: S.O.K Server
description: Instale S.O.K en un NAS o un servidor doméstico con Docker y ordene sus descargas desde una página web.
order: 7
---

S.O.K Server es el mismo motor que la app, en una imagen Docker con una interfaz web. Instálelo en un NAS o un servidor doméstico, indíquele sus carpetas de descargas y ordénelas desde cualquier navegador, en un ordenador, una tableta o un teléfono: averigua qué es cada archivo, muestra los nuevos nombres y lo guarda todo de una vez o línea a línea. O deje que [ordene solo las nuevas descargas](#clasificación-automática) y avise a Discord, Jellyfin o Plex.

Usa **enlaces duros** por defecto: el archivo renombrado y la descarga son el mismo archivo en el disco, así que sus torrents siguen compartiéndose sin ocupar más espacio.

**[Probar la demo](/demo?lang=es)**: la interfaz real en su navegador, con una biblioteca de ejemplo. Nada que instalar, y no se renombra ningún archivo.

## Instalarlo

S.O.K Server funciona en cualquier equipo con Docker, en Intel/AMD y ARM (`amd64`, `arm64`). Cree un `docker-compose.yml`:

```yaml
services:
  sok-server:
    image: ghcr.io/sokteam/sok-server:latest
    container_name: sok-server
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Europe/Madrid
    volumes:
      - /srv/sok/config:/config
      - /mnt/storage:/data
    ports:
      - 8080:8080
    restart: unless-stopped
```

Luego inícielo con `docker compose up -d` y abra `http://<su-servidor>:8080`.

| Ajuste | Para qué sirve |
| --- | --- |
| `/config` | Los ajustes, la base de datos, el historial y los registros. Guárdelo en un disco con copia de seguridad. |
| `/data` (o la carpeta que quiera) | Sus descargas y su biblioteca, tal como las ve el servidor. |
| `PUID`, `PGID` | El usuario y el grupo con los que se ejecuta el servidor: los archivos que crea les pertenecen. Use los de su usuario del NAS (`id` en un terminal). |
| `TZ` | Su zona horaria, para las fechas que se muestran. |
| `8080:8080` | El puerto de la interfaz. Cambie el primer número para usar otro. |

### Monte una sola carpeta padre, para los enlaces duros

Un enlace duro solo funciona **dentro de un mismo montaje**. Si sus descargas están en `/mnt/storage/downloads` y su biblioteca en `/mnt/storage/media`, monte `/mnt/storage` una sola vez (`/mnt/storage:/data`) y use después `/data/downloads` y `/data/media` en los ajustes.

Montarlas por separado (`/mnt/storage/downloads:/downloads` y `/mnt/storage/media:/media`) crea dos montajes: los enlaces duros fallan entre ellos, incluso en el mismo disco. Los ajustes se lo indican antes de cualquier renombrado.

## Primera visita

Un asistente hace una pregunta cada vez:

1. **Cuenta**: un nombre y una contraseña de 8 caracteres o más. Es la única cuenta del servidor, para entrar desde cualquier dispositivo.
2. **Descargas**: las carpetas donde su cliente de torrents o de Usenet deja lo que descarga, tal como las ve el servidor (`/data/downloads`, no la ruta de su NAS). Elíjalas en las carpetas del servidor.
3. **Biblioteca**: adónde va cada tipo (películas, series, música, libros, juegos). Haga clic en una carpeta para cambiarla; un tipo que no tiene puede quedarse sin carpeta.
4. **¿Y el original?**: **como enlaces duros** (por defecto), **como copias** o **movidos**.
5. **¿Ordenar solo?**: sí o no, y con qué frecuencia (vea [Clasificación automática](#clasificación-automática)).

**Listo** resume entonces adónde van los archivos, y **Lanzar el primer análisis** abre la interfaz. Todo se puede cambiar después en los ajustes.

La interfaz toma el idioma de su navegador. Sigue conectado 30 días en ese navegador. Tras 5 contraseñas incorrectas, los intentos siguientes esperan 30 segundos.

**¿Olvidó la contraseña?** Añada `SOK_RESET_PASSWORD=1` y su nueva contraseña en `SOK_PASSWORD` al `environment` del archivo compose y reinicie el contenedor (`docker compose up -d`). Inicie sesión con la nueva contraseña y luego quite las dos líneas. Sus ajustes, su historial y sus elecciones se conservan.

## La interfaz

Arriba, como en la app: el cubo lleva al **Análisis**, luego **Películas**, **Series**, **Música**, **Libros** y **Juegos**, cada uno con el número de archivos que tiene por ordenar. A la derecha, el **Historial**, los **Ajustes** y la tecla para cerrar sesión. En un teléfono, un menú los sustituye.

## Analizar sus descargas

En la página **Análisis**, haga clic en **Analizar**. S.O.K clasifica los archivos de sus carpetas de origen por tipo y luego busca cada uno; el progreso se ve en directo, y puede cambiar de página mientras tanto.

La página indica después cuántos archivos hay por ordenar, con una línea por tipo: cuántos están reconocidos, por elegir y no encontrados, y **Ver** para abrir su pantalla. A la derecha, sus carpetas de origen y **Tus discos**, con el espacio usado y libre.

**Por revisar** enumera los archivos cuyo tipo es una suposición (una imagen de disco, un vídeo entre episodios…), con el motivo: haga clic en el tipo correcto. El archivo se une a su pantalla y se busca al momento, y los análisis siguientes lo recuerdan.

Cada nuevo análisis conserva lo que eligió: el resultado, el texto de búsqueda y el destino de una línea encontrada de nuevo.

## Revisar y guardar

Cada tipo tiene su pantalla: una frase (*9 películas por ordenar.*), filtros (**Todos**, **Listos**, **Por elegir**, **No encontrados**) y la lista. Cada línea tiene el póster, el título encontrado, lo que el archivo **era** y el indicador de cinco muescas de lo seguro que está S.O.K. Una serie es una sola línea con sus episodios; vuelva a hacer clic en ella para plegarlos o desplegarlos.

Haga clic en una línea para verla en la escena de la derecha: su póster, su tamaño, el modo de archivo, la base que la reconoció y dónde **se guardará**. Con varias carpetas de destino para el tipo, haga clic en aquella a la que debe ir.

| Estado | Significado |
| --- | --- |
| **Listo** | Un resultado seguro: el título y el año (o el autor, el artista) coinciden. |
| **Por elegir** | Varios resultados posibles, o una pregunta pendiente (la carpeta de una serie, el idioma de una pista). La escena muestra los resultados, con su póster: haga clic en el correcto. |
| **No encontrado** | No se encontró nada. Busque otro título en la escena, o deje el archivo donde está. |

**No es esto**, en la escena, vuelve a buscar una línea incorrecta.

Haga clic en **Ordenar las películas** (o los episodios, las pistas…), abajo, para guardar todas las líneas listas. Para guardar solo algunas, haga <kbd>Cmd</kbd>-clic o <kbd>Ctrl</kbd>-clic en líneas (<kbd>Mayús</kbd>-clic para un intervalo, una pulsación larga en un teléfono) y luego haga clic en **Ordenar la selección**. La línea bajo la tecla indica el modo de archivo y adónde van los archivos.

Antes de empezar, el servidor comprueba el espacio en los discos (vea *Dejar libre en cada disco* en los [Ajustes](#ajustes)) y, en modo enlace duro, que los enlaces puedan funcionar. Las líneas guardadas salen de la lista; un archivo que no se pudo guardar se queda en su línea con el motivo. Al final, **Deshacer esto** devuelve los archivos.

### Una serie que ya está en su biblioteca

Cuando una serie ya tiene una carpeta en su biblioteca de series, sus nuevos episodios van allí, aunque la carpeta tenga otro nombre: S.O.K la reconoce por un identificador en su nombre o en su `tvshow.nfo`, por dónde guardó la serie antes, o por uno de los títulos de la serie (su título original, otro idioma). La escena dice cómo la encontró y qué temporadas y episodios ya están allí. La carpeta nunca se renombra, y una temporada nueva se nombra como las demás (`Temporada 05` junto a `Temporada 01`).

Cuando la serie tiene varias carpetas, la línea espera: la escena pregunta **¿En qué carpeta?** Elija una, o **Carpeta nueva**.

### Subtítulos

Los subtítulos siguen a su vídeo (`Película.es.srt` pasa a `Dune (2021).es.srt`), como en la app: también los de una carpeta `Subs`, y S.O.K lee el texto de los subtítulos sin idioma para añadirlo (vea [Ajustes → Comportamiento](/es/guide/settings#subtítulos)).

## Los propios vídeos

Tres interruptores de **Ajustes → Comportamiento** modifican los vídeos, solo en modo **Copiar** o **Mover**: con enlaces duros, el archivo es el del torrent y no debe cambiar. Están desactivados por defecto.

### Convertir los vídeos a MKV

Los vídeos MP4, M4V, MOV y TS pasan a MKV mientras se guardan. Solo cambia el contenedor: no se pierde calidad. El nuevo MKV se comprueba (sus pistas y su duración) antes de ocupar su lugar; ante cualquier problema, el original no se toca y el archivo se queda en su línea. En modo **Mover**, el original se borra cuando el MKV está en su sitio. Los vídeos AVI no se convierten.

### Completar los idiomas de las pistas

Una pista de audio o de subtítulos sin idioma hace que Jellyfin, Plex o un televisor elija la equivocada. S.O.K lee las pistas de los vídeos durante el análisis, y la escena muestra **Audio sin idioma** y **Subtítulos sin idioma**. Con el interruptor activado, escribe los idiomas de los que está seguro: por el nombre de la pista (*Spanish AC3 5.1*), por el texto de un subtítulo o, para una sola pista de audio, por el nombre del archivo (`SPANISH`, `VOSTFR`…) o el idioma original de la película.

Haga clic en **Audio sin idioma** o **Subtítulos sin idioma** en la escena para ver cada pista, lo que S.O.K le da y por qué, y elegir usted su idioma (para una serie, una elección vale para todos los episodios). Sus elecciones se escriben incluso con el interruptor desactivado.

**Idioma dudoso** dice qué ocurre cuando una pista no tiene un idioma del que S.O.K esté seguro: **Ordenar igualmente** (por defecto), **Esperar por el audio** o **Esperar por todo**. Una línea que espera está *por elegir*: la escena pregunta **¿Qué idioma?**, con **Elegir los idiomas** y **Ordenar sin estos idiomas**.

### Escribir la información en los archivos

S.O.K escribe la información de la película o del episodio en su vídeo: el título, el año, los directores, los géneros, el resumen y el póster (para un episodio, la serie, la temporada, el número y el título del episodio). Un reproductor, el Explorador de Windows o el Finder muestran entonces el título real y el póster en lugar del nombre de la descarga. Funciona con vídeos MKV y MP4, y sustituye la información que ya hubiera.

## Clasificación automática

S.O.K Server puede hacer todo esto solo. En **Ajustes → Clasificación automática**, active **Clasificar automáticamente los archivos nuevos**: primero pregunta, porque las líneas listas se guardarán sin usted, también las que ya aparecen.

- Cada **5 minutos** (se puede cambiar, de 1 a 1440), el servidor mira sus carpetas de origen.
- Un archivo se toma **cuando su descarga ha terminado**: el mismo tamaño que en la pasada anterior. Los archivos que aún se descargan (`.part`, `.!qB`, `.crdownload`…) se dejan fuera.
- Los nuevos archivos terminados lanzan un análisis, y luego se guardan las líneas **listas**. Las líneas por elegir, las no encontradas y los archivos por revisar **le esperan**, como tras un clic en **Analizar**.
- Una línea que usted deja lista (un resultado elegido, una carpeta elegida, un idioma indicado) se guarda en la pasada siguiente, aunque no haya archivos nuevos.
- La página Análisis indica que está activada, y los ajustes muestran su última pasada y lo que guardó.

Todo lo que guarda está en el **Historial**, marcado como guardado por la clasificación automática, y se deshace como lo demás.

## Notificaciones

Tras cada orden, manual o automático, S.O.K Server puede avisar a sus otras aplicaciones. Configúrelas en **Ajustes → Notificaciones**: haga clic en una línea, rellénela, **Guardar** y luego **Probar**:

| Destino | Qué indicar | Qué hace |
| --- | --- | --- |
| **Discord** | La dirección de un webhook de un canal (ajustes del canal → Integraciones → Webhooks) | Publica los archivos renombrados |
| **Jellyfin** | Su dirección (`http://jellyfin:8096`) y una clave de API (Panel de control → Claves de API) | Actualiza las bibliotecas |
| **Plex** | Su dirección (`http://plex:32400`) y su token de Plex | Actualiza las bibliotecas |
| **Webhook** | Cualquier dirección | Envía el orden en JSON (Home Assistant, n8n…) |

Las direcciones de los webhooks, la clave y el token no vuelven a mostrarse una vez guardados. Cuando la clasificación automática no puede guardar archivos por falta de espacio, Discord, el webhook y el script también reciben aviso.

**Un script** también puede ejecutarse tras cada orden, con el orden en JSON en su entrada y `SOK_MEDIA_TYPE`, `SOK_RENAMED` y `SOK_AUTO` en su entorno. Por seguridad, no se configura desde la página web: ponga el script en una carpeta montada e indique su ruta en el `environment` del contenedor, por ejemplo `SOK_AFTER_RENAME=/config/after-rename.sh`.

## Ajustes

Los ajustes caben en una sola página de bloques, y cada cambio se guarda al momento. A la derecha, la vista previa en directo muestra un archivo antes y después, con el modelo de nombre que está editando.

- **Carpetas**: sus **orígenes** (vigilados) y los **destinos** de cada tipo; el primero de un tipo es el predeterminado. Haga clic en **Examinar…** para elegir una carpeta del servidor.
- **Comportamiento**: el **modo de archivo** (**Enlace duro**, por defecto, **Copiar** o **Mover**), luego los mismos interruptores que en la app (vea [Ajustes](/es/guide/settings#comportamiento)), los [tres interruptores de los vídeos](#los-propios-vídeos), **Idioma dudoso** y **Dejar libre en cada disco** (1 GB por defecto): antes de guardar, el servidor comprueba que los discos que reciben copias conservan ese espacio; si no, nada se mueve y dice cuánto falta. En modo enlace duro, comprueba que los enlaces funcionan entre sus carpetas y, si no, dice qué cambiar, con una tecla para pasar a **Copiar**.
- **Clasificación automática** y **Notificaciones**: vea más arriba.
- **Nombres de archivo**: los modelos de nombre, los mismos que en la app (vea [Ajustes → Nombres de archivo](/es/guide/settings#nombres-de-archivo)).
- **Orígenes**: los servicios que se buscan primero para cada tipo, y sus claves. A diferencia de la app, la imagen **no tiene ninguna clave integrada**: TMDB (películas y series) necesita su propia clave, gratuita en [themoviedb.org](https://www.themoviedb.org/settings/api). Deezer, MusicBrainz y Open Library funcionan sin clave. Haga clic en un servicio, pegue la clave, **Guardar** y luego **Probar**. Las claves se guardan cifradas y no vuelven a mostrarse. Las claves dadas por variables de entorno, como `API_KEY_TMDB_V4`, aparecen como *Definida por una variable de entorno* y no se pueden cambiar desde la interfaz.
- **Apariencia**: el **tema**, **Oscuro** (por defecto), **Claro** o **Sistema**, guardado en cada navegador, y el **idioma** de la interfaz y de los nombres de carpeta.
- **Cuenta** y **Acerca de**: quién ha iniciado sesión, la versión, la carpeta de datos y la documentación.

## Historial y deshacer

El **Historial** enumera sus órdenes por día, con su hora, su tipo, sus archivos, de dónde y adónde. Haga clic en uno para ver sus archivos con lo que era cada uno: **Deshacer esto** devuelve todos los archivos del orden, tras una confirmación; **Devolver** devuelve un solo archivo (con sus subtítulos). Tras un deshacer parcial, **Deshacer el resto** lo termina.

- Un **enlace duro** o una **copia** se borra: el original nunca se movió. Una copia convertida a MKV, o en la que se escribieron idiomas o información, también se borra mientras su original esté ahí.
- Un archivo **movido** vuelve a su carpeta anterior.

Deshacer nunca sustituye un archivo, como en la app (vea [Historial y deshacer](/es/guide/history#lo-que-hace-deshacer)).

### Archivos ya procesados

Con enlaces duros, un archivo renombrado se queda en sus descargas. S.O.K lo recuerda y lo deja fuera de los análisis siguientes, mientras no cambie: la página Análisis indica cuántos se dejan de lado, con **Mostrarlos**. La lista **Ya procesados** del Historial los muestra; elija los que quiere recuperar (la marca de una miniatura, <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>-clic o una pulsación larga) y haga clic en **Analizar de nuevo**: el próximo análisis los toma como si acabaran de llegar. Un archivo cuyo orden se deshizo también se analiza de nuevo.

## Actualizar

```sh
docker compose pull
docker compose up -d
```

Sus ajustes, su historial y sus elecciones se conservan en `/config`.

## Detrás de un proxy inverso

S.O.K Server funciona detrás de Nginx, Traefik o Caddy. Si su proxy ya pide un inicio de sesión (Authelia, Authentik…), puede desactivar el inicio de sesión de S.O.K con `SOK_AUTH=none`: un aviso recuerda entonces que el proxy protege el servidor.
