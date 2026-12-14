# KLINIKALIGN · Sitio de prueba

Sitio de una clínica dental ficticia en El Poblado, Medellín. Tiene un solo objetivo: que la persona **agende su valoración por WhatsApp**. Es un sitio de prueba: la marca, las opiniones, las cifras y los precios son inventados, como se pidió. Por eso cada página lleva `noindex` (Google no la muestra) y un aviso en el pie.

Fecha de esta versión: 8 de diciembre de 2026 (ronda 3: los tratamientos salieron de la landing, cada uno tiene su página y el menú "Tratamientos" se despliega).

**Las diez páginas:**

| Página | Qué tiene |
|---|---|
| `index.html` (la landing) | Portada, Sin miedo, Opiniones, Antes de venir (enlaces a las otras páginas) y Cierre |
| `primera-cita.html` | Los cuatro pasos con la línea de escaneo, el precio de la valoración y Urgencias |
| `equipo.html` | El equipo, sus cifras y la tecnología |
| `preguntas.html` | Las siete preguntas frecuentes |
| `ortodoncia.html`, `diseno-de-sonrisa.html`, `blanqueamiento.html`, `implantes.html`, `endodoncia.html`, `limpieza.html` | Una página por tratamiento, todas con la misma estructura (ver abajo) |

Primera cita, Equipo y Preguntas terminan con "Sigue conociéndonos" (enlaces a las otras dos) y el mismo Cierre de la landing.

**Cada página de tratamiento tiene, en este orden:** migas ("Inicio · Ortodoncia"), portada con el precio desde, la duración y el botón de WhatsApp junto al lente azul con el ícono del tratamiento; "¿Es para ti?" y "Qué incluye el precio" (con la forma de pago); "Cómo es, de principio a fin" en cuatro pasos; tres preguntas de ese tratamiento con enlace a todas las preguntas; "También te podemos ayudar" con los otros cinco; y el Cierre.

**El menú "Tratamientos"** está en las diez páginas. En computadora se abre al pasar el mouse o con un clic, y se cierra al salir, con Escape o con un clic afuera. En el celular se abre dentro del menú. Muestra el ícono, el nombre y el precio desde de cada tratamiento, y al final "¿No sabes cuál necesitas? Empieza por tu valoración". En la página de un tratamiento, ese tratamiento se ve marcado.

---

## 1. Qué hay en la carpeta

| Archivo o carpeta | Qué es | ¿Se publica? |
|---|---|---|
| `index.html` | La landing | Sí |
| `primera-cita.html`, `equipo.html`, `preguntas.html` | Las páginas internas | Sí |
| `ortodoncia.html` y las otras cinco de tratamientos | Una página por tratamiento | Sí |
| `css/estilos.css` | Estilos de las diez páginas (colores, letras, tamaños, cada sección) | Sí |
| `js/sitio.js` | Un solo archivo para las diez páginas: WhatsApp, menú y su desplegable, preguntas, opiniones, paso entre páginas y animaciones. Cada parte revisa si su sección existe en la página | Sí |
| `vendor/` | Librerías de animación (GSAP 3.13.0 con ScrollTrigger y SplitText, Lenis 1.3.11) | Sí |
| `fonts/` | Outfit (títulos) e Inter (textos), guardadas en el sitio | Sí |
| `img/` | Fotos en WebP, imagen para compartir, íconos | Sí |
| `favicon.ico` | Ícono de la pestaña | Sí |
| `direccion-de-arte.html` y `js/firma.js` | Hoja de muestra que aprobaste | No |
| `materiales/` | Fotos originales, logo y referencias | No |
| `_herramientas/` | Herramientas locales para preparar fotos e íconos, y `paginas/`, el armador de las páginas de tratamientos (ver sección 3) | No |
| `revision/` | Capturas de revisión | No |
| `LEEME.md` | Este archivo | No |

**WebP** es un formato de imagen que pesa mucho menos que JPG con la misma calidad.

---

## 2. Dirección de arte aprobada

