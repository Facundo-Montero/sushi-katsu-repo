# Checklist de Regresión — Sushi Katsu

Correr antes de cada deploy a producción.

## Responsive
- [ ] 375px (mobile) — sin overflow horizontal
- [ ] 768px (tablet) — nav y grid se adaptan
- [ ] 1440px (desktop) — contenido no queda estirado sin límite
- [ ] 1920px+ — max-width del contenido se respeta

## Cross-browser
- [ ] Chrome
- [ ] Safari (iOS) — video autoplay funciona (requiere `muted` + `playsinline`)
- [ ] Firefox

## Funcional
- [ ] Carrito bloquea pago sin modalidad seleccionada
- [ ] Links de WhatsApp abren con número y mensaje correctos
- [ ] Todos los links internos (anchors) navegan a la sección correcta
- [ ] Formulario de contacto valida campos requeridos

## Performance
- [ ] Lighthouse Performance > 80 (mobile)
- [ ] Imágenes con `loading="lazy"` fuera del viewport inicial
- [ ] Video hero con `poster` de fallback

## Accesibilidad
- [ ] Navegación completa por teclado (Tab)
- [ ] Focus visible en todos los elementos interactivos
- [ ] Contraste de texto ≥ 4.5:1 (texto normal) / 3:1 (texto grande)
- [ ] Imágenes con `alt` descriptivo

## SEO básico
- [ ] `<title>` y `<meta description>` únicos por página
- [ ] Un solo `<h1>` por página
- [ ] URLs sin caracteres especiales
