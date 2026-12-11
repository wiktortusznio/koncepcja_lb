# Zdjęcia do szkicu LUBREN

Strona jest gotowa na zdjęcia. Dopóki ich nie ma, w każdym miejscu widać elegancką ramkę-zaślepkę
z nazwą obiektu i nazwą pliku. Po wgraniu zdjęcia zaślepka sama znika. **Nie trzeba niczego zmieniać w kodzie.**

## Jak zapisać zdjęcia

1. Pobierz zdjęcia z galerii na obecnej stronie firmy.
2. Zapisz je w folderze `public/zdjecia/` **dokładnie pod nazwami z tabeli** (małe litery, bez polskich znaków, rozszerzenie `.jpg`). Uwaga na podwójne rozszerzenie: system czasem ukrywa „.jpg”, przez co plik zapisuje się jako `hero.jpg.jpg` i strona go nie widzi.
3. Na GitHubie: wejdź w folder `public/zdjecia` → **Add file → Upload files** → przeciągnij pliki → **Commit changes** (na gałęzi `main`).
4. Po około 1–2 minutach strona sama się przebuduje i zdjęcia się pojawią.

Proporcje i rozdzielczość nie muszą być idealne: strona sama przycina zdjęcia do ramek (nie rozciąga ich).
Zdjęcie w hero jest dodatkowo lekko przyciemnione na brzegach, a w tle użyte jako rozmyta poświata,
więc nawet stare zdjęcie w niskiej rozdzielczości (np. 640×480) wygląda dobrze.
Jeśli masz wybór, bierz największą wersję zdjęcia (najlepiej od 1200 px szerokości).

| Plik | Co przedstawia | Gdzie na stronie | Najlepsze proporcje |
|---|---|---|---|
| `hero.jpg` | Katedra w Zamościu | Duży łuk w pierwszym ekranie + rozmyte tło | pionowe 4:5 |
| `teatr-wielki.jpg` | Teatr Wielki – Opera Narodowa | Realizacje | pionowe 4:5 |
| `katedra-zamosc.jpg` | Katedra w Zamościu | Realizacje | pionowe 4:5 |
| `dominikanie-lublin.jpg` | Klasztor oo. Dominikanów w Lublinie | Realizacje | pionowe 4:5 |
| `cerkiew-dolhobyczow.jpg` | Cerkiew w Dołhobyczowie | Realizacje | pionowe 4:5 |
| `willa-rozana.jpg` | Willa Różana w Nałęczowie | Realizacje | pionowe 4:5 |
| `sad-lublin.jpg` | Sąd Okręgowy, Plac Czechowicza 1, Lublin | Realizacje | pionowe 4:5 |
| `kamienica-rynek4.jpg` | Kamienica Rynek 4 w Lublinie (Trybunalska) | Realizacje | pionowe 4:5 |
| `zoo-zamosc.jpg` | ZOO w Zamościu | Realizacje | pionowe 4:5 |
| `o-firmie.jpg` | Dowolne zdjęcie z realizacji (np. detal, ekipa przy pracy) | Sekcja „O firmie”, łuk | pionowe 10:13 |
| `lubren-logo.png` | Oryginalne logo (mały plik 310×68 px, skrzydło gryfa ucięte u góry) | Nieużywane – zostawione jako źródło | – |
| `lubren-logo.svg` | Logo odtworzone wektorowo na podstawie oryginału (ostre w każdym rozmiarze) | Nagłówek i stopka; gryf także jako ikonka karty | – |
| `laur-2015.jpg` | Laur Konserwatorski 2015 | Nagrody i wyróżnienia | pionowe |
| `laur-2013.jpg` | Laur Konserwatorski 2013 | Nagrody i wyróżnienia | pionowe |
| `wyroznienie.jpg` | Wyróżnienie „DOM 2011” o Kryształową Cegłę | Nagrody i wyróżnienia | pionowe |

Na telefonie zdjęcia realizacji są poziome (4:3), na komputerze pionowe (4:5). Ważny element
(np. wieża, fasada) najlepiej, żeby był mniej więcej na środku zdjęcia.

## Na później (wersja docelowa)
- Zdjęcia w formacie WebP w dwóch rozmiarach (800 i 1600 px) dla szybszego ładowania.
- Logo w oryginalnym pliku wektorowym (SVG, PDF, AI lub EPS) od firmy – wtedy podmienimy odtworzoną wersję na oryginał.
