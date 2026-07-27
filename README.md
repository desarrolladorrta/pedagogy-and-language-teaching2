# RED · The History of TEFL

Recurso Educativo Digital para el curso **Pedagogy and Language Teaching**.
Sitio estático, responsive y sin proceso de compilación, listo para GitHub Pages.

## Contenido

Fuente principal:
<https://tefl-iberia.com/blog/the-history-of-tefl-and-english-language-teaching/>

| # | Sección | Interactividad |
|---|---|---|
| — | Hero | Recorrido visual por cinco eras |
| 01 | Five eras | Selector histórico con panel dinámico y navegación por teclado |
| 02 | Methods | Ocho tarjetas con filtros, volteo 3D y ficha completa en modal |
| 03 | Compare | Matriz comparativa ordenable por cualquier columna |
| 04 | Key figures | Seis figuras e instituciones con aportes y contexto |
| 05 | Milestones | Línea de tiempo de doce hitos |
| 06 | Activities | Ordenamiento cronológico, emparejamiento y cuestionario |
| 07 | Reflection | Cuatro preguntas de transferencia a la práctica docente |
| 08 | Glossary | Dieciocho términos con buscador y acordeón |
| 09 | References | Fuentes citadas |

El recurso recorre Grammar-Translation, Series Method, Direct Method, Reading Method,
Audiolingual Method, Situational Language Teaching, Communicative Language Teaching y
Digital/AI-mediated TEFL.

## Estructura

```text
.
├── index.html
├── .nojekyll
├── README.md
└── assets/
    ├── favicon.ico
    ├── logo-cecar.png
    ├── css/styles.css
    ├── js/data.js
    ├── js/main.js
    └── img/
```

El contenido editable está concentrado en `assets/js/data.js`. El comportamiento vive en
`assets/js/main.js` y los tokens visuales están al inicio de `assets/css/styles.css`.

## Despliegue

```bash
git init
git add .
git commit -m "RED: history of TEFL"
git branch -M main
git remote add origin https://github.com/<usuario>/<repositorio>.git
git push -u origin main
```

En GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

Para probar localmente:

```bash
python -m http.server 8899
```

Abrir <http://localhost:8899>.

## Imágenes

El favicon y el logo institucional ya están incorporados. El logo es blanco con transparencia y
debe permanecer sobre fondos oscuros.

| Estado | Ubicación | Archivo sugerido | Medidas | Proporción | Peso recomendado | Contenido |
|---|---|---|---|---|---|---|
| Provisto | Navegador | `assets/favicon.ico` | 32 × 32 / 48 × 48 px | 1:1 | — | Favicon institucional |
| Provisto | Cabecera y pie | `assets/logo-cecar.png` | Alto renderizado: 34–36 px | — | — | Logo CECAR blanco |
| Incorporada | Sección `#eras` | `assets/img/era-classical.png` | **1200 × 804 px** | ~3:2 | 2.38 MB | Libro de gramática clásica abierto con texto latino y escena de enseñanza |
| Incorporada | Sección `#people` | `assets/img/ipa-chart.png` | **1200 × 804 px** | ~3:2 | 1.57 MB | Reconstrucción didáctica del giro hacia la notación fonética y la pronunciación |
| Incorporada | Sección `#milestones` | `assets/img/timeline-infographic.png` | **1200 × 2986 px** | Vertical | 5.21 MB | Síntesis visual descargable de cinco grandes eras y sus métodos |
| Pendiente | Metadatos sociales | `assets/img/og-cover.png` | **1200 × 630 px** | 1.91:1 | < 300 KB | Título del recurso y logo CECAR sobre fondo azul oscuro. Mientras se produce, los metadatos usan el logo provisto. |

Los espacios pendientes se muestran como bloques punteados con sus medidas. Para sustituir uno:

```html
<figure class="figure reveal">
  <img src="assets/img/era-classical.webp"
       width="1200" height="800" loading="lazy" decoding="async"
       alt="Descripción precisa de la imagen y su relación con la historia de TEFL.">
  <figcaption>Pie y crédito de la imagen.</figcaption>
</figure>
```

La clase `.figure` ya aplica marco, sombra, radio, ancho máximo y formato del pie. Es necesario
mantener `width`, `height` y un texto `alt` descriptivo para evitar saltos visuales y conservar la
accesibilidad.

Las tres imágenes incorporadas tienen resolución adecuada, pero pesan en conjunto cerca de 9.2 MB.
Para mejorar la carga móvil se recomienda convertirlas a WebP con calidad 80–85 o comprimir los PNG.
Un objetivo razonable es **200–400 KB** para cada imagen horizontal y **600–900 KB** para la infografía
vertical. Si cambia una extensión, debe actualizarse también el atributo `src` correspondiente en
`index.html`.

## Accesibilidad

- Enlace para saltar al contenido y foco visible.
- Navegación por teclado en selector de eras, modal y pestañas.
- Modal con cierre mediante `Esc` y foco contenido.
- Actividad de ordenamiento con alternativa de botones, además de arrastrar y soltar.
- Mensajes de retroalimentación anunciables mediante regiones de estado.
- Respeto de `prefers-reduced-motion`.
- Hoja de impresión incluida.

## Nota editorial

La fuente principal atribuye el Direct Method a “Charles Berlitz”. El recurso incluye una nota
aclaratoria: el método fue desarrollado y difundido mediante las escuelas fundadas por
**Maximilian D. Berlitz**; Charles Berlitz fue su nieto y perteneció a una generación posterior.

## Créditos

- Davie, R. (2024). *The History of TEFL*. TEFL Iberia.
- Gouin, F. (1892). *The Art of Teaching and Studying Languages*.
- Rivers, W. M. (1964). *The Psychologist and the Foreign-Language Teacher*.
- Richards, J. C., & Rodgers, T. S. (1986). *Approaches and Methods in Language Teaching*.

Uso educativo — CECAR.
