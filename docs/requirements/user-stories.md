# Historias de usuario y criterios de aceptación

| Campo | Valor |
|-------|-------|
| Producto | La Ganguita RD (Gangita RD) |
| Versión / iteración | Login — iteración 1 |
| Fecha | 2026-11-24 |
| Autor (agente/humano) | Business Analyst Agent (Cursor) / aprobado para análisis QA (2026-11-24) |
| Fuentes | https://gangitard.com/, https://gangitard.com/login, https://gangitard.com/admin/login (exploración UI, nov 2026) |

## Alcance de esta iteración

- Inicio de sesión de **participante** (`/login`).
- Inicio de sesión **operativo** admin / validador / vendedor (`/admin/login` vía enlace “Entra aquí”).
- Navegación auxiliar desde la pantalla de login (registro, soporte, accesibilidad).
- **Fuera de alcance:** registro completo, recuperación automática de contraseña, compra de rifas, panel interno post-login (solo se menciona redirección esperada como pregunta abierta).

## Supuestos y preguntas abiertas

| # | Supuesto / pregunta | Estado |
|---|---------------------|--------|
| 1 | Tras login exitoso de participante, la URL destino y menú autenticado deben confirmarse con negocio (¿inicio, “mis tickets”, otro?). | Pendiente |
| 2 | Texto exacto del mensaje ante credenciales incorrectas o correo no registrado (y si se unifica el mensaje por seguridad). | Pendiente |
| 3 | El enlace “Entra aquí” para staff apunta a `/admin/login` (verificado en exploración; confirmar en producción). | Pendiente |
| 4 | Destino del enlace “¿No puedes entrar? Escríbenos” (WhatsApp, formulario, mailto). | Pendiente |
| 5 | ¿Existen límites de intentos, captcha o bloqueo temporal? No visible en UI actual. | Pendiente |
| 6 | Cuentas de prueba autorizadas para QA en ambiente de pruebas (no usar producción sin permiso). | Pendiente |

---

## US-LOGIN-001 — Acceder como participante con credenciales válidas

**Historia de usuario**

> Como **participante registrado**, quiero **iniciar sesión con mi correo y contraseña**, para **seguir participando en las rifas de La Ganguita RD**.

| Atributo | Valor |
|----------|-------|
| Prioridad | Must |
| Valor de negocio | Habilita compras y seguimiento como usuario recurrente |
| Dependencias | Cuenta creada previamente (registro) |

### Criterios de aceptación

