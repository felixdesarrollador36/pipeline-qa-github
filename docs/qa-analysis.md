# Análisis QA

| Campo | Valor |
|-------|-------|
| Proyecto | La Ganguita RD — módulo Login |
| Versión / alcance | Iteración 1 (participante + panel operativo + navegación auxiliar) |
| Fecha | 2026-11-24 |
| Analista (agente/humano) | QA Analyst Agent (Cursor) |
| Ambiente autorizado | `https://gangitard.com` (producción pública — **usar solo lectura/navegación** hasta contar con cuentas de prueba acordadas) |
| Entrada | `docs/requirements/user-stories.md` |

## 1. Alcance y módulos

| Módulo | Descripción | Fuente (doc) |
|--------|-------------|--------------|
| Login participante | Formulario correo/contraseña en `/login` | US-LOGIN-001 a 003, 005, 006 |
| Login operativo | `/admin/login` (staff: admin, validador, vendedor) | US-LOGIN-004 |
| Navegación desde login | Registro (`/registro`), soporte, skip link, enlace staff | US-LOGIN-005 |
| Post-login | Redirección y sesión | US-LOGIN-001 (AC-3), preguntas abiertas BA |
| **Excluido** | Registro completo, recuperación de clave, compra de rifas, panel interno | user-stories.md § Alcance |

## 2. Requisitos y criterios de aceptación (trazados)

| ID US / AC | Descripción | Criterios de aceptación (resumen) | Prioridad |
|------------|-------------|-----------------------------------|-----------|
| US-LOGIN-001 | Login participante exitoso | AC-001-1 … 001-3 | Must |
| US-LOGIN-002 | Credenciales inválidas | AC-002-1 … 002-3 | Must |
| US-LOGIN-003 | Validación de formulario | AC-003-1 … 003-3 | Must |
| US-LOGIN-004 | Panel operativo | AC-004-1 … 004-4 | Must |
| US-LOGIN-005 | Registro y soporte | AC-005-1 … 005-3 | Should |
| US-LOGIN-006 | Marca y confianza | AC-006-1 … 006-2 | Could |

## 3. Escenarios (resumen)

| ID | Tipo | Descripción | AC / US | Impacto negocio | Prioridad |
|----|------|-------------|---------|-----------------|-----------|
| ESC-LOGIN-001 | + | Participante autentica con correo y contraseña válidos y sale de `/login` | AC-001-1 | Bloquea participación recurrente | P0 |
| ESC-LOGIN-002 | + | Tras login, no hay mensaje de error visible en el formulario | AC-001-2 | UX / confianza | P0 |
| ESC-LOGIN-003 | + | Sesión persiste al navegar (smoke; detalle de expiración manual) | AC-001-3 | Retención | P1 |
| ESC-LOGIN-004 | − | Contraseña incorrecta con correo con formato válido | AC-002-1 | Seguridad / soporte | P0 |
| ESC-LOGIN-005 | − | Cuenta inexistente o combo inválido (mensaje unificado) | AC-002-2 | Seguridad | P0 |
| ESC-LOGIN-006 | − | Comportamiento de campos tras error (conservar correo, política contraseña) | AC-002-3 | UX | P2 |
| ESC-LOGIN-007 | − | Enviar con correo vacío | AC-003-1, 003-3 | Calidad de datos | P0 |
| ESC-LOGIN-008 | − | Enviar con contraseña vacía | AC-003-1, 003-3 | Calidad de datos | P0 |
| ESC-LOGIN-009 | límite | Correo sin formato válido (sin `@`) | AC-003-2 | Validación cliente/servidor | P0 |
| ESC-LOGIN-010 | + | Desde `/login`, enlace staff lleva a `/admin/login` con copy de auditoría | AC-004-1, 004-2 | Separación operativa | P0 |
| ESC-LOGIN-011 | + | Staff con credenciales válidas ingresa al panel | AC-004-3 | Operaciones | P0* |
| ESC-LOGIN-012 | − | Staff con credenciales inválidas | AC-004-4 | Seguridad | P0 |
| ESC-LOGIN-013 | límite | Credencial de participante en `/admin/login` (rechazo esperado) | Notas US-004 | Seguridad | P1* |
| ESC-LOGIN-014 | + | **Regístrate** → `/registro` («Crear cuenta · La Ganguita RD») | AC-005-1 | Conversión | P1 |
| ESC-LOGIN-015 | + | Enlace soporte «¿No puedes entrar? Escríbenos» abre canal esperado | AC-005-2 | Soporte | P1 |
| ESC-LOGIN-016 | + | **Saltar al contenido** mueve foco al contenido principal | AC-005-3 | Accesibilidad | P2 |
| ESC-LOGIN-017 | + | Título y textos de marca en `/login` | AC-006-1 | Confianza | P2 |
| ESC-LOGIN-018 | + | Logo/enlace al inicio `/` desde login | AC-006-2 | Navegación | P2 |

