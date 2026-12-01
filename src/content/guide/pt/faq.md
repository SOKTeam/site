---
title: Perguntas frequentes e resolução de problemas
description: Respostas às perguntas mais comuns e soluções para os problemas habituais.
order: 7
---

## Geral

### O S.O.K é gratuito?

Sim. O S.O.K é livre e gratuito, com licença MIT. O código-fonte está no [GitHub](https://github.com/opalehq/S.O.K).

### O S.O.K pode funcionar num NAS ou num servidor doméstico?

Sim: o [S.O.K Server](/pt/guide/server) é uma imagem Docker com uma interface web. Arruma as suas transferências com ligações físicas, para que os torrents continuem a ser partilhados, e pode arrumar sozinho as novas transferências.

### O S.O.K copia ou move os meus ficheiros?

Por predefinição, **move-os**: depois de uma arrumação, os ficheiros já não estão na pasta de origem. Em [Definições → Comportamento](/pt/guide/settings#comportamento), o modo de ficheiro pode **copiá-los**, ou criar **ligações físicas**: o original fica onde está (um torrent continua a ser partilhado) sem ocupar mais espaço. Verifique os novos nomes na lista antes de arrumar. Se algo correu mal, clique em **Anular a arrumação** no fim da página, ou anule-a a partir da página [Histórico](/pt/guide/history).

### A minha biblioteca é compatível com o Plex, o Jellyfin ou o Kodi?

Sim. Os nomes e pastas predefinidos (`Série/Temporada 1/Série S01E01 Título.mkv`, `Filme (Ano).mkv`) seguem as convenções esperadas por estes servidores multimédia.

### É preciso uma conta ou uma chave de API?

Não, não para filmes, séries, música e livros: o TMDB e o TVDB têm uma chave incluída, e o Deezer, o MusicBrainz, o Google Books e o Open Library são gratuitos. Os jogos precisam de uma chave pessoal gratuita (RAWG) ou de uma ligação (IGDB). Consulte [Definições → Fontes](/pt/guide/settings#fontes).

### O S.O.K precisa de ligação à internet?

Sim, para consultar as bases de dados. A renomeação e a deslocação dos ficheiros fazem-se no seu computador.

## Problemas

### «Nenhum ficheiro multimédia reconhecido»

- Verifique se a pasta contém ficheiros num [formato suportado](/pt/guide/tv-shows#antes-de-começar). A mensagem lista as extensões aceites pelo S.O.K.
- Ficheiros comprimidos, programas e documentos de texto só são aceites na página do seu tipo.

### A pesquisa não encontra o meu conteúdo

- Procure o título original, ou o título no idioma escolhido nas *Definições*.
- Na página *Filmes*, acrescente o ano ao texto de pesquisa: `Dune 2021`.
- Verifique a sua ligação à internet.

### Um nome de ficheiro é mal lido

O título, o ano ou o número de faixa mostrado não é o certo: o S.O.K não sabe como os seus ficheiros se chamam. Acrescente um padrão em [Definições → Formatos de entrada](/pt/guide/settings#formatos-de-entrada) e verifique-o com um nome de ficheiro.

### Foi encontrada a série ou o filme errado

Escolha a sua linha, clique em **Não é isto** na cena, escreva outro título e clique no resultado certo. O novo nome atualiza-se de imediato.

### Alguns episódios não são reconhecidos

O nome do ficheiro não tem um número de temporada e de episódio que o S.O.K saiba ler. Descreva como os seus ficheiros se chamam em [Definições → Formatos de entrada](/pt/guide/settings#formatos-de-entrada), por exemplo `{title} - Episode {episode}`, ou renomeie o ficheiro para que contenha `S01E02` ou `1x02`. Depois adicione a pasta de novo.

### A tecla para arrumar está cinzenta

Ainda nada foi reconhecido, ou a página não tem destino: clique em **Mudar de pasta** e escolha um, ou defina-o em [Definições → Destinos](/pt/guide/settings#destinos).

### «1 ficheiro não conseguiu mudar de lugar.»

O ficheiro aparece como *não mudou* na lista. As causas mais frequentes:

- **Um ficheiro está aberto noutro programa** (um leitor multimédia, por exemplo). Feche-o e arrume de novo.
- **Não tem permissão** para escrever na pasta de destino.
- **O disco de destino está cheio ou foi desligado** durante a deslocação.

> Quando já existe no destino um ficheiro com o mesmo nome, o S.O.K deixa o seu onde está, desde que *Ignorar duplicados* esteja ativado (está, por predefinição). Se estiver desativado, o ficheiro é substituído; para guardar uma cópia do ficheiro substituído, ative *Cópia de segurança antes de renomear* em [Definições → Comportamento](/pt/guide/settings#comportamento).

### Ficheiros deixados no lugar depois de uma anulação

Estes ficheiros foram movidos ou eliminados depois da arrumação, ou outro ficheiro tem agora o seu nome antigo. O S.O.K nunca substitui um ficheiro. Consulte [Histórico e anulação](/pt/guide/history#o-que-faz-a-anulação).

### Um serviço mostra «Por configurar»

Este serviço precisa de uma chave ou de uma ligação. Configure-o em [Definições → Fontes](/pt/guide/settings#fontes), ou escolha outro serviço em *Procurado primeiro*.

### O Windows diz que o instalador não é seguro

O Windows SmartScreen avisa sobre programas que ainda não conhece. Clique em **Mais informações** e depois em **Executar mesmo assim**. Transfira sempre o S.O.K a partir da página [Transferir](/pt/download) ou das [versões no GitHub](https://github.com/opalehq/S.O.K/releases).

### O macOS diz que o S.O.K não pode ser aberto

O S.O.K ainda não está notarizado pela Apple, por isso o macOS bloqueia-o da primeira vez. Feche a mensagem, vá a **Definições do Sistema → Privacidade e segurança** e clique em **Abrir mesmo assim** junto à mensagem sobre o S.O.K. Veja [Primeiros passos](/pt/guide/getting-started#macos).

### Não acontece nada ao abrir a AppImage no Linux

- Verifique se o ficheiro pode ser executado como programa: *Propriedades → Permitir executar o ficheiro como programa*, ou `chmod +x` num terminal. Veja [Primeiros passos](/pt/guide/getting-started#linux).
- Verifique se transferiu a versão certa para o seu processador (`uname -m` mostra `x86_64` para Intel/AMD e `aarch64` para ARM).
- Inicie-a a partir de um terminal para ver o erro. Se mencionar FUSE, inicie-a com `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## Ainda com problemas?

[Abra uma issue no GitHub](https://github.com/opalehq/S.O.K/issues) e descreva o que fez, o que esperava e o que aconteceu. Indique a sua versão do S.O.K (mostrada em *Definições → Sobre*).
