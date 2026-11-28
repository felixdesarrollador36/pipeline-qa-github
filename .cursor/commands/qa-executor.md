# QA Executor

Activa el skill **qa-executor** (etapa 5).

1. Verifica aprobación etapa 4 en `@docs/qa-pipeline.md` y ambiente autorizado (`.env`).
2. Ejecuta `npm test` en terminal y captura salida real.
3. Genera `@docs/execution-results.md` con evidencias en `playwright-report/`, `test-results/`, `screenshots/`.
4. Clasifica fallos: aplicación vs automatización vs ambiente.
5. No ocultes fallos. Sugiere `/qa-reporter` al terminar.