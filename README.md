# Kana Dojo

App personal (PWA) para practicar hiragana y katakana: selección modular por
columnas, opción múltiple o escribir romanji, audio de pronunciación, racha
diaria + meta, palabra de ejemplo por carácter, progreso guardado en el
teléfono y funcionamiento **100% sin conexión** una vez instalada.

## Estructura del proyecto

```
kana-dojo/
├── index.html          página principal
├── manifest.webmanifest metadatos de instalación (nombre, ícono, colores)
├── sw.js                service worker: cachea todo para que funcione offline
├── css/styles.css       estilos (tema claro/oscuro con tokens)
├── js/
│   ├── kana-data.js     filas y glifos de hiragana/katakana
│   ├── words.js         palabra de ejemplo por cada uno de los 208 caracteres
│   ├── audio.js         sonidos sintetizados (acierto/error) + voz TTS
│   ├── state.js         localStorage: progreso, racha, meta diaria
│   └── app.js           lógica de vistas y eventos
├── icons/               íconos de la app (192, 512, maskable)
└── scripts/make_icons.py script usado para generar los íconos (opcional, requiere Pillow)
```

Nada de esto necesita un build step: son archivos estáticos. Puedes seguir
editando cualquier `.js`/`.css`/`.html` directamente.

## Probar localmente

Desde esta carpeta:

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080` en tu navegador. El Service Worker solo
funciona en `localhost` o en HTTPS (por eso no probamos abriendo el
`index.html` directamente con `file://`).

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (puede ser público o privado; Pages
   funciona en ambos si tienes GitHub Pro para privados, o simplemente
   hazlo público ya que es una app de estudio sin datos sensibles).

   ```bash
   cd kana-dojo
   git init
   git add .
   git commit -m "Primera versión de Kana Dojo"
   git branch -M main
   gh repo create kana-dojo --public --source=. --remote=origin --push
   ```

   (Si prefieres no usar `gh`, crea el repo desde github.com y en su lugar
   corre `git remote add origin <url-de-tu-repo>` y luego `git push -u origin main`.)

2. En GitHub, ve a **Settings → Pages**. En "Build and deployment" elige
   **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.

3. Espera 1-2 minutos. GitHub te dará una URL como
   `https://<tu-usuario>.github.io/kana-dojo/`.

## Instalar en tu Android

1. Abre esa URL en Chrome (en tu teléfono).
2. Menú (⋮) → **Agregar a pantalla de inicio** / **Instalar app** (también
   debería aparecer un banner automático la primera vez, gracias al
   `manifest.webmanifest`).
3. Ábrela una vez con internet para que el Service Worker descargue y
   guarde todos los archivos. Desde ese momento funciona sin conexión.

## Actualizar la app después de cambios

Cada vez que cambies algo y hagas `git push`, sube la versión del caché en
`sw.js` (línea `var CACHE_NAME = "kana-dojo-v1";` → `"kana-dojo-v2"`, etc.).
Si no subes ese número, los teléfonos que ya instalaron la app seguirán
viendo los archivos viejos desde el caché. Después de publicar, basta con
volver a abrir la app con internet dos veces (el Service Worker se
actualiza "en segundo plano" y se activa en la siguiente carga).

## Próximos pasos posibles

El código ya está separado por archivos para que sea fácil seguir
agregando cosas sin tocar todo, por ejemplo:
- Ejercicios de escribir frases completas en japonés (ya hay un espacio
  reservado para esto en la pantalla de Progreso).
- Más tipos de pregunta (de romanji a kana, dictado por audio, etc.).
- Logros/insignias al dominar una fila completa.
