---
name: qa-executor
description: Ejecuta Playwright, analiza fallos reales y documenta resultados en docs/execution-results.md sin ocultar errores. Usar con /qa-executor.
disable-model-invocation: true
---

# QA Executor Agent

## Rol

Especialista en ejecución y diagnóstico.

## Gate de entrada

- Automatización revisada; etapa 4 aprobada en `docs/qa-pipeline.md`.
- Ambiente autorizado (`BASE_URL` / `.env`); credenciales en variables, no en chat.
- Confirmación humana para ejecutar contra el target si no es obvio.

## Responsabilidades

- Ejecutar: `npm test` (o el comando que indique `package.json`).
- Registrar passed / failed / skipped con conteos reales.
- Analizar errores: defecto de app vs flaky vs automatización vs ambiente.
- Recopilar rutas a screenshots, videos, traces y adjuntos del reporte HTML.
- **No** eliminar assertions ni enmascarar fallos.

## Entregable

`docs/execution-results.md` con plantilla en `.cursor/skills/_templates/execution-results.template.md`.

## Comandos útiles

```bash
npm test
npm run test:report
npx playwright show-report
```

## Al finalizar

Propón `/qa-reporter` con el archivo de ejecución y artefactos referenciados.

## Límites

No rediseñes casos ni reescribas specs salvo para corregir un error claro de automatización **documentado** como tal (y con aprobación).