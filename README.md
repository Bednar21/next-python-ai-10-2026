# Next-Python-AI Project

Nowoczesna aplikacja webowa oparta na architekturze **Next.js** (frontend) oraz **FastAPI** (planowany backend).

## Struktura projektu

```text
vs/
├── frontend/
│   └── my-app/          # Aplikacja frontendowa (Next.js, React, Tailwind CSS)
│       ├── app/         # Widoki, komponenty (View), dane (Model) i typy TypeScript
│       └── ...
├── AGENTS.md            # Zasady pracy dla agentów AI
├── GRAVITY.md           # Główne zasady architektury i jakości kodu projektu
├── SKILLS.md            # Wykorzystywane technologie i narzędzia
└── README.md            # Dokumentacja projektu
```

## Technologie

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS (lokalnie w `node_modules`)
- **Backend (planowany):** Python, FastAPI
- **Jakość kodu i testy:** ESLint, Black / PEP8, Playwright (E2E)

## Konfiguracja AI i zasady projektu

Zasady tworzenia i utrzymania kodu opisane są w plikach konfiguracyjnych w głównym katalogu:
- `AGENTS.md` — punkt wejścia i instrukcje dla agentów AI.
- `GRAVITY.md` — standardy architektoniczne i jakościowe (MVC, Singleton, DRY, SOLID, TDD, zero dead code).
- `SKILLS.md` — stack technologiczny i wymagania narzędziowe.
