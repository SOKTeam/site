---
title: FAQ and troubleshooting
description: Answers to common questions and solutions to common problems.
order: 7
---

## General

### Is S.O.K free?

Yes. S.O.K is free and open source, under the MIT license. The source code is on [GitHub](https://github.com/SOKTeam/S.O.K).

### Can S.O.K run on a NAS or a home server?

Yes: [S.O.K Server](/guide/server) is a Docker image with a web interface. It organizes your downloads with hard links, so torrents keep seeding, and can sort new downloads on its own.

### Does S.O.K copy or move my files?

By default it **moves** them: after an organization, the files are no longer in the source folder. In [Settings → Behavior](/guide/settings#behavior), the file mode can **copy** them, or make **hard links**: the original stays where it is (a torrent keeps seeding) without taking more space. Check the new names in the list before you sort. If something went wrong, click **Undo the renaming** at the end of the page, or undo it from the [History](/guide/history) page.

### Is my library compatible with Plex, Jellyfin or Kodi?

Yes. The default names and folders (`Series/Season 1/Series S01E01 Title.mkv`, `Movie (Year).mkv`) follow the conventions these media servers expect.

### Do I need an account or an API key?

No, not for movies, TV shows, music and books: TMDB and TVDB come with a built-in key, and Deezer, MusicBrainz, Google Books and Open Library are free. Games need a free personal key (RAWG) or a connection (IGDB). See [Settings → Sources](/guide/settings#sources).

### Does S.O.K need an internet connection?

Yes, to search the databases. Renaming and moving files happen on your computer.

## Problems

### "No media file recognized"

- Check that the folder contains files in a [supported format](/guide/tv-shows#before-you-start). The message lists the extensions S.O.K accepts.
- Archives, programs and text documents are only accepted on the page of their type.

### The search does not find my media

- Search for the original title, or the title in the language selected in *Settings*.
- On the *Movies* page, add the year to the search text: `Dune 2021`.
- Check your internet connection.

### A file name is read wrong

The title, year or track number shown is not the right one: S.O.K does not know how your files are named. Add a pattern in [Settings → Input formats](/guide/settings#input-formats) and check it with a file name.

### The wrong series or movie was found

Select its line, click **This is not it** on the scene, type another title and click the right result. The new name updates immediately.

### Some episodes are not recognized

The file name has no season and episode number that S.O.K can read. Describe how your files are named in [Settings → Input formats](/guide/settings#input-formats), for example `{title} - Episode {episode}`, or rename the file so it contains `S01E02` or `1x02`. Then add the folder again.

### The sort key is greyed

Nothing is recognized yet, or the page has no destination: click **Change folder** and choose one, or set it in [Settings → Destinations](/guide/settings#destinations).

### "1 file could not move"

The file is marked *did not move* in the list. The most common causes:

- **A file is open in another program** (a media player, for example). Close it and sort again.
- **You do not have permission** to write to the destination folder.
- **The destination drive is full or was disconnected** during the move.

> When a file with the same name already exists in the destination, S.O.K leaves yours where it is, as long as *Skip duplicates* is on (it is by default). With it off, the file is replaced; to keep a copy of the replaced file, turn on *Backup before rename* in [Settings → Behavior](/guide/settings#behavior).

### Files left in place after an undo

These files were moved or deleted since the rename, or another file now has their old name. S.O.K never replaces a file. See [History and undo](/guide/history#what-an-undo-does).

### A service says "To set up"

This service needs a key or a connection. Set it up in [Settings → Sources](/guide/settings#sources), or choose another service in *Searched first*.

### Windows says the installer is unsafe

Windows SmartScreen warns about software it does not know yet. Click **More info**, then **Run anyway**. Always download S.O.K from the [Download](/download) page or from the [GitHub releases](https://github.com/SOKTeam/S.O.K/releases).

### macOS says S.O.K cannot be opened

S.O.K is not yet notarized by Apple, so macOS blocks it the first time. Click **Done**, then go to **System Settings → Privacy & Security** and click **Open Anyway** next to the S.O.K message. See [Getting started](/guide/getting-started#macos).

### Nothing happens when I open the AppImage on Linux

- Check that the file may run as a program: *Properties → Allow executing file as program*, or `chmod +x` in a terminal. See [Getting started](/guide/getting-started#linux).
- Check that you downloaded the right version for your processor (`uname -m` prints `x86_64` for Intel/AMD, `aarch64` for ARM).
- Start it from a terminal to see the error. If it mentions FUSE, start it with `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## Still stuck?

[Open an issue on GitHub](https://github.com/SOKTeam/S.O.K/issues) and describe what you did, what you expected and what happened. Add your S.O.K version (shown in *Settings → About*).