**Concepto:** "Todo llega un poco torcido y se alinea". Letras, tarjetas y etiquetas entran chuecas y se acomodan con un pequeño clic, como un alineador que encaja.

**Elementos de la marca** (todos salen del logo):

| Elemento | De dónde sale | Dónde aparece |
|---|---|---|
| La sonrisa | La curva del logo | Bajo "sin miedo", en el panel de la portada, en el ícono de cada botón, al abrir una pregunta y en el cierre |
| El lente | El círculo del logo | La foto de la portada y la del equipo se abren desde el centro. Las fotos redondas de "Antes de venir". El panel de cada tratamiento. El paso entre páginas |
| La alineación | El nombre "ALIGN" | "alineadas" en la portada, los tratamientos del menú desplegable, números de los pasos, etiquetas, opiniones, filas de "Antes de venir" |
| La regleta | La guía de color dental | Ícono del blanqueamiento |
| Doble peso | Las dos partes del logo (KLINIK grueso, ALIGN delgado) | Todos los títulos: una parte gruesa en carbón y otra delgada en azul |

### Colores y contraste (mínimo AA: 4.5 en texto normal, 3 en texto grande)

| Token | Color | Papel | Contraste medido |
|---|---|---|---|
| `--brand` / `--cta` | #2563EB | Botones, enlaces, palabra clave, paneles | Letra blanca encima: 5.17. Sobre el fondo: 4.95 |
| `--brand-press` / `--cta-hover` | #1D4ED8 | Hover del botón, texto del botón blanco | Letra blanca: 6.7. Sobre hielo: 5.49 |
| `--brand-soft` | #DBEAFE | Fondos suaves, chips, palabras sobre carbón o azul | Sobre carbón: 14.52. Sobre azul: 4.24 (solo en títulos grandes) |
| `--ink` | #18181B | Títulos, textos, franja de urgencias | Sobre el fondo: 16.97 |
| `--bg` | #FAFAFA | Fondo de toda la página | — |
| `--muted` | #55555D | Textos secundarios | Sobre el fondo: 7.08 |
| `--line` | #E4E4E7 | Bordes y divisiones | Decorativo |
| `--wa` | #25D366 | Solo la burbuja de WhatsApp | Ícono blanco: 1.98 (ver Por validar) |

El azul sobre carbón da 3.43 y no pasa: por eso sobre fondos oscuros las palabras destacadas van en azul hielo.

### Letras

- Títulos: **Outfit** (pesos 300 a 800). Portada `clamp(50px, 14.6vw, 84px)` en celular y hasta 120 px en escritorio. Títulos de sección `clamp(36px, 7.6vw, 68px)`.
- Textos: **Inter** (400 a 600), 16 a 18 px.
- `clamp()` hace que el tamaño crezca con la pantalla entre un mínimo y un máximo.

### Forma y espacio

Radios 40 / 28 / 18 px y píldora. Margen lateral `clamp(16px, 4vw, 40px)`. Espacio entre secciones `clamp(64px, 10vw, 140px)`. Ancho máximo 1360 px.

### Movimiento

| Valor | JS (`M` en `js/sitio.js`) | CSS |
|---|---|---|
| Entrada | `power4.out` | `cubic-bezier(.22,1,.36,1)` |
| Entrada y salida | `power3.inOut` | `cubic-bezier(.65,0,.35,1)` |
| El clic de alinear | `back.out(1.5)` | `cubic-bezier(.34,1.45,.64,1)` |
| Duración base | 0.95 s | `.95s` |
| Escalonado | 0.06 s | — |
| Recorrido | 28 px | `28px` |
| Hover | — | `.45s` |
| Scroll suave (Lenis) | `lerp: 0.11` | — |
| Trazo de la sonrisa | `sine.inOut`, de 0.7 s a 1.6 s, de izquierda a derecha | `pathLength="1000"`, `stroke-dasharray: 1000 1100`, oculto en 1010 |

**Un gesto por sección:**

