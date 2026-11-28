# @lit-roa/carrusel

## 0.4.0

### Minor Changes

- 2cff40a: lr-hero: nueva opción `ancho-completo` (de orilla a orilla, sin redondeo, contenido alineado con `--lr-hero-ancho-contenido`). lr-carrusel: variable `--lr-carrusel-pestanas-relleno` para el margen lateral de las pestañas.

## 0.3.0

### Minor Changes

- 4d253e0: Navegación con pestañas (`pestanas`): título de cada diapositiva (`data-pestana`, `data-pestana-detalle`) y barra de avance encima de la parte de abajo; en celular, barritas. Las diapositivas reciben `--lr-carrusel-reserva-abajo` para dejar lugar a la navegación.

## 0.2.0

### Minor Changes

- 2a2e5f3: `lr-carrusel` ahora usa Embla Carousel: ciclo infinito real (sin regresar al inicio), arrastre con mouse además del dedo, y opciones nuevas `efecto="desvanecer"`, `miniaturas`, `alinear="centro"`, `por-pagina` y `sin-arrastre`. `por-vista` acepta decimales para que se asome la siguiente. `ciclico="false"` ya funciona desde HTML. Los atributos, el método `ir()` y el evento `cambio-diapositiva` no cambian.

## 0.1.3

### Patch Changes

- cd20251: Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.

## 0.1.2

### Patch Changes

- Updated dependencies [e53a559]
  - @lit-roa/base@0.7.0

## 0.1.1

### Patch Changes

- Updated dependencies [33554d5]
  - @lit-roa/base@0.6.0
