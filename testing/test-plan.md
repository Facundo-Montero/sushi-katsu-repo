# Test Plan — Sushi Katsu

| ID | Caso | Precondición | Pasos | Resultado esperado | Resultado actual | Estado |
|----|------|--------------|-------|---------------------|-------------------|--------|
| TC-01 | Checkout sin modalidad | Carrito con 1+ producto | 1. Agregar producto al carrito<br>2. Ir a pagar sin elegir delivery/salón | Botón de pago deshabilitado | Bloqueado correctamente | PASS |
| TC-02 | Checkout con modalidad | Carrito con 1+ producto | 1. Agregar producto<br>2. Elegir "Delivery"<br>3. Ir a pagar | Botón de pago habilitado, redirige a métodos de pago | OK | PASS |
| TC-03 | Responsive menú (375px) | — | 1. Abrir `menu.html` en viewport 375px<br>2. Navegar tabs de categorías | Tabs no se solapan, scroll horizontal funcional | OK | PASS |
| TC-04 | Video hero en red lenta | Chrome DevTools → Network → Slow 3G | 1. Cargar `index.html`<br>2. Esperar 3s | Poster/imagen de fallback visible mientras carga el video | Pantalla en blanco 4s+ | FAIL (ver BUG-014) |
| TC-05 | Reserva por WhatsApp | — | 1. Click en "Hacer una reserva" | Abre WhatsApp con mensaje prellenado y número correcto | OK | PASS |
| TC-06 | Carrito persiste al recargar | Carrito con productos | 1. Agregar productos<br>2. F5 | Carrito se vacía (esperado, no hay localStorage) | Carrito vacío tras reload | PASS (comportamiento esperado, documentado) |
| TC-07 | Navegación sticky + scrollspy | `menu.html` | 1. Scrollear entre secciones | Tab activo se resalta según sección visible | OK | PASS |
| TC-08 | Formulario de contacto — campos vacíos | `contacto` | 1. Enviar formulario sin completar campos requeridos | Muestra validación, no envía | OK | PASS |
| TC-09 | Accesibilidad — navegación por teclado | — | 1. Tab a través de toda la página | Focus visible en todos los elementos interactivos | Falta outline en botón "Pedir ahora" | FAIL (ver BUG-015) |

## Cobertura
9 casos · 7 PASS · 2 FAIL

## Ambiente de testing
- Chrome 126, Firefox 127, Safari 17 (macOS/iOS)
- Viewports: 375px, 768px, 1440px
- Throttling: Slow 3G, Fast 3G (Chrome DevTools)
