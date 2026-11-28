# Casos de prueba

| Campo | Valor |
|-------|-------|
| Basado en | `docs/qa-analysis.md`, `docs/requirements/user-stories.md` |
| Versión | 1.0 — Login La Ganguita RD |
| Fecha | 2026-11-24 |
| Ambiente | `BASE_URL=https://gangitard.com` (credenciales en `.env`) |

## Convención de IDs

`TC-LOGIN-###` — trazado a `ESC-LOGIN-###`, `US-LOGIN-*` y `AC-*`.

## Resumen de automatización

| Prioridad | Total casos | Auto | Manual / condicional |
|-----------|-------------|------|----------------------|
| P0 | 12 | 10 | 2 (credenciales positivas) |
| P1 | 4 | 2 | 2 |
| P2 | 4 | 2 | 2 |

**Localizadores recomendados (Playwright):** `getByRole('textbox', { name: 'Correo electrónico' })`, `getByRole('textbox', { name: 'Contraseña' })`, `getByRole('button', { name: 'Iniciar sesión' })`, `getByRole('link', { name: 'Entra aquí' })`, `getByRole('link', { name: 'Regístrate' })`, `getByRole('link', { name: 'Saltar al contenido' })`.

---

## TC-LOGIN-001 — Login participante exitoso

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-001 |
| Requisito | US-LOGIN-001 / AC-US-LOGIN-001-1, 001-2 |
| Prioridad | Alta (P0) |
| Automatizable | Sí* |
| Tipo | Positivo |

\*Requiere `GANGITA_USER_EMAIL` y `GANGITA_USER_PASSWORD` en `.env`.

**Precondiciones:** Cuenta participante activa; variables de entorno configuradas.

**Datos de prueba:** Correo y contraseña válidos desde `.env`.

**Pasos:**

1. Navegar a `/login`.
2. Completar **Correo electrónico** y **Contraseña**.
3. Pulsar **Iniciar sesión**.

**Resultado esperado:**

- La URL ya no es `/login` (o muestra área autenticada acordada con negocio).
- No aparece mensaje de error en el formulario de login.
- Título de página distinto de «Iniciar sesión · La Ganguita RD» (ajustar assertion cuando negocio confirme destino).

**Notas:** Si solo hay producción, ejecutar solo con permiso explícito.

---

## TC-LOGIN-002 — Contraseña incorrecta (participante)

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-004 |
| Requisito | US-LOGIN-002 / AC-US-LOGIN-002-1 |
| Prioridad | Alta (P0) |
| Automatizable | Sí |
| Tipo | Negativo |

**Precondiciones:** En `/login`.

**Datos:** Correo con formato válido (p. ej. cuenta conocida o `qa-invalid@test.local`); contraseña `WrongPass123!`.

**Pasos:**

1. Completar correo y contraseña incorrecta.
2. Pulsar **Iniciar sesión**.
3. Esperar respuesta (sin `waitForTimeout` fijo; usar `expect` sobre mensaje o URL).

**Resultado esperado:**

- Permanece en `/login` (o no hay redirección autenticada).
- Mensaje de error visible (texto: capturar en primera ejecución y fijar en spec).

**Notas:** Documentar texto real en `docs/execution-results.md`.

---

## TC-LOGIN-003 — Credenciales de cuenta inexistente

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-005 |
| Requisito | AC-US-LOGIN-002-2 |
| Prioridad | Alta (P0) |
| Automatizable | Sí |
| Tipo | Negativo |

**Datos:** `nonexistent-{timestamp}@example.com` + contraseña cualquiera válida en longitud.

**Pasos:** Igual que TC-LOGIN-002.

**Resultado esperado:** Sin acceso autenticado; mensaje de error coherente con política de seguridad (no revelar si el correo existe, si aplica).

---

## TC-LOGIN-004 — Campos obligatorios vacíos

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-007, 008 |
| Requisito | US-LOGIN-003 / AC-003-1, 003-3 |
| Prioridad | Alta (P0) |
| Automatizable | Sí |
| Tipo | Negativo |

| Subcaso | Acción | Esperado |
|---------|--------|----------|
| A | Correo vacío, contraseña cualquiera, enviar | No login; validación required/mensaje |
| B | Correo válido, contraseña vacía, enviar | No login; validación required/mensaje |
| C | Ambos vacíos, enviar | No login |

**Pasos:** Para cada subcaso, pulsar **Iniciar sesión** y verificar que `page` URL sigue en login y hay indicación de campo requerido (HTML5 o UI).

---

## TC-LOGIN-005 — Formato de correo inválido

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-009 |
| Requisito | AC-US-LOGIN-003-2 |
| Prioridad | Alta (P0) |
| Automatizable | Sí |
| Tipo | Límite |

**Datos:** `correo-sin-arroba`, contraseña `Test1234!`.

**Resultado esperado:** No autentica; validación de formato (cliente y/o servidor).

---

## TC-LOGIN-006 — Navegación al panel operativo

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-010 |
| Requisito | US-LOGIN-004 / AC-004-1, 004-2 |
| Prioridad | Alta (P0) |
| Automatizable | Sí |
| Tipo | Positivo |

**Pasos:**

1. Abrir `/login`.
2. Clic en enlace **Entra aquí** (texto asociado a admin/validador/vendedor).

**Resultado esperado:**

