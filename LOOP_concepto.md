# LOOP — Definición de la idea (antes de construir la app)

> *Fashion has no final form.*
> Brand with Conscience · Creativity & Innovation

Este documento junta lo que dijiste, lo que encontró tu grupo en la investigación (Intermediate Presentation) y lo que falta decidir. Cuando esté cerrado, sirve como guía de la app.

---

## 1. La idea en una frase

**LOOP recibe la ropa que ya no usas, la transforma en una pieza nueva y le pone un código QR con su Memory Passport: la historia de la prenda, sus dueños anteriores y cuánta agua y CO₂ se ahorró.**

Pregunta del proyecto: *¿Cómo darle a la ropa más de una vida, de una forma que a la gente joven le importe de verdad?*

---

## 2. Lo que dice la investigación (y cómo lo usa la app)

| Hallazgo | Fuente | Qué hace la app |
|---|---|---|
| 86,4 % elige ropa por **estilo**; solo 9,1 % por sostenibilidad | Encuesta n=22 | **Primero el diseño, después el impacto.** Fotos bonitas de piezas terminadas en la portada; el CO₂ y el agua son el "bonus" que emociona |
| Diseño (68 %) pesa más que sostenibilidad (45 %) | Encuesta n=31 | Igual: la galería de piezas es el gancho |
| 59,1 % dice que la **higiene** es la barrera del second-hand | Encuesta n=22 | El passport muestra "Condición verificada · Lavado y restaurado" |
| 46,2 % guarda ropa por **culpa o nostalgia** | Encuesta 18–25 | Donar es "compartir una historia", no tirar algo |
| 38,5 % no dona por **falta de transparencia** | Encuesta 18–25 | Seguimiento: ver en qué etapa va tu prenda y en qué se convirtió |
| 92,4 % quiere **escanear un QR** para ver la nueva vida | Encuesta 18–25 | Escáner QR → Memory Passport |
| 88,9 % sí/quizás a una **comunidad** para ver transformaciones | Encuesta n=9 | Galería "Antes → Después" + reseñas |
| 86,7 % quiere saber **cómo** la ropa vieja se vuelve algo nuevo | Encuesta n=15 | Función "Foto → posibilidades" + proceso visible |
| 58,3 % no sabe qué hacer con ropa **dañada** | Encuesta n=12 | "Aceptamos cualquier marca, cualquier condición" |
| Productos más deseados: tote bags (46,2 %), estuches y fundas de laptop (23,1 %) | Encuesta 18–25 | Primeras opciones que propone la app |
| Miedo a mala calidad y a "lo usado"; todos piden una historia | Entrevistas | Reseñas + fotos reales + passport como recuerdo |

**Conclusión clave del grupo:** el problema no es conseguir ropa (87 % ya dona), es **hacer que la pieza transformada sea deseable y confiable**. La app existe para generar esa confianza y ese deseo.

---

## 3. Las 4 funciones principales

### ① Memory Passport (escanear QR)
Cada pieza LOOP trae un QR. Al escanearlo:
- **Qué es ahora** — ej. "Tote bag de mezclilla"
- **Qué fue antes** — ej. "Jeans Levi's 501, 1998"
- **Sus dueños** — primer nombre, ciudad y una historia corta escrita por quien la donó (en tipografía serif, como un recuerdo). Puede haber varios dueños en la línea de tiempo.
- **Su viaje** — Donada → Revisada y lavada → Diseñada → Cosida → Lista
- **Tu impacto** — litros de agua y kg de CO₂ ahorrados vs. comprar una prenda nueva (lo más visible de la pantalla, en lima)
- **Condición verificada** — responde al miedo de higiene

### ② "¿Qué puedo hacer con esto?" (foto → posibilidades)
Tomas una foto de cualquier prenda y LOOP:
1. Reconoce la prenda (tipo, tela, color aproximado)
2. Te propone 3–6 transformaciones posibles (ej. camisa de franela → tote bag, scrunchies, funda de laptop, chaleco)
3. Para cada una: dificultad, tiempo, cuánta agua/CO₂ ahorrarías
4. Eliges una → "Llévala a un punto LOOP" (o la guardas como favorita)

### ③ Galería de piezas hechas
Ejemplos reales "Antes → Después" para que la gente confíe en la calidad. Cada pieza enlaza a su Memory Passport.

### ④ Reseñas
Calificación con estrellas (arcilla), comentario y foto. Filtrables por tipo de pieza.

