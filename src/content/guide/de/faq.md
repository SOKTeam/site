---
title: FAQ und Fehlerbehebung
description: Antworten auf häufige Fragen und Lösungen für häufige Probleme.
order: 7
---

## Allgemein

### Ist S.O.K kostenlos?

Ja. S.O.K ist kostenlos und quelloffen, unter der MIT-Lizenz. Der Quellcode liegt auf [GitHub](https://github.com/opalehq/S.O.K).

### Läuft S.O.K auf einem NAS oder Heimserver?

Ja: [S.O.K Server](/de/guide/server) ist ein Docker-Image mit einer Weboberfläche. Es ordnet Ihre Downloads mit Hardlinks, damit Torrents weiter geteilt werden, und kann neue Downloads selbst sortieren.

### Kopiert oder verschiebt S.O.K meine Dateien?

Standardmäßig **verschiebt** es sie: Nach einer Sortierung sind die Dateien nicht mehr im Quellordner. Unter [Einstellungen → Verhalten](/de/guide/settings#verhalten) kann der Dateimodus sie **kopieren** oder **Hardlinks** anlegen: Das Original bleibt, wo es ist (ein Torrent wird weiter geteilt), ohne mehr Platz zu belegen. Prüfen Sie die neuen Namen in der Liste, bevor Sie sortieren. Ging etwas schief, klicken Sie am Ende der Seite auf **Umbenennung rückgängig machen** oder machen Sie es auf der Seite [Verlauf](/de/guide/history) rückgängig.

### Ist meine Bibliothek mit Plex, Jellyfin oder Kodi kompatibel?

Ja. Die Standardnamen und -ordner (`Serie/Staffel 1/Serie S01E01 Titel.mkv`, `Film (Jahr).mkv`) folgen den Konventionen, die diese Medienserver erwarten.

### Brauche ich ein Konto oder einen API-Schlüssel?

Nein, nicht für Filme, Serien, Musik und Bücher: TMDB und TVDB haben einen integrierten Schlüssel, und Deezer, MusicBrainz, Google Books und Open Library sind kostenlos. Spiele brauchen einen kostenlosen persönlichen Schlüssel (RAWG) oder eine Verbindung (IGDB). Siehe [Einstellungen → Quellen](/de/guide/settings#quellen).

### Braucht S.O.K eine Internetverbindung?

Ja, um die Datenbanken zu durchsuchen. Das Umbenennen und Verschieben der Dateien geschieht auf Ihrem Computer.

## Probleme

### „Keine Mediendatei erkannt“

- Prüfen Sie, ob der Ordner Dateien in einem [unterstützten Format](/de/guide/tv-shows#bevor-sie-beginnen) enthält. Die Meldung listet die Endungen auf, die S.O.K annimmt.
- Archive, Programme und Textdokumente werden nur auf der Seite ihres Typs angenommen.

### Die Suche findet mein Medium nicht

- Suchen Sie nach dem Originaltitel oder dem Titel in der Sprache, die in den *Einstellungen* gewählt ist.
- Fügen Sie auf der Seite *Filme* das Jahr zum Suchtext hinzu: `Dune 2021`.
- Prüfen Sie Ihre Internetverbindung.

### Ein Dateiname wird falsch gelesen

Titel, Jahr oder Titelnummer stimmen nicht: S.O.K weiß nicht, wie Ihre Dateien benannt sind. Fügen Sie unter [Einstellungen → Eingabeformate](/de/guide/settings#eingabeformate) ein Muster hinzu und prüfen Sie es mit einem Dateinamen.

### Die falsche Serie oder der falsche Film wurde gefunden

Wählen Sie die Zeile, klicken Sie auf der Bühne auf **Das ist er nicht**, geben Sie einen anderen Titel ein und klicken Sie auf das richtige Ergebnis. Der neue Name aktualisiert sich sofort.

### Manche Folgen werden nicht erkannt

Der Dateiname hat keine Staffel- und Folgennummer, die S.O.K lesen kann. Beschreiben Sie unter [Einstellungen → Eingabeformate](/de/guide/settings#eingabeformate), wie Ihre Dateien benannt sind, zum Beispiel `{title} - Episode {episode}`, oder benennen Sie die Datei so um, dass sie `S01E02` oder `1x02` enthält. Fügen Sie den Ordner dann erneut hinzu.

### Die Taste zum Sortieren ist ausgegraut

Noch nichts ist erkannt, oder die Seite hat kein Ziel: Klicken Sie auf **Ordner ändern** und wählen Sie eins, oder legen Sie es unter [Einstellungen → Ziele](/de/guide/settings#ziele) fest.

### „1 Datei konnte nicht bewegt werden.“

Die Datei ist in der Liste mit *nicht bewegt* markiert. Die häufigsten Ursachen:

- **Eine Datei ist in einem anderen Programm geöffnet** (zum Beispiel einem Mediaplayer). Schließen Sie es und sortieren Sie erneut.
- **Sie haben keine Berechtigung**, in den Zielordner zu schreiben.
- **Das Ziellaufwerk ist voll oder wurde** während des Verschiebens **getrennt**.

> Gibt es im Ziel schon eine Datei mit demselben Namen, lässt S.O.K Ihre Datei, wo sie ist, solange *Duplikate überspringen* aktiv ist (standardmäßig der Fall). Ist es aus, wird die Datei ersetzt; um eine Kopie der ersetzten Datei zu behalten, aktivieren Sie *Backup vor dem Umbenennen* unter [Einstellungen → Verhalten](/de/guide/settings#verhalten).

### Dateien nach einem Rückgängig liegen gelassen

Diese Dateien wurden seit der Sortierung verschoben oder gelöscht, oder eine andere Datei trägt jetzt ihren alten Namen. S.O.K ersetzt nie eine Datei. Siehe [Verlauf und Rückgängig](/de/guide/history#was-rückgängig-bewirkt).

### Ein Dienst zeigt „Einzurichten“

Dieser Dienst braucht einen Schlüssel oder eine Verbindung. Richten Sie ihn unter [Einstellungen → Quellen](/de/guide/settings#quellen) ein, oder wählen Sie unter *Zuerst gesucht* einen anderen Dienst.

### Windows hält das Installationsprogramm für unsicher

Windows SmartScreen warnt vor Software, die es noch nicht kennt. Klicken Sie auf **Weitere Informationen** und dann auf **Trotzdem ausführen**. Laden Sie S.O.K immer von der Seite [Download](/de/download) oder aus den [Releases auf GitHub](https://github.com/opalehq/S.O.K/releases) herunter.

### macOS sagt, S.O.K kann nicht geöffnet werden

S.O.K ist noch nicht von Apple notarisiert, deshalb blockiert macOS es beim ersten Mal. Schließen Sie die Meldung, öffnen Sie dann **Systemeinstellungen → Datenschutz & Sicherheit** und klicken Sie neben der Meldung zu S.O.K auf **Dennoch öffnen**. Siehe [Erste Schritte](/de/guide/getting-started#macos).

### Beim Öffnen des AppImage unter Linux passiert nichts

- Prüfen Sie, ob die Datei als Programm laufen darf: *Eigenschaften → Ausführen der Datei als Programm erlauben*, oder `chmod +x` im Terminal. Siehe [Erste Schritte](/de/guide/getting-started#linux).
- Prüfen Sie, ob Sie die richtige Version für Ihren Prozessor geladen haben (`uname -m` gibt `x86_64` für Intel/AMD aus, `aarch64` für ARM).
- Starten Sie es aus einem Terminal, um den Fehler zu sehen. Erwähnt er FUSE, starten Sie es mit `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## Weiterhin Probleme?

[Eröffnen Sie ein Issue auf GitHub](https://github.com/opalehq/S.O.K/issues) und beschreiben Sie, was Sie getan haben, was Sie erwartet haben und was passiert ist. Geben Sie Ihre S.O.K-Version an (zu sehen unter *Einstellungen → Über*).
