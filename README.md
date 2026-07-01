# Sushi Katsu

Restaurante de cocina japonesa — sitio web con menú digital, carrito y sistema de delivery/take away.

🔗 [Demo en vivo](https://sushikatsu.com.ar)

## Stack
HTML · CSS · JavaScript vanilla (sin build tools) — Cloudinary para media

## Estructura
```
index.html          — landing
menu.html            — menú completo con carrito
menu-delivery.html   — vista delivery
menu-salon.html      — vista salón
sushikatsu_img/       — assets
testing/              — documentación y tests QA
```

## Features
- Carrito con selección de modalidad obligatoria (delivery/take away) antes de habilitar pago
- Navegación sticky con scrollspy por categorías
- Video hero optimizado con Cloudinary

## QA
Ver [`testing/`](./testing) — test plan, bug reports (severidad/prioridad) y tests automatizados con Playwright.
