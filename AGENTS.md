# Equipo QA — agentes de Cursor

Seis roles de negocio/QA + orquestador, con **supervisión humana**.

## Mapa de agentes

| # | Rol | Skill | Comando | Entregable principal |
|---|-----|-------|---------|----------------------|
| 1 | Business Analyst | `business-analyst` | `/qa-business-analyst` | `docs/requirements/user-stories.md` |
| 2 | QA Analyst | `qa-analyst` | `/qa-analyst` | `docs/qa-analysis.md` |
| 3 | Test Designer | `qa-test-designer` | `/qa-designer` | `docs/test-cases.md` |
| 4 | Automation | `qa-automation` | `/qa-automation` | `tests/`, `pages/`, `fixtures/` |
| 5 | Executor | `qa-executor` | `/qa-executor` | `docs/execution-results.md` |
| 6 | Reporter | `qa-reporter` | `/qa-reporter` | `docs/qa-report.md`, `docs/bug-report.md` |
| — | Coordinador | `qa-orchestrator` | `/qa-pipeline` | Guía + `docs/qa-pipeline.md` |

## Ubicación en el repo

- Skills: `.cursor/skills/<nombre>/SKILL.md`
- Comandos: `.cursor/commands/qa-*.md`
- Reglas: `.cursor/rules/*.mdc`
- Plantillas: `.cursor/skills/_templates/`

## Gates humanos

Marca la aprobación en `docs/qa-pipeline.md`:

1. Historias y CA aprobadas → QA Analyst  
2. Análisis aprobado → Designer  
3. Casos aprobados → Automation  
4. Código de pruebas revisado → Executor  
5. Ejecución documentada → Reporter  
6. Sign-off de liberación  

## Reglas transversales

Ver `.cursor/rules/qa-global.mdc`: trazabilidad `US` / `AC` → análisis → caso → spec, no inventar evidencias, credenciales en `.env`.

## Trazabilidad

`docs/traceability-matrix.md`: historia (`US-*`) / criterio (`AC-*`) → caso (`TC-*`) → spec.