# Monstruomemo: plan de arte

Estilo aprobado: pixel art de 16 bits con aire PS1, terror sin sangre, marcos ornamentales.
Morados y ámbar para la Tierra; azul marino, turquesa y lila para el espacio.
Referencia de estilo: `art/hojas/hoja-1-final.png`.

## Hecho

54 cartas en 9 hojas. Versiones válidas: `hoja-1-final`, `hoja-2` a `hoja-5`, `hoja-6-final`, `hoja-7`,
`hoja-8-final`, `hoja-9`. Incluyen los 3 reversos, el hechizo, victoria (trofeo) y derrota (monstruo).

## Lo que falta

### Fase 1: cartas dentro del juego (sin generar nada)

- Cortar las hojas en WebP de 320 × 320 en `src/assets/cards/`.
- Sustituir los emojis de las cartas, los reversos, la guía de parejas y la frase de cada personaje.
- Las variantes de nivel usan su propia carta de arma.

### Fase 2: portada y máquina del salón

| # | Pieza | Tamaño | Uso |
|---|---|---|---|
| 1 | Portada principal: vampiro, lobo y fantasma frente al alien y el yeti, mansión y luna | 16:9 | Menú en horizontal, enlace al compartir |
| 2 | Portada vertical, misma escena | 9:16 | Menú en móvil y tableta vertical |
| 3 | Logotipo «Monstruomemo» en letra de terror pixelada | 3:1 | Menú y portada. Se revisa letra a letra |
| 4 | Pantalla de la máquina: fondo | 140 × 110 (se genera a 4:3) | Salón |
| 5 | Pantalla de la máquina: dos monstruos y un reverso, sueltos | recortes | Mantienen la animación actual |

La máquina está en otro repositorio (`TestGame/games/portal/assets/cabinet-art.js`). Las piezas 4 y 5
conservan las capas `loop-match-a`, `loop-match-b` y `loop-card`, y no deben pasar de 30 KB en total,
porque cuentan en la primera carga del salón.

### Fase 3: menú

| # | Pieza | Tamaño |
|---|---|---|
| 6 | Mapa de la Tierra: camino por mansión, cripta lunar y torre del dragón | 4:3 |
| 7 | Mapa del espacio: órbita, asteroides y nebulosa | 4:3 |
| 8 | 7 medallones de nivel (6 niveles y Súper) | hoja de 9 |

El candado, el «hecho» y el número de nivel van encima con código.

### Fase 4: pantalla de partida

| # | Pieza | Tamaño |
|---|---|---|
| 9 | 6 fondos de tablero, uno por nivel, oscuros y con el centro tranquilo | 16:9 |
| 10 | 1 fondo del Súper Memotest | 16:9 |
| 11 | Iconos: corazón lleno y vacío, escudo, parejas, menú, sonido sí y no, reiniciar, ayuda, cerrar, candado, hecho | hoja sobre magenta |
| 12 | Paneles: botón, botón principal, barra superior, globo de frase, ventana de resultado y ayuda | hoja sobre magenta |

Los botones y paneles se construyen con CSS siguiendo la hoja 12: así se adaptan a cualquier pantalla y
al texto en los dos idiomas. Ningún texto va dibujado en las imágenes, salvo el logotipo.

### Fase 5: efectos y detalles

| # | Pieza | Tamaño |
|---|---|---|
| 13 | Efectos: golpe, doble golpe, curación, escudo, pareja acertada, abracadabra | hoja sobre magenta |
| 14 | Icono del juego y favicon | 1:1 |

El volteo de carta, los temblores y los destellos se animan con código.
Las animaciones de cada monstruo (vídeo) quedan fuera; serían un proyecto aparte.
El material para las tiendas de apps se prepara cuando exista la app.

## Forma de trabajo

1. Cada pieza se genera en la misma conversación de Gemini, con la hoja 1 como referencia.
2. Gemini no entrega transparencia: lo que deba recortarse se pide sobre magenta liso y se limpia después.
3. Se aprueba cada fase antes de seguir.
4. Al integrar: comprobar en móvil y escritorio, sin errores de consola, y ejecutar las pruebas del juego
   y del salón.

## Orden recomendado

1 → 2 → 3 → 4 → 5. La fase 1 permite ver las cartas jugando antes de decidir el resto.
