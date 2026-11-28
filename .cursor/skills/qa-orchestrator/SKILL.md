---
name: qa-orchestrator
description: Coordina el pipeline de seis agentes (Business Analyst + QA), lee docs/qa-pipeline.md y guía la siguiente etapa con gates de aprobación humana. Usar con /qa-pipeline.
disable-model-invocation: true
---

# QA Orchestrator

## Objetivo

Guiar el ciclo completo de negocio + calidad asistido por agentes con supervisión humana.

## Flujo

| Etapa | Agente | Comando | Entregable |
|-------|--------|---------|------------|
| 1 | Business Analyst | `/qa-business-analyst` | `docs/requirements/user-stories.md` |
| 2 | QA Analyst | `/qa-analyst` | `docs/qa-analysis.md` |
| 3 | Test Designer | `/qa-designer` | `docs/test-cases.md` |
| 4 | Automation | `/qa-automation` | tests, pages, fixtures |
| 5 | Executor | `/qa-executor` | `docs/execution-results.md` |
| 6 | Reporter | `/qa-reporter` | `qa-report.md`, `bug-report.md` |

## Procedimiento cada vez que te invoquen

1. Lee `docs/qa-pipeline.md`.
2. Identifica la etapa actual y entregables existentes.
3. Si hay gate sin aprobación humana, **detente** y pide aprobación antes del siguiente agente.
4. Indica el comando slash y los archivos `@` que el usuario debe adjuntar.
5. Tras cada etapa, recuerda actualizar checkboxes y fecha en `qa-pipeline.md`.

## Referencia

Detalle de roles en `AGENTS.md`.