| Página | Sección | Gesto |
|---|---|---|
| Landing | Portada (firma) | El panel se abre, la foto se asoma por el lente, el titular sube, "alineadas" llega torcida y se alinea, la sonrisa se dibuja bajo "sin miedo" y en el botón, y aparece la burbuja |
| Landing | Sin miedo | Las palabras se encienden al bajar; las dos fotos en píldora llegan torcidas y se enderezan |
| Landing | Opiniones | Al cambiar de opinión, sus palabras llegan torcidas y se alinean |
| Todas | Antes de venir / Sigue conociéndonos | Las filas llegan torcidas, como dientes, y se alinean mientras bajas (ligado al scroll: `scrub 0.6`, de `top 98%` a `top 62%`, giro máximo de unos 3°). Con el mouse, el azul hielo llena la fila de izquierda a derecha, la foto redonda gira un poco y la flecha se vuelve azul |
| Primera cita | Tu primera cita | Una línea de escaneo baja por los pasos y enciende cada uno al pasar |
| Primera cita | Urgencias | Ninguno: aquí manda la lectura |
| Equipo | Equipo | La foto se abre por el lente; las etiquetas se alinean; las cifras cuentan |
| Preguntas | Preguntas | Al abrir una, el "+" se vuelve la sonrisa del logo |
| Tratamientos | Portada | El lente llega un poco girado y se endereza con su clic, aparecen los anillos y el ícono del tratamiento se dibuja con un trazo blanco (1.9 s) |
| Tratamientos | Cómo es, de principio a fin | Los números grandes llegan torcidos y se alinean uno tras otro |
| Tratamientos | Preguntas | Igual que en Preguntas: el "+" se vuelve la sonrisa |
| Todas | Menú Tratamientos | En computadora el panel baja y cada tratamiento llega un poco torcido y se endereza en cascada; el ícono se pinta de azul al pasar el mouse. En el celular la lista aparece con un desvanecido corto |
| Todas | Cierre | El isotipo en grande: el anillo aparece y la sonrisa se dibuja |
| Páginas internas | Entrada | El título sube por líneas y la burbuja aparece con su rebote a los 0.9 s |

**Paso entre páginas (el lente):** al tocar un enlace a otra página del sitio, un círculo azul con la sonrisa blanca se abre desde donde tocaste (0.55 s, `cubic-bezier(.65,0,.35,1)`) y la página nueva llega con ese círculo cerrándose hacia el centro (0.65 s, empieza a los 0.12 s). La llegada es solo CSS, así que se cierra aunque el JS falle. No se activa con Ctrl o Cmd (abrir en otra pestaña), con enlaces a la misma página ni con "Reducir movimiento". Si la página nueva no carga en 4 segundos, el círculo se quita solo.

**Enlaces con ancla desde otra página** (por ejemplo `index.html#opiniones` o `primera-cita.html#urgencias`): al llegar, la página se acomoda para que la sección quede justo debajo del menú.

Con "Reducir movimiento" no se crea ninguna animación, ni el scroll suave, ni el paso entre páginas. Sin JavaScript, o si las librerías no cargan, todo se ve completo y quieto, y los enlaces funcionan normal. Si algo falla a medias, a los 5 segundos el CSS muestra todo de todas formas.

---

## 3. Qué editar fácil

