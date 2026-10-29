# @lit-roa/linea-carrito

Una línea del carrito: imagen, nombre, variante, precio (con descuento
tachado), selector de cantidad y botón para quitar. Usa
[`@lit-roa/cantidad`](../cantidad/README.md).

```bash
npm install @lit-roa/linea-carrito
```

```html
<lr-linea-carrito
  id-producto="cafe-250"
  nombre="Café de Chiapas 250 g"
  variante="Molido · Tueste medio"
  precio="189"
  cantidad="2"
  max="6"
  imagen="/img/cafe.jpg"
  href="/productos/cafe-250"
></lr-linea-carrito>
```

El componente no guarda el carrito: avisa y tu sitio actualiza su estado
(por ejemplo, el carrito de `core/` en init-template).

## Propiedades

| Atributo | Propiedad | Tipo | Por omisión |
| --- | --- | --- | --- |
| `id-producto` | `idProducto` | `string` | `''` |
| `nombre` / `variante` / `imagen` / `href` | | `string` | `''` |
| `precio` | | `number` (unitario) | `0` |
| `precio-antes` | `precioAntes` | `number` (unitario) | — |
| `cantidad` | | `number` | `1` |
| `max` | | `number` (existencias) | — |
| `moneda` | | `string` | `'MXN'` |
| `solo-lectura` | `soloLectura` | `boolean` (sin cantidad ni quitar) | `false` |
| `compacta` | | `boolean` (imagen chica, quitar solo con ícono) | `false` |

## Eventos

| Evento | `detail` |
| --- | --- |
| `cambio-cantidad` | `{ id, cantidad }` |
| `quitar` | `{ id }` |
| `ver-producto` | `{ id }` (al tocar la imagen o el nombre) |

Slot `extra`: debajo de la variante (ej. "¡Solo quedan 2!").
Estilo: `--lr-linea-carrito-imagen` (ancho de la imagen), `::part(linea)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/linea-carrito
```
