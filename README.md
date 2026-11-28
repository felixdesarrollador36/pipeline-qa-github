# PAGE OBJET MODEL — QA con agentes Cursor

Automatización con **Playwright** y flujo de **seis agentes** (+ orquestador) con aprobación humana en cada etapa.

## Instalación

```bash
npm ci
npx playwright install
cp .env.example .env
# Editar .env con credenciales y BASE_URL autorizado
```

## Estructura

| Ruta | Propósito |
|------|-----------|
| `AGENTS.md` | Mapa de roles |
| `.cursor/skills/` | Instrucciones de cada agente |
| `.cursor/commands/` | Comandos `/qa-*` |
| `docs/qa-pipeline.md` | Estado y aprobaciones |
| `docs/requirements/user-stories.md` | Historias y CA (Business Analyst) |
| `tests/` | Specs Playwright (JS/TS) |
| `pages/` | Page Object Model |
| `fixtures/` | Fixtures TypeScript |

## Ejecutar un agente (Cursor)

En el chat, escribe `/` y elige:

| Comando | Rol |
|---------|-----|
| `/qa-business-analyst` | Historias de usuario y criterios de aceptación |
| `/qa-analyst` | Análisis → `docs/qa-analysis.md` |
| `/qa-designer` | Casos → `docs/test-cases.md` |
| `/qa-automation` | Código de pruebas |
| `/qa-executor` | Ejecutar y documentar resultados |
| `/qa-reporter` | Reportes de calidad y bugs |
| `/qa-pipeline` | Orquestador del flujo completo |

Adjunta contexto con `@docs/...`.

## Flujo completo (con supervisión humana)

1. `/qa-business-analyst` → aprueba `docs/requirements/user-stories.md`.
2. `/qa-analyst` → aprueba `docs/qa-analysis.md`.
3. `/qa-designer` → aprueba `docs/test-cases.md`.
4. `/qa-automation` → revisa código en `tests/` y `pages/`.
5. `/qa-executor` → `npm test` y `docs/execution-results.md`.
6. `/qa-reporter` → `docs/qa-report.md` y `docs/bug-report.md`.

Marca cada gate en `docs/qa-pipeline.md`.

## Ejecutar pruebas (local)

```bash
npm test
npm run test:report
```

Configuración: `playwright.config.ts`.

## TypeScript

- Nuevas pruebas: `tests/*.spec.ts` con `fixtures/test-fixtures.ts`.
- `npm run typecheck` valida TS.

## CI

GitHub Actions: `.github/workflows/playwright.yml`.