| Quiero cambiar... | Dónde |
|---|---|
| El número de WhatsApp | `js/sitio.js`, línea `const WA = '573117426248'` (lada de país y número, solo dígitos). También el `href` de respaldo de cada botón en las diez páginas (buscar `wa.me/573117426248`) y el teléfono en el cierre y el pie (`tel:+573117426248`) |
| El mensaje de un botón | Su atributo `data-wa="..."` en la página donde está. Se escribe normal, con acentos; el JS lo codifica. En las páginas de tratamientos, cámbialo en `tratamientos.json` (ver abajo) |
| Un precio o un texto de un tratamiento | `_herramientas/paginas/tratamientos.json` y luego corre el armador (ver abajo). Así cambia a la vez en su página, en el menú de las diez páginas y en "También te podemos ayudar". La valoración ($80.000) está en `primera-cita.html` y en `preguntas.html` |
| El horario | `js/sitio.js` (estado de la portada, sección 1.4), Urgencias en `primera-cita.html`, la pregunta de urgencias en `preguntas.html`, la pregunta "¿Me atienden hoy?" de endodoncia en `tratamientos.json` y el Cierre de las diez páginas (en las de tratamientos, en `plantilla-tratamiento.html`) |
| Las cifras del equipo | `equipo.html`, `data-count` y el número escrito (deben ser iguales). Actualiza también la nota "Cifras de la clínica a...". La nota 4,9 y las 312 opiniones también están en la portada y en Opiniones de `index.html` |
| Una opinión | `index.html`, sección Opiniones: el texto, el nombre y la pestaña con sus iniciales |
| Una pregunta | `preguntas.html`: cada bloque `.qa` |
| El menú o el pie | `_herramientas/paginas/parcial-nav.html` y `parcial-pie.html`, y luego corre el armador: los pone en las diez páginas y marca en cada una su enlace con `aria-current="page"` (lo pinta en azul hielo) |
| El Cierre | Se repite: en `index.html`, `primera-cita.html`, `equipo.html`, `preguntas.html` y, para los seis tratamientos, en `plantilla-tratamiento.html` |
| Una fila de "Antes de venir" | `index.html` (las tres) y "Sigue conociéndonos" en cada página interna (las otras dos) |

**El armador de páginas** (`_herramientas/paginas/armar.ps1`): toma `tratamientos.json`, la plantilla y los parciales, y vuelve a escribir las seis páginas de tratamientos, más el menú, el pie y los íconos de las otras cuatro. Se corre con clic derecho › "Ejecutar con PowerShell", o en una terminal:

```powershell
powershell -ExecutionPolicy Bypass -File "_herramientas\paginas\armar.ps1"
```

Ojo: si cambias a mano una de las seis páginas de tratamientos, el armador la vuelve a escribir. Haz el cambio en `tratamientos.json` o en la plantilla.

**Cada vez que cambies el CSS o el JS**, sube el número `?v=` (ahora va en `20261208c`; el siguiente sería `20261208d`) en `index.html`, `primera-cita.html`, `equipo.html`, `preguntas.html` y `plantilla-tratamiento.html`, y corre el armador. Así los navegadores no muestran la versión vieja guardada (caché).

---

## 4. Mensajes de WhatsApp (todos al +57 311 7426248)

| Botón | Página | Mensaje |
|---|---|---|
| Menú | Todas | Hola KLINIKALIGN, quiero agendar una cita. |
| Portada | Landing | Hola KLINIKALIGN, quiero agendar una valoración. |
| Cierre | Landing | Hola KLINIKALIGN, quiero agendar mi primera cita. ¿Qué horarios tienen? |
| Portada del tratamiento | Cada tratamiento | Hola KLINIKALIGN, quiero agendar una valoración para [tratamiento]. |
| Preguntar por cuotas | Ortodoncia, Diseño de sonrisa, Implantes | Hola KLINIKALIGN, quiero saber cómo pagar mi tratamiento de [tratamiento] a cuotas. |
| Cierre | Cada tratamiento | Hola KLINIKALIGN, vi la página de [tratamiento] y quiero agendar mi valoración. (En blanqueamiento y limpieza: "mi cita"; en endodoncia: "una cita") |
| Tu primera cita | Primera cita | Hola KLINIKALIGN, quiero agendar mi valoración con escáner 3D. |
| Urgencias | Primera cita | Hola KLINIKALIGN, tengo dolor y necesito una cita hoy. |
| Cierre | Primera cita | Hola KLINIKALIGN, ya vi cómo es la primera cita y quiero agendar la mía. |
| Cierre | Equipo | Hola KLINIKALIGN, conocí al equipo en la página y quiero agendar una valoración. |
| Preguntar por WhatsApp | Preguntas | Hola KLINIKALIGN, tengo una duda antes de agendar. |
| Cierre | Preguntas | Hola KLINIKALIGN, leí las preguntas frecuentes y quiero agendar mi valoración. |
| Pie | Todas | Hola KLINIKALIGN, vi la página y quiero agendar una cita. |
| Burbuja | Todas | Hola KLINIKALIGN, quiero información para agendar. |

