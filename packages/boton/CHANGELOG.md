# @lit-roa/boton

## 0.2.0

### Minor Changes

- 0bfbe9a: Enter en un campo del formulario lo envía con `lr-boton tipo="submit"` (como un botón nativo); acepta `disabled` además de `deshabilitado` (para `[disabled]` de Angular) y respeta `<fieldset disabled>`; nuevas variantes `enlace` (liga subrayada) y `contorno-peligro`.

## 0.1.6

### Patch Changes

- cd20251: Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.

## 0.1.5

### Patch Changes

- Updated dependencies [e53a559]
  - @lit-roa/base@0.7.0

## 0.1.4

### Patch Changes

- Updated dependencies [33554d5]
  - @lit-roa/base@0.6.0

## 0.1.3

### Patch Changes

- Updated dependencies [26ab3da]
  - @lit-roa/base@0.5.0

## 0.1.2

### Patch Changes

- Updated dependencies [55df189]
  - @lit-roa/base@0.4.0

## 0.1.1

### Patch Changes

- Updated dependencies [88a67f5]
  - @lit-roa/base@0.3.0
