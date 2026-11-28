---
title: Filmy
description: Zmiana nazw wielu plików filmowych naraz, każdy dopasowany do własnego filmu.
order: 3
---

Strona **Filmy** zmienia nazwy całej partii filmów naraz: każdy plik jest dopasowywany do własnego filmu.

**Obsługiwane formaty:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Krok po kroku

### 1. Dodanie filmów

Pliki wideo lub foldery należy upuścić w oknie albo kliknąć **Wybierz folder**. S.O.K szuka filmów w folderach, także w podfolderach. W każdej chwili można upuścić kolejne pliki: dołączą do listy.

S.O.K wyszukuje następnie każdy plik samodzielnie, na podstawie jego nazwy.

### 2. Sprawdzenie listy

Każdy film to jeden wiersz: plakat, znaleziony tytuł i rok, a pod nimi to, czym plik **było**, czyli jego pierwotna nazwa. Po prawej jakość odczytana z nazwy (`4K`, `1080p`…) i wskaźnik z pięcioma kreskami: na ile S.O.K jest pewny dopasowania.

Kliknięcie wiersza albo klawisze <kbd>↑</kbd> i <kbd>↓</kbd> pokazują go na scenie: plakat, format, rozmiar, bazę, która go rozpoznała, i pełną ścieżkę, pod którą **trafi**.

Zdanie pod tytułem podsumowuje listę, na przykład *6 rozpoznanych. 1 czeka na twoją odpowiedź.* Film jest rozpoznany, gdy wynik ma tytuł pliku i, jeśli plik go podaje, jego rok. Pozostałe czekają na odpowiedź:

- **Pasuje kilka wyników** albo **nic nie znaleziono** (tytuł pokazuje *Nieznany tytuł*): scena pyta **Który to film?** Należy wpisać tytuł w polu wyszukiwania (rok pozwala odróżnić remaki: `Dune 2021`) i kliknąć właściwy wynik. **Anuluj** wraca do sceny.
- **Dopasowanie jest błędne**: należy kliknąć **To nie to** na scenie, a następnie wyszukać i wybrać właściwy film.
- **Plik nie jest filmem** albo ma zostać pominięty: należy kliknąć **Zostaw ten plik**. Opuszcza listę i zostaje na swoim miejscu.

### 3. Wybór miejsca docelowego

Miejsce docelowe filmów to to z [Ustawienia → Miejsca docelowe](/pl/guide/settings#miejsca-docelowe). Aby je zmienić, należy kliknąć **Zmień folder** na dole. Wiersz pod przyciskami mówi, dokąd trafią filmy i ile nierozpoznanych plików zostanie na miejscu.

### 4. Porządkowanie

Należy kliknąć **Uporządkuj filmy**: liczba na przycisku to liczba rozpoznanych filmów. Skrót to <kbd>Cmd</kbd>+<kbd>R</kbd> na Macu, <kbd>Ctrl</kbd>+<kbd>R</kbd> w Windows i Linuksie.

Nazwy zmieniane są tylko rozpoznanym filmom; pozostałe zostają na liście. Nie ma potwierdzenia: lista pokazuje każdy przenoszony plik, a **Zatrzymaj** zatrzymuje po bieżącym pliku (to, co już uporządkowane, takie zostaje). W tym czasie można przejść na inną stronę.

Na końcu strona pokazuje *Uporządkowano 5 filmów.*, z każdą nową ścieżką, czasem trwania i tym, co zostało na miejscu. **Otwórz folder** pokazuje miejsce docelowe; **Cofnij porządkowanie** odkłada każdy plik dokładnie tam, gdzie był. Plik, który wciąż czeka, ma przycisk **Wybierz**: należy wybrać jego film, a potem uporządkować ponownie.

## Wynik

Przy domyślnym formacie każdy plik otrzymuje w folderze docelowym nazwę `Tytuł (Rok)`:

```text
Filmy/
├── Diuna (2021).mkv
├── Incepcja (2010).mp4
└── Matrix (1999).mkv
```
Format można zmienić w [Ustawienia → Nazwy plików](/pl/guide/settings#nazwy-plików), na przykład aby dodać jakość za pomocą `{quality}`. Napisy podążają za swoim filmem (zob. [Ustawienia → Zachowanie](/pl/guide/settings#zachowanie)).
