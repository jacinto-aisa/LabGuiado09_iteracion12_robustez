# Iteración 12 · Checklist de robustez Playwright

Antes de aceptar un test E2E nuevo o una corrección de flakiness, revisar:

## Navegación

- La navegación no se considera terminada solo por `page.goto()`.
- Hay una señal visible posterior: `heading`, `main`, texto o componente funcional.
- Si es una SPA, se valida URL y contenido útil.

## Acciones

- Antes de hacer click se usa `Locator`, no `ElementHandle`.
- Si el botón puede estar deshabilitado, se espera `toBeEnabled()`.
- No se usa `force: true` para saltar overlays o banners.
- Si hay overlay, se resuelve la capa que bloquea la interacción.

## Red

- Si una acción dispara una API importante, `waitForResponse` se prepara antes de la acción.
- El predicado filtra endpoint, método y status.
- Tras validar la red, se valida la UI visible.

## Aserciones

- Se usan assertions web-first: `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveCount`.
- Se evita `expect(await locator.isVisible()).toBe(true)`.
- Se evita `waitForTimeout` como mecanismo de sincronización.

## Diagnóstico

- El test puede ejecutarse con `--repeat-each` para comprobar estabilidad.
- Las trazas, capturas y vídeos están configurados en CI.
- La PR explica qué causa de flakiness elimina el cambio.
