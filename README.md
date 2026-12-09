# Tapizados Limpios — sitio web

Sitio estático (HTML + CSS + JS vanilla), sin dependencias ni build. Listo para Cloudflare Pages (preset "None", output `/`).

## Probar localmente
```
python -m http.server 8080
```
Abrir http://localhost:8080

## Estructura
- `index.html` — contenido y estructura
- `css/styles.css` — estilos (negro / dorado / blanco, mobile-first)
- `js/config.js` — **datos comerciales pendientes** (WhatsApp, teléfono, correo, zona, horarios, redes, endpoint del formulario). Lo que esté vacío no se muestra.
- `js/main.js` — menú, animaciones, galería, formulario
- `assets/` — **originales del cliente (no se modifican)**
- `assets/img/` — imágenes web optimizadas (WebP) generadas desde los originales
- `tools/optimize-images.py` — regenera `assets/img/` (`pip install pillow pillow-heif`)
- `_headers` — caché y seguridad para Cloudflare Pages

## Video (pendiente: el cliente lo enviará)
No hay sección de video hasta recibir el archivo. Cuando llegue:
1. Comprimirlo (MP4 H.264, ~720p, idealmente < 10 MB) y guardarlo en `assets/video/` junto con una imagen de portada (`poster`).
2. En `index.html`, entre la galería y `<dialog class="lightbox">`, agregar una `<section class="section">` con el mismo `sec-head` de las demás, y dentro `<video controls preload="none" playsinline poster="assets/video/portada.webp" width="…" height="…"><source src="assets/video/nombre.mp4" type="video/mp4"></video>`.
3. `_headers` no tiene CSP, así que no requiere cambios; `/assets/*` ya se cachea.

## Pendientes antes de publicar
- Completar `js/config.js`.
- Dominio definitivo: agregar `<link rel="canonical">` y URL absoluta en `og:image`.
- Conectar el formulario (`formEndpoint`).
