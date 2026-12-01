---
title: FAQ et dépannage
description: Les réponses aux questions fréquentes et les solutions aux problèmes courants.
order: 7
---

## Général

### S.O.K est-il gratuit ?

Oui. S.O.K est libre et gratuit, sous licence MIT. Le code source est sur [GitHub](https://github.com/opalehq/S.O.K).

### S.O.K peut-il tourner sur un NAS ou un serveur maison ?

Oui : [S.O.K Server](/fr/guide/server) est une image Docker avec une interface web. Il range vos téléchargements avec des liens durs, pour que les torrents continuent d'être partagés, et peut ranger les nouveaux téléchargements tout seul.

### S.O.K copie-t-il ou déplace-t-il mes fichiers ?

Par défaut, il les **déplace** : après un rangement, les fichiers ne sont plus dans le dossier source. Dans [Réglages → Comportement](/fr/guide/settings#comportement), le mode de fichier peut les **copier**, ou créer des **liens durs** : l'original reste à sa place (un torrent continue d'être partagé) sans prendre plus de place. Vérifiez les nouveaux noms dans la liste avant de ranger. En cas d'erreur, cliquez sur **Annuler le rangement** à la fin de la page, ou annulez-le depuis la page [Historique](/fr/guide/history).

### Ma bibliothèque est-elle compatible avec Plex, Jellyfin ou Kodi ?

Oui. Les noms et dossiers par défaut (`Série/Saison 1/Série S01E01 Titre.mkv`, `Film (Année).mkv`) suivent les conventions attendues par ces serveurs multimédias.

### Faut-il un compte ou une clé d'API ?

Non, pas pour les films, les séries, la musique et les livres : TMDB et TVDB sont fournis avec une clé intégrée, et Deezer, MusicBrainz, Google Books et Open Library sont gratuits. Les jeux demandent une clé personnelle gratuite (RAWG) ou une connexion (IGDB). Voir [Réglages → Sources](/fr/guide/settings#sources).

### S.O.K a-t-il besoin d'une connexion internet ?

Oui, pour interroger les bases de données. Le renommage et le déplacement des fichiers se font sur votre ordinateur.

## Problèmes

### « Aucun fichier multimédia reconnu »

- Vérifiez que le dossier contient des fichiers dans un [format pris en charge](/fr/guide/tv-shows#avant-de-commencer). Le message liste les extensions acceptées.
- Les archives, les programmes et les documents texte ne sont acceptés que dans la page de leur type.

### La recherche ne trouve pas mon média

- Cherchez le titre original, ou le titre dans la langue choisie dans les *Réglages*.
- Sur la page *Films*, ajoutez l'année au texte de recherche : `Dune 2021`.
- Vérifiez votre connexion internet.

### Un nom de fichier est mal lu

Le titre, l'année ou le numéro de piste affiché n'est pas le bon : S.O.K ne sait pas comment vos fichiers sont nommés. Ajoutez un modèle dans [Réglages → Formats d'entrée](/fr/guide/settings#formats-dentrée) et vérifiez-le avec un nom de fichier.

### La mauvaise série ou le mauvais film a été trouvé

Choisissez sa ligne, cliquez sur **Ce n'est pas ça** sur la scène, tapez un autre titre et cliquez sur le bon résultat. Le nouveau nom se met à jour aussitôt.

### Certains épisodes ne sont pas reconnus

Le nom du fichier n'a pas de numéro de saison et d'épisode que S.O.K sait lire. Décrivez comment vos fichiers sont nommés dans [Réglages → Formats d'entrée](/fr/guide/settings#formats-dentrée), par exemple `{title} - Episode {episode}`, ou renommez le fichier pour qu'il contienne `S01E02` ou `1x02`. Ajoutez ensuite le dossier à nouveau.

### La touche pour ranger est grisée

Rien n'est encore reconnu, ou la page n'a pas de destination : cliquez sur **Changer de dossier** et choisissez-en une, ou réglez-la dans [Réglages → Destinations](/fr/guide/settings#destinations).

### « 1 fichier n'a pas pu bouger »

Le fichier est marqué *pas bougé* dans la liste. Les causes les plus fréquentes :

- **Un fichier est ouvert dans un autre programme** (un lecteur vidéo, par exemple). Fermez-le et rangez à nouveau.
- **Vous n'avez pas le droit** d'écrire dans le dossier de destination.
- **Le disque de destination est plein ou a été débranché** pendant le déplacement.

> Quand un fichier du même nom existe déjà dans la destination, S.O.K laisse le vôtre à sa place, tant que *Ignorer les doublons* est activé (c'est le cas par défaut). S'il est désactivé, le fichier est remplacé ; pour garder une copie du fichier remplacé, activez *Sauvegarder avant renommage* dans [Réglages → Comportement](/fr/guide/settings#comportement).

### Des fichiers laissés en place après une annulation

Ces fichiers ont été déplacés ou supprimés depuis le rangement, ou un autre fichier porte maintenant leur ancien nom. S.O.K ne remplace jamais un fichier. Voir [Historique et annulation](/fr/guide/history#ce-que-fait-une-annulation).

### Un service affiche « À configurer »

Ce service a besoin d'une clé ou d'une connexion. Configurez-le dans [Réglages → Sources](/fr/guide/settings#sources), ou choisissez un autre service dans *Cherché en premier*.

### Windows dit que l'installateur n'est pas sûr

Windows SmartScreen se méfie des logiciels qu'il ne connaît pas encore. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**. Téléchargez toujours S.O.K depuis la page [Télécharger](/fr/download) ou depuis les [versions GitHub](https://github.com/opalehq/S.O.K/releases).

### macOS dit que S.O.K ne peut pas être ouvert

S.O.K n'est pas encore notarié par Apple, donc macOS le bloque la première fois. Cliquez sur **Terminé**, puis allez dans **Réglages Système → Confidentialité et sécurité** et cliquez sur **Ouvrir quand même** à côté du message concernant S.O.K. Voir [Prise en main](/fr/guide/getting-started#macos).

### Rien ne se passe quand j'ouvre l'AppImage sur Linux

- Vérifiez que le fichier a le droit de s'exécuter comme un programme : *Propriétés → Autoriser l'exécution du fichier comme un programme*, ou `chmod +x` dans un terminal. Voir [Prise en main](/fr/guide/getting-started#linux).
- Vérifiez que vous avez téléchargé la bonne version pour votre processeur (`uname -m` affiche `x86_64` pour Intel/AMD, `aarch64` pour ARM).
- Lancez-le depuis un terminal pour voir l'erreur. Si elle parle de FUSE, lancez-le avec `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## Toujours bloqué ?

[Ouvrez une issue sur GitHub](https://github.com/opalehq/S.O.K/issues) en décrivant ce que vous avez fait, ce que vous attendiez et ce qui s'est passé. Ajoutez votre version de S.O.K (affichée dans *Réglages → À propos*).
