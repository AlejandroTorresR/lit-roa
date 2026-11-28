# @lit-roa/custom-header

## 0.5.3

### Patch Changes

- 57c60ed: Celular: el logo va pegado al botón del menú (a la izquierda) en lugar de centrado.

## 0.5.2

### Patch Changes

- 34ad77c: Escritorio: el submenú ya no se cierra al bajar el mouse hacia sus opciones. Un puente invisible cubre el hueco entre la liga y el submenú, y el submenú y el mega menú esperan 250 ms antes de cerrarse.

## 0.5.1

### Patch Changes

- Updated dependencies [0297efd]
  - @lit-roa/menu-lateral@0.2.0

## 0.5.0

### Minor Changes

- 454207f: El menú de celular pasa a ser el nuevo `lr-menu-lateral` (paquete aparte, se publica como 0.1.0), para usarlo con cualquier encabezado, con variables de color (`--lr-menu-*`) para el fondo, textos, separadores, cabecera y capa. `lr-custom-header` lo usa por dentro y se ve igual; ahora también emite `abrir` y `cerrar` al abrir y cerrar su menú de celular.

## 0.4.0

### Minor Changes

- ac5df5e: Campana de notificaciones: atributos `con-avisos`, `avisos` (globito de sin leer) y `texto-avisos`, y evento `abrir-notificaciones`. En celular la cuenta ya no va en el encabezado: queda solo en el menú lateral (con las iniciales si hay sesión), y el encabezado muestra la campana y el carrito.

## 0.3.0

### Minor Changes

- 9d99cde: Atributos `sin-carrito` y `sin-cuenta` para ocultar el carrito y la cuenta (tiendas que solo muestran su catálogo).

## 0.2.3

### Patch Changes

- 3430dd7: La cabecera del menú de celular usa el fondo y el color de texto del encabezado (`--lr-header-fondo` y `--lr-header-texto`), así un logo claro sobre fondo oscuro se ve igual en el menú lateral.

## 0.2.2

### Patch Changes

- cd20251: Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.
- Updated dependencies [cd20251]
  - @lit-roa/buscador@0.1.4

## 0.2.1

### Patch Changes

- Updated dependencies [e53a559]
  - @lit-roa/base@0.7.0
  - @lit-roa/buscador@0.1.3

## 0.2.0

### Minor Changes

- 480033e: Header completo: logo y nombre, ligas con submenús y mega menú, buscador integrado, cuenta, carrito con contador, menú lateral en celular, modo pegajoso que se encoge y se esconde al bajar, y slot para la barra de anuncio.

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

- ade9b5b: Creacion del custom header
- Updated dependencies [15837d4]
- Updated dependencies [ade9b5b]
  - @lit-roa/base@0.2.0
