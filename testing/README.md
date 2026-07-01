# Testing — Sushi Katsu

Documentación y casos de prueba del proceso QA aplicado a este sitio antes de cada release.

- `test-plan.md` — casos funcionales, pasos, resultado esperado/real.
- `checklist.md` — checklist de regresión manual (responsive, cross-browser, performance).
- `bug-reports/` — reportes individuales de bugs encontrados.
- `automated/` — tests automatizados con Playwright.

## Correr los tests automatizados

```bash
npm install -D @playwright/test
npx playwright install
npx playwright test testing/automated
```