- URL `/admin/login`.
- Título «Ingreso · Panel».
- Texto visible: «Ingreso al panel operativo. Cada acción queda auditada.»

---

## TC-LOGIN-007 — Login staff exitoso

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-011 |
| Requisito | AC-US-LOGIN-004-3 |
| Prioridad | Alta (P0) |
| Automatizable | Sí* |
| Tipo | Positivo |

\*`GANGITA_ADMIN_EMAIL`, `GANGITA_ADMIN_PASSWORD` en `.env`.

**Pasos:** En `/admin/login`, completar credenciales staff y **Iniciar sesión**.

**Resultado esperado:** Salida de pantalla de login del panel; URL/assertion de panel a confirmar con negocio.

---

## TC-LOGIN-008 — Login staff credenciales inválidas

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-012 |
| Requisito | AC-US-LOGIN-004-4 |
| Prioridad | Alta (P0) |
| Automatizable | Sí |
| Tipo | Negativo |

**Datos:** Correo formato válido + contraseña incorrecta en `/admin/login`.

**Resultado esperado:** Permanece en login de panel; mensaje de error visible.

---

## TC-LOGIN-009 — Participante en portal admin (límite)

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-013 |
| Requisito | Notas US-LOGIN-004 |
| Prioridad | Media (P1) |
| Automatizable | Sí* |
| Tipo | Límite |

**Precondiciones:** Credenciales **participante** en `.env`.

**Pasos:** Intentar login en `/admin/login` con credenciales de participante.

**Resultado esperado (asumido):** Acceso denegado; no ingresa al panel operativo.

**Notas:** Confirmar regla con negocio antes de marcar como fallo definitivo.

---

## TC-LOGIN-010 — Enlace Regístrate

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-014 |
| Requisito | AC-US-LOGIN-005-1 |
| Prioridad | Media (P1) |
| Automatizable | Sí |
| Tipo | Positivo |

**Pasos:** En `/login`, clic **Regístrate**.

**Resultado esperado:** URL `/registro`, título «Crear cuenta · La Ganguita RD», encabezado «Crea tu cuenta».

---

## TC-LOGIN-011 — Enlace soporte

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-015 |
| Requisito | AC-US-LOGIN-005-2 |
| Prioridad | Media (P1) |
| Automatizable | Parcial |
| Tipo | Positivo |

**Pasos:** Clic **¿No puedes entrar? Escríbenos**.

**Resultado esperado:** Navegación o nueva pestaña al canal acordado (WhatsApp, etc.) — documentar `href` en primera ejecución.

**Notas:** Puede requerir assert sobre `href` o `popup` en Playwright.

---

## TC-LOGIN-012 — Saltar al contenido

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-016 |
| Requisito | AC-US-LOGIN-005-3 |
| Prioridad | Baja (P2) |
| Automatizable | Sí |
| Tipo | Positivo |

**Pasos:** En `/login`, activar **Saltar al contenido** (teclado o clic).

**Resultado esperado:** Foco en contenido principal (p. ej. encabezado «Bienvenido de vuelta» o main).

---

## TC-LOGIN-013 — Elementos de marca en login

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-017 |
| Requisito | AC-US-LOGIN-006-1 |
| Prioridad | Baja (P2) |
| Automatizable | Sí |
| Tipo | Positivo |

**Resultado esperado:** `title` contiene «La Ganguita RD»; texto «Tu suerte empieza con un número.» visible.

---

## TC-LOGIN-014 — Enlace al inicio

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-018 |
| Requisito | AC-US-LOGIN-006-2 |
| Prioridad | Baja (P2) |
| Automatizable | Sí |
| Tipo | Positivo |

**Pasos:** Clic en logo/enlace inicio en cabecera de `/login`.

**Resultado esperado:** Navegación a `/` (o URL raíz del sitio).

---

## TC-LOGIN-015 — Persistencia de sesión (smoke)

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-003 |
| Requisito | AC-US-LOGIN-001-3 |
| Prioridad | Media (P1) |
| Automatizable | Sí* |
| Tipo | Positivo |

**Precondiciones:** Sesión iniciada (post TC-LOGIN-001).

**Pasos:** Navegar a `/` o `/rifas` (ruta pública con sesión).

**Resultado esperado:** Usuario sigue autenticado (indicador UI a definir: menú usuario, etc.).

---

## TC-LOGIN-016 — Estado de campos tras error

| Atributo | Valor |
|----------|-------|
| Escenario | ESC-LOGIN-006 |
| Requisito | AC-US-LOGIN-002-3 |
| Prioridad | Baja (P2) |
| Automatizable | Sí |
| Tipo | Límite |

**Pasos:** Tras TC-LOGIN-002, inspeccionar valores en correo y contraseña.

**Resultado esperado:** Documentar comportamiento real (correo conservado; contraseña vacía o enmascarada).

---

## Orden sugerido de implementación (Automation Agent)

1. TC-LOGIN-004, 005, 006, 008, 010, 013, 014  
2. TC-LOGIN-002, 003, 016 (fijar texto de error)  
3. TC-LOGIN-001, 007, 009, 015 (con `.env`)  
4. TC-LOGIN-011, 012 (manual o semi-auto)

---

## Aprobación

Tras revisión humana, marcar etapa 3 en `docs/qa-pipeline.md` y ejecutar **`/qa-automation`**.