El mensaje del Cierre cambia en cada página: así sabes desde dónde te escribieron.

Sugerencia: guarda en WhatsApp Business respuestas rápidas para los tres que más vas a recibir (portada, tratamiento y urgencias).

---

## 5. De dónde salió cada dato

| Dato | Origen |
|---|---|
| Logo, colores, letras, personalidad | Los diste tú |
| Ciudad (Medellín), servicios, WhatsApp | Los diste tú |
| Fotos | Las diste tú: guía de color, sonrisa con instrumentos y foto del equipo (recortadas y convertidas a WebP) |
| Precios, opiniones, cifras, horario, barrio, urgencias, parqueadero, política de cancelación, cuotas, EPS y prepagada | **Inventados** el 8 de diciembre de 2026, a pedido tuyo, porque la marca es ficticia |
| Contenido de cada tratamiento: para quién es, qué incluye, pasos, duraciones, número de citas, formas de pago y sus preguntas | **Escritos** el 8 de diciembre de 2026 con información general de odontología, sin fuente de una clínica real. Un odontólogo debe revisarlos antes de usarlos con una marca real |
| Referencia de estructura | Diseño SalvaMedic "Innovation Clinic" (solo estructura y sensación; ningún texto, foto ni logo) |

---

## 6. Por validar (lo que decidí yo; revísalo)