### Extras que pide la investigación (versión 2, si da el tiempo)
- **Mi Loop:** mis donaciones, en qué etapa van, y mi impacto acumulado total
- **Puntos LOOP:** mapa/lista de puntos de entrega en el campus

---

## 4. Cómo calculamos el agua y el CO₂

Usaremos valores **aproximados por tipo de prenda**, basados en estudios públicos (Ellen MacArthur Foundation, WRAP, ONU), y lo diremos claramente en la app: *"Estimación del impacto de producir una prenda nueva equivalente."*

Ejemplo de tabla (a confirmar con fuentes del grupo antes de usarla):

| Prenda original | Agua ahorrada (aprox.) | CO₂ ahorrado (aprox.) |
|---|---|---|
| Camiseta de algodón | ~2.700 L | ~2–5 kg |
| Jeans | ~7.500 L | ~20–33 kg |
| Camisa | ~2.500 L | ~5 kg |
| Suéter de lana | ~ a definir | ~ a definir |

> Importante para la presentación: mostrar la fuente en la app ("¿Cómo lo calculamos?") hace el número creíble.

---

## 5. Pantallas (estructura de la app)

Barra inferior con 5 pestañas:

1. **Inicio** — logo blanco sobre verde bosque, lema, "Dale otra vida", piezas destacadas, impacto total de la comunidad
2. **Escanear** — cámara para QR → Memory Passport
3. **Transformar** — foto de tu prenda → posibilidades
4. **Galería** — piezas antes/después + reseñas
5. **Mi Loop** — mis prendas, seguimiento e impacto

---

## 6. Identidad visual (lo que nos diste)

| Rol | Color | Uso |
|---|---|---|
| Verde bosque | `#2F4A2E` | Logo, títulos, botones, barra de navegación |
| Verde salvia | `#8FA382` | Detalles, gráficos, estados secundarios |
| Crema | `#F6F2E8` | Fondos (en vez de blanco) |
| Arcilla | `#C8734A` | Acento único: botón destacado, estrellas, alertas |
| Lima suave | `#C6E872` | Etiquetas de impacto (CO₂ y agua), con moderación |
| Tinta | `#16211A` | Texto (en vez de negro) |

- 80 % verde + crema; arcilla y lima solo como detalle
- Logo blanco sobre verde bosque (portada/inicio); logo verde sobre crema
- Ícono de la app: solo el infinito con la hoja
- Lema solo en tamaño grande
- Tipografías: **Outfit** (títulos y botones), **Fraunces** (historias del passport), **Manrope** (texto)
- Esquinas redondeadas, patrón sutil del infinito en la portada
- Fotos: texturas de tela de cerca, luz natural
- Mensajes cortos y cálidos: "Dale otra vida", "Cada prenda tiene su historia"

---

## 7. Decisiones pendientes

1. **¿Público?** La investigación habla de estudiantes de 18–25 y puntos en el campus; tú dijiste "personas de cualquier edad". Propuesta: *cualquier persona puede donar, pero la marca y el diseño le hablan a gente joven.*
2. **¿Qué producimos?** La presentación dice "se vende tal cual, se arregla o se recicla en algo nuevo", y los productos más pedidos son tote bags, estuches y fundas. Tú dijiste "nueva vestimenta". Propuesta: *ambos — ropa reconfeccionada y accesorios.*
3. ✅ **Decidido: la foto → posibilidades es simulada.** Tomas la foto, eliges el tipo de prenda y la tela, y la app muestra ideas preparadas. Gratis y nunca falla en la presentación.
4. **¿Reseñas y ejemplos?** Para no presentar información inventada como real, usar reseñas de verdad (compañeros, personas de las encuestas, prueba piloto) o marcarlas como "ejemplo" en el demo.
5. **¿Los datos son de demo o reales?** Para la clase basta con pasaportes de ejemplo bien hechos (3–5 piezas con QR impresos que funcionen de verdad). Una base de datos real se puede añadir después.

---

## 8. Cómo vamos a construirla y publicarla

- **App web instalable (PWA):** se abre con un link y en el iPhone se instala con Safari → Compartir → "Añadir a pantalla de inicio". Se ve como app, con el ícono del infinito y sin barra del navegador.
- **Tecnología:** HTML + CSS + JavaScript sin paso de compilación (no hace falta instalar nada), con lector de QR y cámara desde el navegador.
- **GitHub:** sí, para guardar el código y las versiones.
- **Publicación:** GitHub Pages (gratis, link fijo tipo `usuario.github.io/loop`).
- **QR reales:** cada pieza de ejemplo tendrá un QR imprimible que abre su Memory Passport directamente.