| ID | Criterio (verificable) |
|----|-------------------------|
| AC-US-LOGIN-001-1 | **Dado** que estoy en `https://gangitard.com/login` **Cuando** ingreso un correo electrónico válido registrado y la contraseña correcta **Entonces** al pulsar **Iniciar sesión** abandono la pantalla de login y accedo al área autenticada de participante (URL y contenido definidos por negocio; ver pregunta abierta #1). |
| AC-US-LOGIN-001-2 | **Dado** credenciales válidas **Cuando** inicio sesión **Entonces** no se muestran mensajes de error en el formulario de login. |
| AC-US-LOGIN-001-3 | **Dado** una sesión iniciada **Cuando** navego por el sitio **Entonces** el estado de sesión se mantiene hasta cerrar sesión o expirar (comportamiento de expiración: confirmar con negocio). |

### Notas

- Campos observados: **Correo electrónico** (placeholder `tucorreo@email.com`), **Contraseña**, botón **Iniciar sesión**.
- Título de página: «Iniciar sesión · La Ganguita RD»; encabezado «Bienvenido de vuelta».

---

## US-LOGIN-002 — Rechazar acceso con credenciales inválidas

**Historia de usuario**

> Como **participante**, quiero **recibir retroalimentación clara si mis datos son incorrectos**, para **corregir el error o solicitar ayuda sin confusión**.

| Atributo | Valor |
|----------|-------|
| Prioridad | Must |
| Valor de negocio | Reduce abandono y contactos de soporte mal dirigidos |
| Dependencias | US-LOGIN-001 |

### Criterios de aceptación

| ID | Criterio (verificable) |
|----|-------------------------|
| AC-US-LOGIN-002-1 | **Dado** que estoy en `/login` **Cuando** ingreso correo con formato válido y contraseña incorrecta **Entonces** permanezco en login **y** se muestra un mensaje de error visible al usuario (texto exacto: validar con negocio / QA). |
| AC-US-LOGIN-002-2 | **Dado** que estoy en `/login` **Cuando** ingreso credenciales de una cuenta inexistente (según reglas del backend) **Entonces** el sistema responde sin permitir acceso autenticado **y** el mensaje no revela información sensible indebida (p. ej. confirmar solo correo sin contraseña si así lo define seguridad). |
| AC-US-LOGIN-002-3 | **Dado** un intento fallido **Cuando** el error se muestra **Entonces** los campos correo y contraseña conservan o limpian valores según política acordada (definir: ¿se borra solo contraseña?). |

### Notas

- Exploración con credenciales de prueba no autorizadas no expuso mensaje en árbol de accesibilidad; **el QA Analyst** debe fijar el texto observado en ejecución controlada.

---

## US-LOGIN-003 — Validar formulario y campos obligatorios

**Historia de usuario**

> Como **visitante**, quiero **que el formulario me indique datos incompletos o inválidos**, para **enviar solo información correcta**.

| Atributo | Valor |
|----------|-------|
| Prioridad | Must |
| Valor de negocio | Menos errores de servidor y mejor experiencia |
| Dependencias | — |

### Criterios de aceptación

| ID | Criterio (verificable) |
|----|-------------------------|
| AC-US-LOGIN-003-1 | **Dado** campos marcados como obligatorios (correo, contraseña) **Cuando** dejo uno vacío e intento **Iniciar sesión** **Entonces** el envío no completa un login exitoso **y** el usuario recibe indicación de campo requerido (nativo HTML5 y/o mensaje en UI). |
| AC-US-LOGIN-003-2 | **Dado** el campo correo **Cuando** ingreso un valor sin formato de correo electrónico **Entonces** el sistema no autentica **y** se informa que el correo no es válido (validar comportamiento exacto en exploración: formato inválido sin `@`). |
| AC-US-LOGIN-003-3 | **Dado** el campo contraseña **Cuando** está vacío **Entonces** no se procesa login exitoso. |

### Notas

- Ambos inputs aparecen como `required` en la interfaz explorada.

---

## US-LOGIN-004 — Ingresar al panel operativo (admin, validador, vendedor)

**Historia de usuario**

> Como **usuario operativo** (admin, validador o vendedor), quiero **acceder al panel de ingreso dedicado**, para **realizar tareas auditadas del negocio**.

| Atributo | Valor |
|----------|-------|
| Prioridad | Must |
| Valor de negocio | Separación entre participantes y operaciones internas |
| Dependencias | Cuenta operativa provisionada |

### Criterios de aceptación

| ID | Criterio (verificable) |
|----|-------------------------|
| AC-US-LOGIN-004-1 | **Dado** que estoy en `/login` **Cuando** sigo el enlace «¿Eres admin, validador o vendedor? Entra aquí» **Entonces** llego a la pantalla de ingreso al panel (`/admin/login`, título «Ingreso · Panel»). |
| AC-US-LOGIN-004-2 | **Dado** que estoy en `/admin/login` **Cuando** veo la pantalla **Entonces** se muestra el texto «Ingreso al panel operativo. Cada acción queda auditada.» |
| AC-US-LOGIN-004-3 | **Dado** credenciales operativas válidas **Cuando** completo correo, contraseña y **Iniciar sesión** **Entonces** accedo al panel operativo (ruta post-login a confirmar con negocio). |
| AC-US-LOGIN-004-4 | **Dado** credenciales operativas inválidas **Cuando** intento ingresar **Entonces** no accedo al panel **y** se muestra error apropiado. |

### Notas

- No usar credenciales de participante en `/admin/login` ni viceversa (regla de negocio a confirmar).

---

## US-LOGIN-005 — Navegar a registro y soporte desde login

**Historia de usuario**

> Como **visitante sin cuenta o con problemas de acceso**, quiero **enlaces claros para registrarme o pedir ayuda**, para **resolver mi situación sin abandonar el sitio**.

| Atributo | Valor |
|----------|-------|
| Prioridad | Should |
| Valor de negocio | Conversión (registro) y contención de soporte |
| Dependencias | — |

### Criterios de aceptación

| ID | Criterio (verificable) |
|----|-------------------------|
| AC-US-LOGIN-005-1 | **Dado** `/login` **Cuando** selecciono **Regístrate** **Entonces** navego al flujo de registro del sitio (URL destino a documentar en exploración). |
| AC-US-LOGIN-005-2 | **Dado** `/login` **Cuando** selecciono **¿No puedes entrar? Escríbenos** **Entonces** se abre el canal de contacto configurado (destino: pregunta abierta #4). |
| AC-US-LOGIN-005-3 | **Dado** la página de login **Cuando** uso el enlace **Saltar al contenido** **Entonces** el foco salta al contenido principal (accesibilidad). |

### Notas

- Mensaje promocional visible: «Inicia sesión para seguir participando».

---

## US-LOGIN-006 — Reconocer la marca y contexto en la pantalla de login

**Historia de usuario**

> Como **usuario**, quiero **identificar que estoy en La Ganguita RD**, para **confiar en que es el sitio oficial**.

| Atributo | Valor |
|----------|-------|
| Prioridad | Could |
| Valor de negocio | Confianza y marca |
| Dependencias | — |

### Criterios de aceptación

| ID | Criterio (verificable) |
|----|-------------------------|
| AC-US-LOGIN-006-1 | **Dado** `/login` **Cuando** cargo la página **Entonces** el título del documento incluye «La Ganguita RD» **y** se muestran textos de marca acordes al sitio (p. ej. «Tu suerte empieza con un número.»). |
| AC-US-LOGIN-006-2 | **Dado** `/login` **Cuando** observo la cabecera **Entonces** existe enlace al inicio del sitio (`/`). |

### Notas

- Cambio de tema claro/oscuro existe en otras páginas del sitio; **no** se observó control de tema en snapshot de `/login` — incluir en iteración futura si aplica.

---

## Resumen de priorización

| Prioridad | Historias |
|-----------|-----------|
| Must | US-LOGIN-001, 002, 003, 004 |
| Should | US-LOGIN-005 |
| Could | US-LOGIN-006 |

---

## Siguiente paso (gate humano)

1. Revisa y corrige supuestos / preguntas abiertas con el product owner.
2. Marca **etapa 1 — Business Analyst** como aprobada en `docs/qa-pipeline.md`.
3. Ejecuta **`/qa-analyst`** con este documento para escenarios de prueba y análisis de riesgos.