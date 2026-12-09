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

## Videos
Originales en `assets/video1.MOV` y `assets/video2.MOV` (no se modifican). Versiones web en `assets/video/trabajo-1.mp4` y `trabajo-2.mp4` (H.264 + AAC, 720x1280, `faststart`) y portadas en `assets/img/video-N-poster.webp`. Los `<video>` usan `preload="none"`: no se descargan ni se reproducen hasta que la persona pulsa play. Se regeneran con `tools/optimize-videos.sh` (requiere ffmpeg).

## Pendientes antes de publicar
- Completar `js/config.js`.
- Dominio definitivo: agregar `<link rel="canonical">` y URL absoluta en `og:image`.
- Conectar el formulario (`formEndpoint`).
