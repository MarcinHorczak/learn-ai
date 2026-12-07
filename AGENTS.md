# Dodawanie lekcji

1. Utwórz plik `lessons/NNNN-nazwa.html` z kolejnym numerem i podepnij `../assets/lesson.css`.
2. Dopisz pozycję `<li><a href="lessons/NNNN-nazwa.html">Tytuł lekcji</a></li>` do listy „Lekcje” w głównym `index.html`. Użyj tytułu z nagłówka lekcji i zachowaj kolejność numerów.
3. Na końcu nowej lekcji dodaj nawigację z odnośnikami „Spis lekcji” (`../`) i „Poprzednia lekcja”, jeśli istnieje. W poprzedniej lekcji dodaj „Następna lekcja” z `rel="next"`. Dla odnośnika wstecz użyj `rel="prev"`.
4. Sprawdź odnośniki do lekcji, arkusza stylów i materiałów pod ścieżką `/learn-ai/`. Wewnętrzne adresy zapisuj jako ścieżki względne, bez początkowego ukośnika. Workflow GitHub Actions publikuje główny katalog repozytorium.

5. Do ćwiczenia dołącz fikcyjne dane wejściowe lub fragmenty kodu potrzebne do wykonania zadania. Pokaż je w lekcji, a wieloplikowe przykłady umieść także w `examples/`. Pod odpowiedzią pokaż, jak sprawdzić wynik na tych danych.
6. Orientacyjnie planuj 20–25 minut na lekcję. Jeśli temat na to pozwala, dodaj drugi wariant ćwiczenia z przykładowym rozwiązaniem.
7. Każda lekcja rozwija jedną decyzję projektową dotyczącą funkcji AI. Wyjaśnij mechanizm prostym językiem, dołącz dane wejściowe i pokaż, jak sprawdzić wynik.
8. Używaj przykładów z aplikacji webowych. Rozwijaj prototyp stopniowo, zaczynając od podziału odpowiedzialności, a później dodając ocenę jakości i zachowanie przy awarii.
9. Na początku lekcji nazwij konkretny rezultat. Przeprowadź jeden pełny przykład przed samodzielnym ćwiczeniem i dodaj wzór wyniku oraz kryteria jego sprawdzenia.
