# Tapizados Limpios — web demo

Sitio estático (HTML + CSS + JS vanilla), sin dependencias ni build. **Versión de demostración**: todos los datos, textos e imágenes son ficticios.

## Probar localmente
```
python -m http.server 8080
```
Abrir http://localhost:8080 (también funciona abriendo `index.html` directamente).

## Estructura
- `index.html` — estructura de la página
- `css/styles.css` — estilos (mobile-first)
- `js/config.js` — **todos los datos editables** (contacto, servicios, textos, FAQ, testimonios, redes)
- `js/main.js` — render y comportamiento
- `assets/img/*.svg` — ilustraciones demostrativas (reemplazar por fotos reales; cambiar la ruta en `config.js`)
- `tools/gen-images.mjs` — generador de las ilustraciones (opcional)
- `_headers` — cabeceras/caché para Cloudflare Pages

## Cloudflare Pages
Sin build: framework preset "None", build command vacío, output directory `/`.
Mientras sea demo, `index.html` incluye `noindex`; quitarlo al publicar.
