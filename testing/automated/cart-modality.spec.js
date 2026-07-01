// testing/automated/cart-modality.spec.js
// Verifica que el checkout esté bloqueado hasta elegir modalidad (TC-01/TC-02 del test-plan)
// Selectores extraídos de index.html / menu.html reales (no asumidos)

const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://sushikatsu.com.ar';

test.describe('Carrito — selección de modalidad obligatoria', () => {

  test('el botón de pago está deshabilitado sin modalidad seleccionada', async ({ page }) => {
    await page.goto(`${BASE_URL}/menu.html`);

    // Agregar el primer producto disponible al carrito
    await page.locator('.add-to-cart-btn').first().click();

    // Abrir el carrito (desktop)
    await page.locator('.nav-cart-btn').click();

    // El botón de pago existe con atributo disabled por defecto
    const checkoutBtn = page.locator('#checkoutBtn');
    await expect(checkoutBtn).toBeVisible();
    await expect(checkoutBtn).toBeDisabled();
  });

  test('el botón de pago se habilita al elegir modalidad', async ({ page }) => {
    await page.goto(`${BASE_URL}/menu.html`);

    await page.locator('.add-to-cart-btn').first().click();
    await page.locator('.nav-cart-btn').click();

    // Elegir "Delivery" (segundo botón .delivery-btn)
    await page.getByRole('button', { name: /delivery/i }).click();

    const checkoutBtn = page.locator('#checkoutBtn');
    await expect(checkoutBtn).toBeEnabled();
  });

});

test.describe('Accesibilidad', () => {

  test('BUG-014 — el video hero no tiene poster de fallback', async ({ page }) => {
    await page.goto(BASE_URL);
    const video = page.locator('video.hero-main-video');
    const poster = await video.getAttribute('poster');
    // Este test documenta el bug: hoy falla (poster es null).
    // Al corregir BUG-014, cambiar a expect(poster).toBeTruthy()
    expect(poster).toBeNull();
  });

  test('BUG-015 — botones sin estilo :focus-visible definido', async ({ page }) => {
    await page.goto(BASE_URL);
    const hasFocusVisible = await page.evaluate(() => {
      return [...document.styleSheets].some(sheet => {
        try {
          return [...sheet.cssRules].some(rule => rule.selectorText?.includes(':focus-visible'));
        } catch { return false; }
      });
    });
    // Documenta el bug: hoy no existe la regla. Al corregir, invertir a toBe(true).
    expect(hasFocusVisible).toBe(false);
  });

});

test.describe('Responsive', () => {

  test('sin overflow horizontal en 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL);

    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1); // +1px tolerancia de rendering
  });

});

