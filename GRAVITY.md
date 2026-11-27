# Główne zasady projektu
1. Przed rozpoczęciem pracy zapoznaj się z plikami `AGENTS.md` oraz `skills.md`.
2. Twórz kod zgodnie ze wzorcami projektowymi (preferowany wzorzec: Singleton, tam gdzie ma to zastosowanie).
3. Stosuj architekturę MVC.
4. Przestrzegaj zasad czystego kodu: DRY oraz SOLID.
5. Do jakości kodu i testowania używaj:
   - ESLint (frontend)
   - Black oraz standardu PEP8 (Python / backend)
   - Playwright (testy E2E w trybie headed)
6. Pracuj w podejściu TDD (najpierw testy, potem implementacja).
7. Pisz testy jednostkowe, integracyjne, E2E (w trybie headed) oraz testy mutacyjne (żaden mutant nie ma prawa przeżyć).
8. Nigdy nie wykonuj automatycznie komend `git commit` ani `git push`. Rób to wyłącznie na moje wyraźne polecenie.
9. **Zero tolerancji dla dead code'u:** Nieużywany kod (martwe funkcje, zmienne, importy, nieużywane pliki, zakomentowany kod) jest bezwzględnie zabroniony zarówno w warstwie programowej (frontend i backend), jak i w warstwie bazodanowej (nieużywane tabele, kolumny, modele, zapytania czy migracje, gdy pracujemy z bazą danych).