**De la dirección de arte (etapa 2):**
- Outfit para títulos (en lugar de Space Grotesk): sus formas redondas se parecen a la sonrisa del logo.
- Sin pantalla de carga: la animación firma corre dentro de la portada.
- Sobre fondos oscuros las palabras destacadas van en azul hielo, porque el cobalto no se lee ahí.
- El hover de los botones es un azul más oscuro (#1D4ED8) y el gris de textos es #55555D. Los dos salen de tu paleta.
- El logo tiene las letras como texto y no como curvas. Se usó tal cual. En algunos celulares puede verse con otra letra; conviene pedir la versión en curvas.
- La foto del equipo es de otra clínica real. Se recortó para quitar logos y nombres bordados, y no se nombra a nadie. **Sirve solo para esta prueba.**

**De la estructura (etapa 3):**
- Orden de la ronda 1 (todo en una página): portada, sin miedo, tratamientos y precios, urgencias, primera cita, equipo, opiniones, preguntas y cierre. En la ronda 2 cambió: ver más abajo.
- Titular "Sonrisas alineadas, sin miedo." y botón "Agenda tu valoración" en toda la página. En las tarjetas dice "Agendar" más el tratamiento.
- Los precios van en cada tarjeta, sin una sección aparte de precios.
- Ortodoncia va primero y destacada como "Nuestra especialidad", por el nombre de la marca.
- Trato de "tú". En Medellín mucha gente usa "usted"; se puede cambiar en toda la página y en los mensajes.
- Burbuja verde de WhatsApp, siempre visible como pediste. Por eso no hay otra barra fija en el celular. Su ícono blanco sobre verde tiene poco contraste (1.98), pero se reconoce al instante; si prefieres, va en el azul de la marca.
- Dirección: solo "El Poblado, Medellín", sin calle ni número, para no señalar un edificio real. La ubicación exacta "se envía por WhatsApp".
- Sin sección de "antes y después" (no hay fotos reales de casos) y sin formulario (todo va por WhatsApp).

**De la construcción (etapa 4):**
- El estado de la portada cambia solo según la hora de Medellín: "Abierto ahora · hasta las 19:00", "Hoy abrimos a las 8:00" o "Cerrado". Sin JavaScript dice "Lunes a sábado desde las 8:00", que siempre es cierto.
- En el celular los tratamientos son un carrusel que se desliza con el dedo, con flechas y una regleta que marca en qué tarjeta vas. La foto de la cuadrícula solo se ve en tablet y escritorio.
- Las opiniones se eligen con pestañas. Sin JavaScript se ven las cuatro una debajo de otra.
- El menú de arriba se esconde al bajar y vuelve al subir.
- No hay datos estructurados para Google (el código que muestra estrellas en los resultados), porque las calificaciones son inventadas.
- `noindex` y aviso de "sitio de prueba" en el pie mientras los datos sean inventados.

**De la ronda 2 (landing corta y páginas propias):**
- En la landing se quedaron Portada, Sin miedo, Tratamientos y precios, y Opiniones: son las más vistosas y las que más ayudan a decidir (qué hacen, cuánto cuesta y qué dicen los pacientes).
- Pasaron a su propia página: Tu primera cita (con Urgencias), Equipo y Preguntas frecuentes.
- Urgencias vive en la página de Primera cita, y desde Preguntas hay un enlace directo ("¿Tienes dolor? Te vemos hoy").
- En la landing, una sección nueva, "Antes de venir", lleva a las tres páginas. También hay enlaces en el menú, en el pie, en Sin miedo ("Ver todas las preguntas frecuentes") y en Tratamientos ("Así es tu primera cita").
- Como la valoración ya no aparece en la landing, su precio ($80.000) se sumó al texto de Tratamientos.
- Las páginas internas tienen migas arriba ("Inicio · Tu primera cita") para volver fácil.
- Paso entre páginas con el lente del logo (círculo azul con la sonrisa). Si te parece mucho, se quita borrando la sección 1.9 de `js/sitio.js`.
- Nombres de archivo en español y sin acentos: `primera-cita.html`, `equipo.html`, `preguntas.html`.
- Las fotos redondas de "Antes de venir": la revisión con espejo para Primera cita, el doctor para Equipo y un signo "?" en azul para Preguntas. En celular no se muestran, para dejar espacio al texto.

**De la ronda 3 (tratamientos en su propia página):**
- La sección Tratamientos y precios salió de la landing. Ahora la landing queda: Portada, Sin miedo, Opiniones, Antes de venir y Cierre.
- Se llega a cada tratamiento por el menú desplegable (en las diez páginas), por el pie y por "También te podemos ayudar" al final de cada tratamiento.
- El menú se despliega con el estilo de la marca (no el de la captura): tratamientos en dos columnas con su ícono y su precio desde. Con el mouse se abre solo; si haces clic se queda abierto hasta que hagas clic afuera o presiones Escape.
- El botón secundario de la portada cambió de "Ver tratamientos y precios" a "Así es tu primera cita", porque ya no hay sección de tratamientos a la cual bajar.
- El precio de la valoración ($80.000) ya no aparece en la landing (estaba en el texto de Tratamientos). Sigue en Primera cita y en Preguntas.
- Los textos de cada tratamiento (para quién es, qué incluye, los cuatro pasos, duraciones y preguntas) son nuevos e inventados. Revísalos con un odontólogo.
- Formas de pago: ortodoncia, diseño de sonrisa e implantes dicen "hasta 12 cuotas", con un botón para preguntar. Blanqueamiento, endodoncia y limpieza dicen "pagas el día de tu cita". Es inventado.
- Ortodoncia conserva la etiqueta "Nuestra especialidad".
- Cada tratamiento tiene un número ("Tratamiento 01 de 06") y su ícono en grande dentro del lente azul.
- Se quitaron el carrusel de tratamientos del celular, sus flechas y la regleta que marcaba la tarjeta, porque ya no hay tarjetas. La foto `img/guia-color-900.webp` quedó sin usar: no hace falta publicarla.
- Nombres de archivo sin acentos: `diseno-de-sonrisa.html`.

---

## 7. Pendientes

- **Dominio:** en las diez páginas cambia `[DOMINIO]` en `canonical`, `og:url` y `og:image` por la dirección real con `https://` (para los seis tratamientos, en `plantilla-tratamiento.html` y corre el armador). Sin eso, la imagen no aparece al compartir el enlace.
- **Antes de usarla con una marca real:** cambia precios, opiniones (textuales, con permiso), cifras con su fuente, horario y dirección por los reales. Quita el aviso de prueba del pie (`parcial-pie.html`) y la línea `noindex` de las diez páginas.
- **Revisión de un odontólogo** de los textos de los seis tratamientos.
- **Foto del equipo** propia de la clínica.
- **Logo en curvas** (SVG con las letras convertidas).
- **Probar en un celular real:** que cada botón de WhatsApp abra el chat correcto con su mensaje y que la burbuja no tape nada importante en un iPhone.

---

## 8. Cómo publicar (Netlify Drop)

1. Crea o abre tu cuenta gratis en netlify.com e inicia sesión **antes** de arrastrar (sin cuenta, el enlace queda con contraseña temporal y se borra).
2. Haz una copia de la carpeta con solo lo que se publica: `index.html`, `primera-cita.html`, `equipo.html`, `preguntas.html`, las seis de tratamientos (`ortodoncia.html`, `diseno-de-sonrisa.html`, `blanqueamiento.html`, `implantes.html`, `endodoncia.html`, `limpieza.html`), `favicon.ico`, `css/`, `js/` (sin `firma.js` si quieres), `vendor/`, `fonts/` e `img/`. Sin `_herramientas/`, `materiales/`, `revision/` ni este LEEME.
3. Arrástrala a app.netlify.com/drop.
4. Cuando tengas el dominio, cambia `[DOMINIO]` (punto 7) y vuelve a subirla.

---

## 9. Revisión hecha (8 de diciembre de 2026)

- 360, 375 y 1440 px: sin scroll horizontal. A 375 x 812 el botón principal termina a 497 px, dentro de la primera pantalla.
- Áreas táctiles de 44 px o más (el logo del menú se agrandó para cumplir).
- Logo del menú: el nombre se lee a unos 16 px de alto.
- 15 enlaces de WhatsApp, todos al mismo número y cada uno con su mensaje. Ningún número de relleno.
- Sin librerías de animación: todo visible; preguntas, opiniones y carrusel funcionan.
- Con "Reducir movimiento": todo visible, sin scroll suave ni animaciones.
- Consola sin errores.
- Imagen para compartir `img/og-imagen.jpg` de 1200 x 630 (56 KB). Ícono para iPhone de 180 px con fondo sólido, `favicon.svg` y `favicon.ico`.

**Ronda 2 (mismo día), en las cuatro páginas:**
- 360, 375 y 1440 px: sin scroll horizontal ni nada fuera de la pantalla.
- Un solo título principal por página; ningún `id` repetido; todos los enlaces internos y sus anclas existen; todas las imágenes cargan.
- 27 botones de WhatsApp en total (12 en la landing, 6 en Primera cita, 4 en Equipo, 5 en Preguntas), todos al mismo número y con su mensaje.
- Paso entre páginas probado: el lente se abre al salir y se cierra al llegar. Con ancla (`primera-cita.html#urgencias`) la sección queda justo bajo el menú y la rueda del mouse sigue desde ahí.
- Sin JavaScript: las cuatro páginas completas, sin el lente y con las respuestas de Preguntas abiertas.
- Consola sin errores.

**Ronda 3 (mismo día), en las diez páginas:**
- 360 y 375 px: sin scroll horizontal en ninguna. A 375 x 812 el botón "Agenda tu valoración" de cada tratamiento se ve en la primera pantalla.
- Un solo título principal por página; ningún `id` repetido; todos los enlaces internos y sus anclas existen (ya no queda ninguno a `#tratamientos`); todas las imágenes cargan.
- 53 botones de WhatsApp en total (5 en la landing, 6 en Primera cita, 4 en Equipo, 5 en Preguntas, 6 en ortodoncia, diseño de sonrisa e implantes, 5 en blanqueamiento, endodoncia y limpieza), todos al mismo número y con su mensaje.
- Menú desplegable en computadora: abre al pasar el mouse, se queda con clic, cierra al salir, con Escape (el foco vuelve al botón) y con clic afuera. En el celular abre y cierra dentro del menú, que se puede desplazar si no cabe.
- Sin JavaScript: todo se ve, el ícono de cada tratamiento aparece ya dibujado y el desplegable se abre al pasar el mouse o con el teclado.
- Consola sin errores.
- Capturas 18 a 25 en `revision/`.
