---
title: FAQ i rozwiązywanie problemów
description: Odpowiedzi na częste pytania i rozwiązania typowych problemów.
order: 7
---

## Ogólne

### Czy S.O.K jest bezpłatny?

Tak. S.O.K jest bezpłatny i otwartoźródłowy, na licencji MIT. Kod źródłowy jest na [GitHubie](https://github.com/SOKTeam/S.O.K).

### Czy S.O.K może działać na serwerze NAS lub serwerze domowym?

Tak: [S.O.K Server](/pl/guide/server) to obraz Dockera z interfejsem webowym. Porządkuje pobrane pliki za pomocą twardych dowiązań, więc torrenty dalej są udostępniane, i może sam porządkować nowe pobrane pliki.

### Czy S.O.K kopiuje, czy przenosi moje pliki?

Domyślnie je **przenosi**: po porządkowaniu plików nie ma już w folderze źródłowym. W [Ustawienia → Zachowanie](/pl/guide/settings#zachowanie) tryb plików może je **kopiować** albo tworzyć **twarde dowiązania**: oryginał zostaje na miejscu (torrent dalej jest udostępniany) bez zajmowania dodatkowego miejsca. Przed porządkowaniem warto sprawdzić nowe nazwy na liście. Jeśli coś poszło nie tak, wystarczy kliknąć **Cofnij porządkowanie** na końcu strony albo cofnąć je na stronie [Historia](/pl/guide/history).

### Czy moja biblioteka jest zgodna z Plex, Jellyfin lub Kodi?

Tak. Domyślne nazwy i foldery (`Serial/Sezon 1/Serial S01E01 Tytuł.mkv`, `Film (Rok).mkv`) są zgodne z konwencjami, których oczekują te serwery multimediów.

### Czy potrzebne jest konto lub klucz API?

Nie, nie dla filmów, seriali, muzyki i książek: TMDB i TVDB mają wbudowany klucz, a Deezer, MusicBrainz, Google Books i Open Library są bezpłatne. Gry wymagają bezpłatnego klucza osobistego (RAWG) albo połączenia (IGDB). Zob. [Ustawienia → Źródła](/pl/guide/settings#źródła).

### Czy S.O.K potrzebuje połączenia z internetem?

Tak, aby przeszukiwać bazy danych. Zmiana nazw i przenoszenie plików odbywają się na komputerze.

## Problemy

### „Nie rozpoznano plików multimedialnych”

- Należy sprawdzić, czy folder zawiera pliki w [obsługiwanym formacie](/pl/guide/tv-shows#zanim-państwo-zaczną). Komunikat wymienia rozszerzenia akceptowane przez S.O.K.
- Archiwa, programy i dokumenty tekstowe są akceptowane tylko na stronie ich typu.

### Wyszukiwanie nie znajduje mojego materiału

- Należy wyszukać tytuł oryginalny albo tytuł w języku wybranym w *Ustawieniach*.
- Na stronie *Filmy* warto dodać rok do tekstu wyszukiwania: `Dune 2021`.
- Należy sprawdzić połączenie z internetem.

### Nazwa pliku jest źle odczytywana

Wyświetlany tytuł, rok lub numer utworu nie jest właściwy: S.O.K nie wie, jak nazywają się pliki. Należy dodać wzorzec w [Ustawienia → Formaty wejściowe](/pl/guide/settings#formaty-wejściowe) i sprawdzić go na nazwie pliku.

### Znaleziono niewłaściwy serial lub film

Należy wybrać jego wiersz, kliknąć **To nie to** na scenie, wpisać inny tytuł i kliknąć właściwy wynik. Nowa nazwa od razu się aktualizuje.

### Niektóre odcinki nie są rozpoznawane

Nazwa pliku nie zawiera numeru sezonu i odcinka, który S.O.K umie odczytać. Należy opisać, jak nazywają się pliki, w [Ustawienia → Formaty wejściowe](/pl/guide/settings#formaty-wejściowe), na przykład `{title} - Episode {episode}`, albo zmienić nazwę pliku tak, by zawierała `S01E02` lub `1x02`. Następnie dodać folder ponownie.

### Przycisk porządkowania jest wyszarzony

Nic jeszcze nie zostało rozpoznane albo strona nie ma miejsca docelowego: należy kliknąć **Zmień folder** i je wybrać albo ustawić je w [Ustawienia → Miejsca docelowe](/pl/guide/settings#miejsca-docelowe).

### „Nie udało się przenieść 1 pliku.”

Plik jest oznaczony na liście jako *nie przeniesiono*. Najczęstsze przyczyny:

- **Plik jest otwarty w innym programie** (na przykład w odtwarzaczu). Należy go zamknąć i uporządkować ponownie.
- **Brak uprawnień** do zapisu w folderze docelowym.
- **Dysk docelowy jest pełny lub został odłączony** w trakcie przenoszenia.

> Gdy w miejscu docelowym istnieje już plik o tej samej nazwie, S.O.K zostawia przenoszony plik na miejscu, o ile *Pomiń duplikaty* jest włączone (domyślnie jest). Gdy jest wyłączone, plik zostaje zastąpiony; aby zachować kopię zastąpionego pliku, należy włączyć *Kopia zapasowa przed zmianą nazwy* w [Ustawienia → Zachowanie](/pl/guide/settings#zachowanie).

### Pliki pozostawione na miejscu po cofnięciu

Te pliki zostały przeniesione lub usunięte po porządkowaniu albo inny plik ma teraz ich starą nazwę. S.O.K nigdy nie zastępuje pliku. Zob. [Historia i cofanie](/pl/guide/history#co-robi-cofnięcie).

### Usługa pokazuje „Do skonfigurowania”

Ta usługa wymaga klucza lub połączenia. Należy ją skonfigurować w [Ustawienia → Źródła](/pl/guide/settings#źródła) albo wybrać inną usługę w *Szukane najpierw*.

### Windows twierdzi, że instalator nie jest bezpieczny

Windows SmartScreen ostrzega przed programami, których jeszcze nie zna. Należy kliknąć **Więcej informacji**, a potem **Uruchom mimo to**. S.O.K zawsze warto pobierać ze strony [Pobierz](/pl/download) lub z [wydań na GitHubie](https://github.com/SOKTeam/S.O.K/releases).

### macOS twierdzi, że nie można otworzyć S.O.K

S.O.K nie jest jeszcze notaryzowany przez Apple, więc macOS blokuje go za pierwszym razem. Należy zamknąć komunikat, przejść do **Ustawienia systemowe → Prywatność i ochrona** i kliknąć **Otwórz mimo to** obok komunikatu o S.O.K. Zob. [Pierwsze kroki](/pl/guide/getting-started#macos).

### Nic się nie dzieje po otwarciu AppImage w Linuksie

- Należy sprawdzić, czy plik może działać jako program: *Właściwości → Zezwolenie na wykonywanie pliku jako programu* lub `chmod +x` w terminalu. Zob. [Pierwsze kroki](/pl/guide/getting-started#linux).
- Należy sprawdzić, czy pobrano wersję dla właściwego procesora (`uname -m` wypisuje `x86_64` dla Intel/AMD i `aarch64` dla ARM).
- Uruchomienie z terminala pokazuje błąd. Jeśli wspomina o FUSE, należy uruchomić plik poleceniem `./SOK_Linux_*.AppImage --appimage-extract-and-run`.

## Problem nadal występuje?

Prosimy [zgłosić problem na GitHubie](https://github.com/SOKTeam/S.O.K/issues) i opisać, co zostało zrobione, czego się oczekiwało i co się stało, podając wersję S.O.K (widoczną w *Ustawienia → O aplikacji*).
