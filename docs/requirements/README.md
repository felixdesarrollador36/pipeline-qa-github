# Requisitos de entrada

| Archivo | Origen | Uso |
|---------|--------|-----|
| `user-stories.md` | **Business Analyst** (`/qa-business-analyst`) | Historias de usuario y criterios de aceptación |
| Otros archivos | Humano (brief, PDF, notas) | Contexto para el Business Analyst |

El **QA Analyst** consume `user-stories.md` **después** de la aprobación humana en `docs/qa-pipeline.md` (etapa 1). Si no hay historias, ejecuta primero `/qa-business-analyst`.