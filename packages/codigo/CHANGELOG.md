# @lit-roa/codigo

## 0.1.3

### Patch Changes

- cd20251: Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.

## 0.1.2

### Patch Changes

- ec07351: `completo` se lanza después del evento `input` del último dígito, para que la página ya tenga el código completo al recibirlo.

## 0.1.1

### Patch Changes

- Updated dependencies [e53a559]
  - @lit-roa/base@0.7.0
