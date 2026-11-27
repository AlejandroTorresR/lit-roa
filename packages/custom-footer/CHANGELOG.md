# @lit-roa/custom-footer

## 0.1.10

### Patch Changes

- 79abddc: El footer pasa a una columna con ventana de 700 px o menos, medido con media query (antes medía el componente sin la barra de desplazamiento y cambiaba en ~655 px aunque el límite decía 640). Entre 701 y 960 px la marca ocupa su propia fila para que las columnas quepan. Los correos y direcciones largas parten la línea y ya no generan scroll horizontal.

## 0.1.9

### Patch Changes

- d67add5: El logo de Mercado Pago ahora va incrustado en el JS compilado (data URI). Antes se pedía como archivo suelto (`mercado-pago.svg`) que no se incluía en `dist/` ni lo copiaban los sitios, así que en init-template salía la imagen rota.

## 0.1.8

### Patch Changes

- c606fbe: Mercado pago logo

## 0.1.7

### Patch Changes

- cd20251: Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.

## 0.1.6

### Patch Changes

- Updated dependencies [e53a559]
  - @lit-roa/base@0.7.0

## 0.1.5

### Patch Changes

- Updated dependencies [33554d5]
  - @lit-roa/base@0.6.0

## 0.1.4

### Patch Changes

- Updated dependencies [26ab3da]
  - @lit-roa/base@0.5.0

## 0.1.3

### Patch Changes

- Updated dependencies [55df189]
  - @lit-roa/base@0.4.0

## 0.1.2

### Patch Changes

- Updated dependencies [88a67f5]
  - @lit-roa/base@0.3.0

## 0.1.1

### Patch Changes

- Updated dependencies [15837d4]
- Updated dependencies [ade9b5b]
  - @lit-roa/base@0.2.0