\*P0 condicionado a **cuentas de prueba** provisionadas (ver riesgos).

## 4. Riesgos y dependencias

| Riesgo / dependencia | Probabilidad | Impacto | Mitigación |
|---------------------|--------------|---------|------------|
| Sin cuentas QA para participante y staff | Alta | Bloquea ESC-001, 011, 013 | Solicitar credenciales en `.env`; no hardcodear; ambient de staging si existe |
| Pruebas destructivas en producción | Media | Legal / reputación | Solo escenarios de lectura y login acordados; rate limiting desconocido |
| URL post-login no definida | Alta | Assertions frágiles | Usar `not.toHaveURL(/\/login/)` + elemento autenticado acordado con negocio |
| Mensaje de error no capturado en exploración inicial | Media | Falsos negativos en auto | Exploración manual + localizador por rol/texto en ejecución controlada |
| Dos superficies de auth (`/login` vs `/admin/login`) | Media | Confusión de POM | Page objects separados o parámetro `basePath` |
| Dependencia de red / CDN externo | Baja | Flaky | `baseURL` en config; retries solo en CI con criterio |
| Registro en `/registro` requerido para datos positivos | Media | Datos sensibles | Crear usuario en ambiente de prueba, no datos reales de cédula |

## 5. Ambigüedades (requieren decisión humana)

| # | Pregunta | Decisión pendiente |
|---|----------|-------------------|
| 1 | ¿Cuál es la URL y señal UI tras login participante exitoso? | Product owner |
| 2 | ¿Texto exacto del error (contraseña vs cuenta inexistente)? | Negocio + captura en Executor |
| 3 | ¿Destino de «Escríbenos» (WhatsApp / mailto / otra)? | Negocio |
| 4 | ¿Captcha o bloqueo por intentos? | Seguridad |
| 5 | ¿Credenciales de prueba para participante y admin en este repo? | Humano (`.env`) |
| 6 | ¿Participante puede autenticarse en `/admin/login`? | Negocio (asumir **no**) |

_Heredadas de `user-stories.md`; no se resuelven inventando comportamiento._

## 6. Recomendación para diseño de pruebas

**Enfoque:** cubrir primero **P0** con automatización E2E en Playwright (`BASE_URL=https://gangitard.com`): validaciones de formulario (007–009), negativos de login (004–005) una vez documentado el mensaje, navegación staff (010) y registro (014). Los **positivos de autenticación** (001, 011) quedan en sprint 1 solo si el humano aprueba cuentas en `.env` (`GANGITA_USER_*`, `GANGITA_ADMIN_*`).

**Partición / límites:** correo válido vs inválido vs vacío; contraseña vacía vs incorrecta; rutas `/login` vs `/admin/login`.

**Manual / exploratorio:** sesión y expiración (003), soporte (015), accesibilidad foco (016), política de mensajes de seguridad (002-2).

**Candidatos a automatización (etapa Designer):** ESC-007 a 010, 012, 014, 017–018; condicional 001, 004–005, 011 tras datos de prueba.

**Siguiente paso:** marcar etapa 2 aprobada en `docs/qa-pipeline.md` y ejecutar **`/qa-designer`** para `docs/test-cases.md`.