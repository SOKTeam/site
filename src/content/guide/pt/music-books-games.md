---
title: Música, livros e jogos
description: Renomeie e arrume álbuns, faixas, livros e jogos numa biblioteca limpa.
order: 4
---

Estas páginas funcionam como a página [Filmes](/pt/guide/movies): largue os seus ficheiros, verifique a lista, escolha o destino com **Mudar de pasta** e clique na tecla em baixo (**Arrumar as faixas**, **Arrumar os livros**, **Arrumar os jogos**). Os elementos de que o S.O.K não tem a certeza esperam pela sua resposta na cena; **Não é isto** e **Deixar este ficheiro** funcionam da mesma forma.

> **Importante:** por predefinição, os ficheiros são **movidos**, não copiados (consulte o modo de ficheiro em [Definições → Comportamento](/pt/guide/settings#comportamento)). Pode anular uma arrumação no fim da página ou a partir da página [Histórico](/pt/guide/history).

## Música

**Formatos suportados:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

A página **Música** mostra capas. Largue álbuns e faixas soltas em conjunto: as faixas de uma pasta de álbum formam um álbum, procurado como álbum, e uma faixa sozinha é procurada como faixa. A frase por baixo do título indica quantos álbuns foram encontrados (*Em 2 álbuns.*).

Clique numa capa para ver o álbum na cena, com as suas faixas e a duração. Quando o S.O.K não tem a certeza, a cena pergunta **O que é?**: procure o álbum ou o título, com o artista se quiser, e clique no resultado certo.

O S.O.K usa o artista, o álbum e o ano do álbum encontrado online, e o título e o número de cada faixa a partir das etiquetas (ou do nome, como `01 - Título.mp3` ou `Artista - Álbum - 01 - Título.mp3`). Uma faixa solta é reconhecida quando um resultado tem o seu título e, se o ficheiro os indicar, o artista e o álbum. Uma faixa encontrada apenas em coletâneas espera sempre pela sua resposta: escolha a edição certa.

As faixas seguem o [formato da música](/pt/guide/settings#nomes-de-ficheiros), `{artist} - {album}/{track} - {title}` por predefinição. A `/` cria uma pasta:

```text
Música/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
**Bases de dados:** Deezer e MusicBrainz (gratuitas), Spotify (com uma ligação) e Last.fm (com uma chave pessoal).

## Livros

**Formatos suportados:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

O S.O.K lê o autor e o título em nomes de ficheiros como:

- `Autor - Título.epub`
- `Autor - Título (2023).epub`
- `Autor - [Série 01] - Título.epub`

Um livro é reconhecido quando um resultado tem o seu título e o seu autor. O ano não é comparado: é muitas vezes o da primeira edição.

Cada livro vai para uma pasta do autor, depois para uma do livro, e recebe o [formato dos livros](/pt/guide/settings#nomes-de-ficheiros):

```text
Livros/
└── Frank Herbert/
    └── Frank Herbert - Dune (1965)/
        └── Frank Herbert - Dune (1965).epub
```
**Bases de dados:** Google Books e Open Library (gratuitas).

## Jogos

**Formatos suportados:** imagens de disco (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) e ROMs de cartuchos (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Os ficheiros de um mesmo jogo, como um `.cue` e os seus `.bin` ou vários discos, formam uma só linha. A pesquisa deixa de fora as etiquetas do nome (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Os jogos são arrumados por plataforma, encontrada graças a uma etiqueta `[SNES]` no nome, à extensão ou a um nome de pasta como `PS1`. Um jogo de um só ficheiro mantém as etiquetas do nome, em que as coleções de ROMs se baseiam, e segue o [formato dos jogos](/pt/guide/settings#nomes-de-ficheiros). Um jogo de vários ficheiros tem a sua própria pasta e mantém os nomes dos ficheiros, já que um `.cue` cita os seus `.bin` pelo nome:

```text
Jogos/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Bases de dados:** RAWG (com uma chave gratuita) e IGDB (com uma ligação). Consulte [Definições → Fontes](/pt/guide/settings#fontes).
