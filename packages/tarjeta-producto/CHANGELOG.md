# @lit-roa/tarjeta-producto

## 0.2.1

### Patch Changes

- edc6cd1: Una foto más alta que la proporción ya no estira la tarjeta. Nuevas variables `--lr-tarjeta-ajuste` (`cover` o `contain`) y `--lr-tarjeta-fondo-imagen`.

## 0.2.0

### Minor Changes

- f82d064: Toda la tarjeta es clickeable cuando tiene `href` y se levanta al pasar el mouse. Nuevos atributos `detalle` (fecha o duración bajo el nombre) y `precio-texto` (por ejemplo "Gratis"), variable `--lr-tarjeta-proporcion` para la imagen y el slot `etiqueta` acepta varias etiquetas sin encimarlas. Así sirve también para servicios y eventos.

## 0.1.8

### Patch Changes

- cd20251: Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.

## 0.1.7

### Patch Changes

- Updated dependencies [e53a559]
  - @lit-roa/base@0.7.0

## 0.1.6

### Patch Changes

- Updated dependencies [33554d5]
  - @lit-roa/base@0.6.0

## 0.1.5

### Patch Changes

- Updated dependencies [26ab3da]
  - @lit-roa/base@0.5.0

## 0.1.4

### Patch Changes

- Updated dependencies [55df189]
  - @lit-roa/base@0.4.0

## 0.1.3

### Patch Changes

- Updated dependencies [88a67f5]
  - @lit-roa/base@0.3.0

## 0.1.2

### Patch Changes

- Updated dependencies [15837d4]
- Updated dependencies [ade9b5b]
  - @lit-roa/base@0.2.0

## 0.1.1

### Patch Changes

- 647b96a: tarjeta producto sin boton, texto para changelogs
