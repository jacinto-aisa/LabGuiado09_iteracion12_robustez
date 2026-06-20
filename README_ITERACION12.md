# Iteración 12 · Robustez y sincronización estable

Esta iteración aplica al proyecto las ideas del bloque de flakiness:

- `page.goto()` no significa que la aplicación esté lista.
- `click()` solo garantiza acción técnica, no flujo de negocio terminado.
- Las pruebas deben esperar señales observables: UI, URL, red o evento.
- `waitForResponse` debe prepararse antes de la acción que dispara la petición.
- Si un overlay tapa un botón, se resuelve el overlay; no se usa `force: true`.

## Archivos añadidos o modificados

- `tests/support/RobustezPlaywright.ts`
- `tests/robustez/sincronizacion-estable.spec.ts`
- `web-local/robustez_lab.html`
- `web-local/assets/js/robustez_lab.js`
- `web-local/assets/css/robustez_lab.css`
- `tests/pom/PaginaBase.ts`
- `tests/com/HeaderComponent.ts`
- `tests/pom/PagCursosGrafico.ts`
- `.github/workflows/iteracion12-robustez.yml`

## Comandos

```powershell
npm run test:robustez:local
npm run test:robustez:repeat
npm run test:ui:stable:local
```

## Lectura docente

La página `robustez_lab.html` no pretende ser producto final. Es una página de laboratorio para provocar estados intermedios controlados: botón visible pero disabled, overlay que bloquea eventos y llamada API asíncrona.
