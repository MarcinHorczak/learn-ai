# Dodawanie lekcji

1. Utwórz plik `lessons/NNNN-nazwa.html` z kolejnym numerem i podepnij `../assets/lesson.css`.
2. Dopisz pozycję `<li><a href="lessons/NNNN-nazwa.html">Tytuł lekcji</a></li>` do listy „Lekcje” w głównym `index.html`. Użyj tytułu z nagłówka lekcji i zachowaj kolejność numerów.
3. Na końcu nowej lekcji dodaj nawigację z odnośnikami „Spis lekcji” (`../`) i „Poprzednia lekcja”, jeśli istnieje. W poprzedniej lekcji dodaj „Następna lekcja” z `rel="next"`. Dla odnośnika wstecz użyj `rel="prev"`.
4. Sprawdź odnośniki do lekcji, arkusza stylów i materiałów pod ścieżką `/learn-ai/`. Wewnętrzne adresy zapisuj jako ścieżki względne, bez początkowego ukośnika. Workflow GitHub Actions publikuje główny katalog repozytorium.

5. Do ćwiczenia dołącz fikcyjne dane wejściowe lub fragmenty kodu potrzebne do wykonania zadania. Pokaż je w lekcji, a wieloplikowe przykłady umieść także w `examples/`. Pod odpowiedzią pokaż, jak sprawdzić wynik na tych danych.
6. Orientacyjnie planuj 10–15 minut na lekcję. Jeśli temat na to pozwala, dodaj drugi wariant ćwiczenia z przykładowym rozwiązaniem.
7. Zakładaj doświadczenie programistyczne oraz pracę z agentami i skillami. Nowy mechanizm AI wyjaśnij prostym językiem na jednym przykładzie z workflow. Gdy pasuje do tematu, dodaj krótkie przeniesienie do codzienności.
8. Osadzaj główne ćwiczenia w pracy nad aplikacją React, np. w analizie komponentu, debugowaniu stanu widoku, pracy z API lub przeglądzie testów. Wyjaśniaj mechanizm AI na tym konkretnym zadaniu.
