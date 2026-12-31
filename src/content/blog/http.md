---
title: HTTP
description: Czym jest protokół HTTP, w jaki sposób działa... oraz gdzie można coś zepsuć.
pubDate: 2026-12-31
tags:
  - cybersec
---

W poprzednim poście zakończyłem swoje zmagania z terminalem Linux, teraz pora przejść do następnego punktu w moim planie działania, czyli teorii sieci komputerowych.

Tak samo jak w jednym z poprzednich postów doprecyzuję, że nie będę przerabiał podstaw budowy i działania sieci, ani tym bardziej historii poszczególnych typów sieci. Jest to wiedza absolutnie podstawowa, która przewija się przez prawie każde źrodło wiedzy, z którego można się uczyć, więc nie ma sensu poświęcać dla niej dodatkowego czasu i pisać dodatkowe posty. W tym kamieniu milowym zamierzam się skupić na protokołach sieciowych, z wyłączeniem IP. Nie widzę na ten moment sensu, bym miał sprawdzać jak działa IP "pod maską", wystarczy mi bazowa wiedza o adresacji hostów w sieci.

Na pierwszy ogień idzie protokół HTTP.

"Hypertext Transmission Protocol", jest protokołem warstwy 4ej modelu TCP/IP, najczęściej działającym poprzez protokół TCP w wartswie 3ej modelu TCP/IP (ale zdażają się przypadki, kiedy można spotkać HTTP pracujący przez UDP).

Protokół ten działa na zasadach tzw. rządań (requests) i odpowiedzi (responses). Jest określany jako tzw. protokół bezstanowy, czyli pomiędzy osobnymi requestami nie zachowuje swoich poprzednich działań i danych. Requestem jest przygotowany w ustrukturyzowany sposób zestaw danych, przekazywany do niższej warstwy modelu sieciowego. Tak jak inne zestawy danych w protokołach sieciowych najwyższych warstw modelów sieci, tak i tutaj request HTTP składa się z dwóch części - tzw. "upper layer header" i "upper layer data", którymi w przypadku HTTP są dwie struktury: nagłówek i ciało (header and body). Dokładnie tak samo wygląda sprawa z respondem, czyli odpowiedzią serwera, którą otrzymuje wysyłający request.

Teraz trochę praktyki, by pokazać jak działa oraz jak fizycznie na maszynie wygląda request. Do tego celu użyję lokalnego serwera WWW od Astro, na którym stoi ten blog 😁 oraz narzędzia `curl`. Jest to program terminalowy, który pozwala na wysyłanie danych do serwerów oraz ich pobieranie z serwerów, za pośrednictwem adresacji URL.

Mój lokalny serwer z Astro pracuje pod adresem `http://localhost:4321/blog` i tak też będzie trzeba go wywoływać komendą `curl`:

```bash
curl -v -o /dev/null http://localhost:4321/blog
```

Parametr "v" nakazuje `curl`owi wyświetlić wszystko, co zostało wysłane i odebrane, a parametr "o" nakazuje przekierować zawartość responda do usunięcia (jak działa "/dev/null" jest poza zakresem tego posta). Pozbywam się pobranej strony internetowej, ponieważ interesują mnie wyłącznie nagłówki requesta i responda HTTP. Dodatkowo, nie przekopiowałem do posta logów pracy `curl`a, które mi wypisał, nie są do niczego potrzebne.

Tak prezentuje się przykładowa struktura requestu HTTP z mojego środowiska:

```
> GET /blog HTTP/1.1
> Host: localhost:4321
> User-Agent: curl/8.5.0
> Accept: */*
> 
< HTTP/1.1 200 OK
< Vary: Origin
< content-type: text/html
< Date: Wed, 30 Dec 2026 01:16:42 GMT
< Connection: keep-alive
< Keep-Alive: timeout=5
< Transfer-Encoding: chunked
< 
{ [32592 bytes data]
100 35336    0 35336    0     0  6148k      0 --:--:-- --:--:-- --:--:-- 6901k

```

`>` oznacza dane wysłane do serwera, `<` oznacza dane przysłane z serwera. Poniżej wycięty fragment ciała responda.

Pierwsze linijki w obu przypadkach to identyfikacja protokołu. Dla requesta to: metoda, URL oraz wersja protokołu. Metoda to określenie, jakiego typu request HTTP ma zostać wysłany. Dla responda to: wersja protokołu, kod statusu oraz nazwa statusu.

Oto lista metod HTTP do komunikacji z serwerem:

- GET - pobiera zasób z serwera,
- POST - wysyłanie zasobu do serwera,
- PUT - przesyła plik na serwer,
- DELETE - usuwa zasób z serwera,
- HEAD - pobiera nagłówki (headers) wskazanego zasobu,
- TRACE - wysyła zasób do serwera, po czym serwer odpowiada tym samym zasobem, często używane w debugowaniu,
- OPTIONS - zwraca listę obsługiwanych metod przez serwer (niekoniecznie prawdziwą),
- CONNECT - przekierowuje połączenie dalej z serwera,
- PATH - aktualizuje dany zasób,

Listy kodów błędu HTTP nie będę tu zamieszczał, bo jest dość długa 😅 Dlatego napiszę, że jeśli zostanie zwrócone cokolwiek innego niż HTTP 200, to warto sprawdzać co to znaczy ☺️ Na [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) jest fajnie opisana lista.

Jeśli chodzi o opis, co można tutaj popsuć... to jest tego wiele 😆 Zaczynając od tego, że bazowy HTTP jest całkowicie nieszyfrowany, czyli każdy może odczytać zawartość całych requestów i respondów jeśli przechwyci pakiety, po ataki typu "brude force" kończąc, co pozwala na indeksowanie zawartości serwera w sposób zautomatyzowany. Przykładowo, podstawowym można by określić sprawdzenie zawartości pliku "robots.txt" i posłanie requestów do folderów serwera, które admin zaznaczył, że nie mają być indeksowane. Dodatkowo dochodzi podatność zwana "path traversal", pozwalająca wydostać się poza główny folder serwera do systemu plików poprzez modyfikacje adresu URL. To taki krótki opis tego, co można zepsuć na serwerze WWW, więcej będzie o tym przy ćwiczeniach w środowisku laboratoryjnym.

Tyle w dziejszym poście. W najbliższym wpisie będę najpewniej relacjonował moje ćwiczenia z narzędziami sieciowymi, pokroju już wspomnianego dziś `curl`a, `netcad` czy `wget`. Ma to na celu utrwalić moją wiedzę z działania z "surowym" HTTP, bliżej przyjżę się temu, jak działają poszczególne metody requestów i jak zachowują się moje laboratoryjne serwery. Najpewniej po tym pojawi się post z omówieniem protokołów TCP i UDP. Możliwe, że będzie ono również trochę pobieżne, bo nie widzę na ten moment potrzeby, by uczyć się tych protokołów tak dogłębnie.

Do następnego!