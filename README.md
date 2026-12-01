# LOOP · Fashion has no final form.

App web instalable (PWA) de **LOOP**, la marca que le da una nueva vida a la ropa.
Proyecto de la clase *Creativity & Innovation · Brand with Conscience*.

## Qué hace

| Pantalla | Función |
|---|---|
| **Inicio** | Portada con el logo, piezas destacadas, impacto de la comunidad y cómo funciona |
| **Escanear** | Lector de QR → abre el **Memory Passport** de la pieza |
| **Memory Passport** | Qué fue la prenda, sus dueños anteriores y sus historias, su viaje, la condición verificada y el agua y CO₂ ahorrados |
| **Transformar** | Foto de tu prenda → eliges tipo y tela → ideas de lo que puede llegar a ser (simulado) |
| **Galería** | Piezas antes/después y reseñas (puedes escribir la tuya) |
| **Mi Loop** | Donar una prenda con su historia, seguir sus etapas, tu impacto total y QR imprimibles |

## Archivos

```
index.html            estructura y barra de navegación
css/styles.css        colores, tipografías y diseño
js/data.js            ← TODO el contenido: piezas, historias, ideas, reseñas, impacto
js/art.js             ilustraciones de prendas y telas
js/app.js             pantallas y lógica
assets/               logo e íconos
manifest.webmanifest  datos para instalarla como app
sw.js                 hace que abra rápido y sin conexión
LOOP_concepto.md      definición de la idea
```

Para cambiar historias, piezas, reseñas o valores de impacto, edita solo **`js/data.js`**.

## Fotos reales

1. Guarda las fotos en `assets/photos/` (JPG, idealmente verticales 4:5 y de menos de 500 KB).
2. Escribe su ruta en `js/data.js`:
   - **Piezas** → `photos: { before: "assets/photos/LP-001-before.jpg", after: "assets/photos/LP-001-after.jpg" }`
   - **Tipos de prenda** (pantalla Transform) → campo `photo` dentro de `IMPACT`
   - **Productos** (ideas de Transform) → `PRODUCT_PHOTOS`, por ejemplo `tote: "assets/photos/tote.jpg"`
3. Si un campo de foto está vacío, la app muestra la ilustración en su lugar.

## Publicarla en GitHub Pages (gratis)

1. Crea una cuenta en github.com si no tienes.
2. Crea un repositorio nuevo, público, llamado `loop`.
3. Sube todos los archivos de esta carpeta (botón *Add file → Upload files*, arrastra todo).
4. En el repositorio: **Settings → Pages → Branch: `main` / `(root)` → Save**.
5. En 1–2 minutos tendrás el link: `https://TU-USUARIO.github.io/loop/`

## Instalarla en el iPhone

1. Abre el link en **Safari**.
2. Toca **Compartir** (cuadrado con flecha) → **Añadir a pantalla de inicio**.
3. Aparece el ícono del infinito y se abre como app, a pantalla completa.

## QR de las piezas

En la app: **Mi Loop → QR imprimibles**. Ábrelo desde el link publicado (no desde tu computadora) para que los QR apunten a la dirección correcta. Imprime y pégalos en las piezas de muestra: al escanearlos con la cámara del iPhone se abre el Memory Passport.

## Al actualizar

Cada vez que subas cambios, cambia `VERSION` en `sw.js` (por ejemplo `loop-v2`) para que los teléfonos descarguen la versión nueva.

## Notas para la presentación

- Las historias, piezas y reseñas de `data.js` son **de ejemplo**, y la app lo indica. Reemplázalas por historias y reseñas reales cuando tengan la prueba piloto.
- Los valores de agua y CO₂ son aproximados. Confírmalos con las fuentes del grupo (pantalla *¿Cómo lo calculamos?*).
- La función *Transformar* es simulada: las ideas dependen del tipo de prenda y la tela que se elige.
